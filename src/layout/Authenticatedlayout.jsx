import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../redux/hooks";
import { toggleTheme, setTheme } from "../redux/features/theme/themeSlice.js";
import { Footer } from "../pages/footer/Footer.jsx";

export default function ProtectedRoute({ requiredRoles }) {
  const { user, token } = useAppSelector((state) => state.auth);

  if (!token) return <Navigate to="/login" />;

  if (requiredRoles && !requiredRoles.includes(user?.role)) {
    return <Navigate to="/login" />;
  }

  return (
    <>
      <Outlet context={{ toggleTheme, setTheme }} />
   
    </>
  );
}

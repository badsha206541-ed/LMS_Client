import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate,  Outlet} from "react-router-dom";
import { logout } from "../../redux/features/auth/authSlice";
import { toggleTheme, setTheme } from "../../redux/features/theme/themeSlice.js";
export default function ProtectedRoute({
  requiredRoles = ["member"], 
}) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const authStatus = useSelector((state) => state.auth.status);
  const user = useSelector((state) => state.auth.user);

   const themeActions = {
    toggleTheme: () => dispatch(toggleTheme()),
    setTheme: (value) => dispatch(setTheme(value))
  };

  useEffect(() => {
    if (!authStatus) {
      dispatch(logout());
      navigate("/login");
      return;
    }

    // User role based on your data structure
    const userRole =
      user.role.toLowerCase();

    // Check permission
    const hasPermission = requiredRoles.includes(userRole);

    if (!hasPermission) {
      console.error("You don't have permission to access this page");
      navigate("/");
    }

  }, [authStatus, requiredRoles, user, dispatch, navigate]);

  return <Outlet context={themeActions}/>;
}

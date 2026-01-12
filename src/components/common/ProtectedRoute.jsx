import { useEffect } from "react";
import { useAppSelector, useAppDispatch } from "../../redux/hooks";
import { useNavigate, Outlet } from "react-router-dom";
import { logout } from "../../redux/features/auth/authSlice";
import { toggleTheme, setTheme } from "../../redux/features/theme/themeSlice";
import { isTokenExpired } from "../../utils/isTokenValid";




export default function ProtectedRoute({ requiredRoles = ["member"] }) {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const authStatus = useAppSelector((state) => state.auth.status);
  const user = useAppSelector((state) => state.auth.user);
  const twoFAVerified = useAppSelector((state) => state.auth.twoFAVerified);
  const isRehydrated = useAppSelector((state) => state._persist.rehydrated);
  const token = useAppSelector((state) => state.auth.token);

  const themeActions = {
    toggleTheme: () => dispatch(toggleTheme()),
    setTheme: (v) => dispatch(setTheme(v)),
  };

  useEffect(() => {
    if (!isRehydrated) return;

    if (!authStatus || isTokenExpired(token)) {
      dispatch(logout());
      navigate("/login", { replace: true });
      return;
    }

    if (!twoFAVerified) {
      navigate("/2fa", { replace: true });
      return;
    }

    const userRole = user?.role?.toLowerCase() || "";
    if (!requiredRoles.includes(userRole)) {
      navigate("/", { replace: true });
    }
  }, [
    isRehydrated,
    token,
    authStatus,
    twoFAVerified,
    user,
    requiredRoles,
    dispatch,
    navigate,
  ]);

  if (!isRehydrated) {
    return <div>Loading user session...</div>;
  }

  return <Outlet context={themeActions} />;
}

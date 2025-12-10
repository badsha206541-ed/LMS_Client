import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, Outlet } from "react-router-dom";
import { logout } from "../../redux/features/auth/authSlice";
import { toggleTheme, setTheme } from "../../redux/features/theme/themeSlice";

export default function ProtectedRoute({ requiredRoles = ["member"] }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const authStatus = useSelector((state) => state.auth.status);
  const user = useSelector((state) => state.auth.user);
const isRehydrated = useSelector((state) => state._persist.rehydrated);
  const themeActions = {
    toggleTheme: () => dispatch(toggleTheme()),
    setTheme: (v) => dispatch(setTheme(v)),
  };

  
  useEffect(() => {
        if (!isRehydrated) {
            return;
        }

    if (!authStatus) {
      dispatch(logout());
      navigate("/login");
      return;
    }

    const userRole = user.role.toLowerCase();
    const hasPermission = requiredRoles.includes(userRole);

    if (!hasPermission) {
      navigate("/");
    }

  }, [isRehydrated, authStatus, requiredRoles, user, dispatch, navigate]);

  if (!isRehydrated) {
        return <div>Loading user session...</div>;
    }

  return <Outlet context={themeActions} />;
}

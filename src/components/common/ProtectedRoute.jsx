import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, Outlet } from "react-router-dom";
import { logout } from "../../redux/features/auth/authSlice";
import { toggleTheme, setTheme } from "../../redux/features/theme/themeSlice";

export default function ProtectedRoute({ requiredRoles = ["member"] }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const rehydrated = useSelector((state) => state._persist?.rehydrated);
  const authStatus = useSelector((state) => state.auth.status);
  const user = useSelector((state) => state.auth.user);

  const themeActions = {
    toggleTheme: () => dispatch(toggleTheme()),
    setTheme: (v) => dispatch(setTheme(v)),
  };

  // WAIT until redux-persist is done
  useEffect(() => {
    if (!rehydrated) return;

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

  }, [rehydrated, authStatus, requiredRoles, user, dispatch, navigate]);

  // During rehydration — return null (NO showLoader)
  if (!rehydrated) {
    return null;
  }

  return <Outlet context={themeActions} />;
}

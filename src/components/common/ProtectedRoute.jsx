import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../redux/features/auth/authSlice";

export default function ProtectedRoute({
  children,
  requiredRoles = ["member"], 
}) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const authStatus = useSelector((state) => state.auth.status);
  const user = useSelector((state) => state.auth.user);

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

  return <>{children}</>;
}

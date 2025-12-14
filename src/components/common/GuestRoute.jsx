import { useEffect } from "react";
import { useAppSelector, useAppDispatch } from "../../redux/hooks";
import { useNavigate, Outlet } from "react-router-dom";
import { toggleTheme, setTheme } from "../../redux/features/theme/themeSlice";

const getDashboardPath = (role) => {
  switch (role?.toLowerCase()) {
    case "admin":
      return "/admin";
    case "member":
      return "/member";
    case "librarian":
      return "/librarian";
    default:
      return "/";
  }
};

export default function GuestRoute() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const authStatus = useAppSelector((state) => state.auth.status);
  const twoFAVerified = useAppSelector((state) => state.auth.twoFAVerified);
  const user = useAppSelector((state) => state.auth.user);
  const isRehydrated = useAppSelector((state) => state._persist.rehydrated);

  const themeActions = {
    toggleTheme: () => dispatch(toggleTheme()),
    setTheme: (v) => dispatch(setTheme(v)),
  };

  useEffect(() => {
    if (!isRehydrated) return;

    if (authStatus) {
      if (!twoFAVerified) {
        navigate("/2fa", { replace: true });
        return;
      }

      const dashboardPath = getDashboardPath(user?.role);
      navigate(dashboardPath, { replace: true });
    }
  }, [isRehydrated, authStatus, twoFAVerified, user, navigate]);

  if (!isRehydrated || (authStatus && !twoFAVerified)) {
    return <div>Redirecting...</div>;
  }

  return <Outlet context={themeActions} />;
}

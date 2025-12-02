import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import AuthenticatedLayout from "./AuthenticatedLayout.jsx";
import Loader from "../components/common/Loader.jsx";
import { useAppSelector } from "../redux/hooks.js";
import { toggleTheme } from "../redux/features/theme/themeSlice";
import { useEffect } from "react";

function Layout() {
  const theme = useAppSelector((state) => state.theme.mode);

  const { isLoading } = useSelector((state) => state.loader);
  console.log(isLoading);
  const authStatus = useSelector((state) => state.auth.status);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  return (
    <>
      {authStatus ? <AuthenticatedLayout /> : <Outlet />}
      {isLoading && <Loader />}
    </>
  );
}

export default Layout;

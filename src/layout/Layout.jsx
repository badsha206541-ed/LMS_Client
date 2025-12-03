import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import AuthenticatedLayout from "./AuthenticatedLayout.jsx";
import Loader from "../components/common/Loader.jsx";
import { useAppSelector, useAppDispatch } from "../redux/hooks.js";
import { useEffect } from "react";
import { toggleTheme, setTheme } from "../redux/features/theme/themeSlice.js";

function Layout() {
  const dispatch = useAppDispatch(); 
  const {mode} = useAppSelector((state) => state.theme)
  const { isLoading } = useAppSelector((state) => state.loader);

   const themeActions = {
    toggleTheme: () => dispatch(toggleTheme()),
    setTheme: (value) => dispatch(setTheme(value))
  };

  useEffect(() => {
    if (mode === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [mode]);

  return (
    <>
      <Outlet context={themeActions}/>
      {isLoading && <Loader />}
    </>
  );
}

export default Layout;

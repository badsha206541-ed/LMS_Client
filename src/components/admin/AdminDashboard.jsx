import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./AdminSideBar";
import { toggleTheme, setTheme } from "../../redux/features/theme/themeSlice";
import { Footer } from "../../pages/footer/Footer";

export default function AdminDashboard() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

   const themeActions = {
      toggleTheme: () => dispatch(toggleTheme()),
      setTheme: (v) => dispatch(setTheme(v)),
    };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      <main className="flex-1 overflow-auto">
        <Outlet context={themeActions} />
        <Footer/>
      </main>
    </div>
  );
}

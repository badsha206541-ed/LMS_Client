import { useState } from "react";
import { Sidebar } from "./LibrarianSidebar";
import { toggleTheme, setTheme } from "../../redux/features/theme/themeSlice";
import { useAppDispatch } from "../../redux/hooks";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { Footer } from "../../pages/footer/Footer";

export function LibrarianDashboard({ onLogout }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();

  const handleNavigate = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const themeActions = {
    toggleTheme: () => dispatch(toggleTheme()),
    setTheme: (v) => dispatch(setTheme(v)),
  };



  return (
     <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar
        currentPath={location.pathname}
        onNavigate={handleNavigate}
        onLogout={onLogout}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      <main className="flex-1 overflow-auto">
         <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="lg:hidden p-2 m-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <svg
            className="w-6 h-6 text-gray-700 dark:text-gray-300"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
        <Outlet context={themeActions} />
        <Footer/>
      </main>
    </div>
  );
}

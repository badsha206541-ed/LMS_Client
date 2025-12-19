import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { useState } from "react";
import { toggleTheme, setTheme } from "../../redux/features/theme/themeSlice";
import { useAppDispatch } from "../../redux/hooks";

function MemberDashboard({ onLogout }) {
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
        <Outlet  context={themeActions}/>
      </main>
    </div>
  );
}

export default MemberDashboard;

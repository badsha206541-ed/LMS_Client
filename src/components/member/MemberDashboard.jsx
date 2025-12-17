import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { MemberHome } from "./MemberHome";
import { BrowseBooksPage } from "./BrowseBooksPage";
import { MyBooksPage } from "./MyBooksPage";
import { HistoryPage } from "../member/HistoryPage";
import { MemberSettingsPage } from "../member/MemberSettingsPage";

function MemberDashboard({ onLogout, isDarkMode, toggleDarkMode }) {
  const [currentPage, setCurrentPage] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavigate = (page) => {
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onLogout={onLogout}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      <main className="flex-1 overflow-auto">
        {currentPage === "home" && (
          <MemberHome onMenuClick={() => setIsMobileMenuOpen(true)} />
        )}

        {currentPage === "browse" && (
          <BrowseBooksPage onMenuClick={() => setIsMobileMenuOpen(true)} />
        )}

        {currentPage === "my-books" && (
          <MyBooksPage onMenuClick={() => setIsMobileMenuOpen(true)} />
        )}

        {currentPage === "history" && (
          <HistoryPage onMenuClick={() => setIsMobileMenuOpen(true)} />
        )}

        {currentPage === "settings" && (
          <MemberSettingsPage
            isDarkMode={isDarkMode}
            toggleDarkMode={toggleDarkMode}
            onMenuClick={() => setIsMobileMenuOpen(true)}
          />
        )}
      </main>
    </div>
  );
}

export default MemberDashboard;

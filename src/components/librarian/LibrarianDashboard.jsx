import { useState } from "react";
import { Sidebar } from "./LibrarianSidebar";
import { LibrarianHome } from "./LibrarianHome";
import { BooksPage } from "../../pages/BooksPage";
import { BorrowedBooksPage } from "../../pages/BorrowedBooksPage";
import { MembersPage } from "./MembersPage";
import { IssueReturnPage } from "./IssueReturnPage";
import { SettingsPage } from "../../pages/SettingsPage";

export function LibrarianDashboard({ onLogout, isDarkMode, toggleDarkMode }) {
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
          <LibrarianHome onMenuClick={() => setIsMobileMenuOpen(true)} />
        )}

        {currentPage === "books" && (
          <BooksPage onMenuClick={() => setIsMobileMenuOpen(true)} />
        )}

        {currentPage === "borrowed" && (
          <BorrowedBooksPage onMenuClick={() => setIsMobileMenuOpen(true)} />
        )}

        {currentPage === "members" && (
          <MembersPage onMenuClick={() => setIsMobileMenuOpen(true)} />
        )}

        {currentPage === "issue-return" && (
          <IssueReturnPage onMenuClick={() => setIsMobileMenuOpen(true)} />
        )}

        {currentPage === "settings" && (
          <SettingsPage
            isDarkMode={isDarkMode}
            toggleDarkMode={toggleDarkMode}
            onMenuClick={() => setIsMobileMenuOpen(true)}
          />
        )}
      </main>
    </div>
  );
}

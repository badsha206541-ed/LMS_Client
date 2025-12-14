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

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        onLogout={onLogout}
      />

      <main className="flex-1 overflow-auto">
        {currentPage === "home" && <LibrarianHome />}
        {currentPage === "books" && <BooksPage />}
        {currentPage === "borrowed" && <BorrowedBooksPage />}
        {currentPage === "members" && <MembersPage />}
        {currentPage === "issue-return" && <IssueReturnPage />}
        {currentPage === "settings" && (
          <SettingsPage
            isDarkMode={isDarkMode}
            toggleDarkMode={toggleDarkMode}
          />
        )}
      </main>
    </div>
  );
}

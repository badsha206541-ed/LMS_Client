import { useState } from "react";
import { Sidebar } from "./AdminSideBar";
import { Dashboard } from "../../pages/Dashboard";
import { BooksPage } from "../../pages/BooksPage";
import { BorrowedBooksPage } from "../../pages/BorrowedBooksPage";
import { UsersPage } from "../../pages/UsersPage";
import { NotificationsPage } from "../../pages/Notificationspage";
import { SettingsPage } from "../../pages/SettingsPage";
import { ReportsPage } from "./ReportsPage";

export default function AdminDashboard() {
  const [currentPage, setCurrentPage] = useState("dashboard");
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
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      <main className="flex-1 overflow-auto">
        {currentPage === "dashboard" && (
          <Dashboard onMenuClick={() => setIsMobileMenuOpen(true)} />
        )}
        {currentPage === "books" && (
          <BooksPage onMenuClick={() => setIsMobileMenuOpen(true)} />
        )}
        {currentPage === "borrowed" && (
          <BorrowedBooksPage onMenuClick={() => setIsMobileMenuOpen(true)} />
        )}
        {currentPage === "users" && (
          <UsersPage onMenuClick={() => setIsMobileMenuOpen(true)} />
        )}
        {currentPage === "reports" && (
          <ReportsPage onMenuClick={() => setIsMobileMenuOpen(true)} />
        )}
        {currentPage === "notifications" && (
          <NotificationsPage onMenuClick={() => setIsMobileMenuOpen(true)} />
        )}
        {currentPage === "settings" && (
          <SettingsPage onMenuClick={() => setIsMobileMenuOpen(true)} />
        )}
      </main>
    </div>
  );
}

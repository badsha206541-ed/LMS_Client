import { use, useEffect, useState } from 'react';
import { Sidebar } from './AdminSideBar';
import { Dashboard } from '../../pages/Dashboard';
import { BooksPage } from '../../pages/BooksPage';
import { BorrowedBooksPage } from '../../pages/BorrowedBooksPage';
import { UsersPage } from '../../pages/UsersPage';
import { NotificationsPage } from '../../pages/Notificationspage';
import { SettingsPage } from '../../pages/SettingsPage';
// import { ReportsPage } from './ReportsPage';
import { useAppSelector } from '../../redux/hooks';


export default function AdminDashboard() {
  
  const [currentPage, setCurrentPage] = useState('dashboard');

 const isDarkMode = useAppSelector((state) => state.theme?.isDarkMode);

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar 
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        // onLogout={onLogout}
      />
      <main className="flex-1 overflow-auto">
        {currentPage === 'dashboard' && <Dashboard />}
        {currentPage === 'books' && <BooksPage />}
        {/* {currentPage === 'borrowed' && <BorrowedBooksPage />} */}
        {currentPage === 'users' && <UsersPage />}
        {/* {currentPage === 'reports' && <ReportsPage />} */}
        {/* {currentPage === 'notifications' && <NotificationsPage />} */}
        {currentPage === 'settings' && (
          <SettingsPage 
          />
        )}
      </main>
    </div>
  );
}



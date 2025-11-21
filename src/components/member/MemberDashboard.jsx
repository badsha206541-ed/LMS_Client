import { useState } from 'react';
import {Sidebar} from './Sidebar';
import { MemberHome } from './MemberHome';
import { BrowseBooksPage } from './BrowseBooksPage';
import { MyBooksPage } from './MyBooksPage';
import { HistoryPage } from '../member/HistoryPage';
import { MemberSettingsPage } from '../member/MemberSettingsPage';



function MemberDashboard({ onLogout, isDarkMode, toggleDarkMode }) {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar 
        currentPage={currentPage} 
        onNavigate={setCurrentPage}
        onLogout={onLogout}
      />
      <main className="flex-1 overflow-auto">
        {currentPage === 'home' && <MemberHome />}
        {currentPage === 'browse' && <BrowseBooksPage />}
        {currentPage === 'my-books' && <MyBooksPage />}
        {currentPage === 'history' && <HistoryPage />}
        {currentPage === 'settings' && <MemberSettingsPage isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />}
      </main>
    </div>
  );
}


export default MemberDashboard;
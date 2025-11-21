import { useState } from 'react';
import Login from './components/login/Login';
import { AdminDashboard } from './components/admin/AdminDashbooard';
// import { LibrarianDashboard } from './components/librarian/LibrarianDashboard';
import MemberDashboard  from './components/member/MemberDashboard';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState('admin');
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleLogin = (role) => {
    setUserRole(role);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  if (!isLoggedIn) {
    return (
      <div className={isDarkMode ? 'dark' : ''}>
        <Login onLogin={handleLogin} isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
      </div>
    );
  }

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      {userRole === 'admin' && (
        <AdminDashboard 
          onLogout={handleLogout} 
          isDarkMode={isDarkMode} 
          toggleDarkMode={toggleDarkMode}
        />
      )}
      {userRole === 'librarian' && (
        <LibrarianDashboard 
          onLogout={handleLogout} 
          isDarkMode={isDarkMode} 
          toggleDarkMode={toggleDarkMode}
        />
      )}
      {userRole === 'member' && (
        <MemberDashboard 
          onLogout={handleLogout} 
          isDarkMode={isDarkMode} 
          toggleDarkMode={toggleDarkMode}
        />
      )}
    </div>
  );
}
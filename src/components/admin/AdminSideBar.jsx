import { 
  BookOpen, 
  LayoutDashboard, 
  Library, 
  BookMarked, 
  Users, 
  Bell, 
  Settings, 
  LogOut, 
  BarChart3, 
  Shield 
} from 'lucide-react';

import { Badge } from '../ui/Badge';
import { useAppDispatch } from '../../redux/hooks';
import { logout } from '../../redux/features/auth/authSlice';
import { persistor } from "../../redux/store";

export function Sidebar({ currentPage, onNavigate }) {
  const dispatch = useAppDispatch();

  const handleLogout = async () => {
        dispatch(logout());
        try {
            await persistor.purge();
            console.log("Persisted state cleared successfully!");
        } catch (error) {
            console.error("Error purging persisted state:", error);
        }
    };
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'books', label: 'Books', icon: Library },
    { id: 'borrowed', label: 'Borrowed Books', icon: BookMarked },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: 3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col transition-colors">
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-gray-900 dark:text-white">Library</h2>
            <div className="flex items-center gap-1.5 mt-1">
              <Shield className="w-3 h-3 text-blue-600" />
              <span className="text-blue-600 dark:text-blue-400">Admin</span>
            </div>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;

            return (
              <li key={item.id}>
                <button
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors relative cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="flex-1 text-left">{item.label}</span>

                  {item.badge && (
                    <Badge className="bg-red-600 hover:bg-red-600 text-white px-1.5 py-0 min-w-5 h-5 flex items-center justify-center">
                      {item.badge}
                    </Badge>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

import {
  BookOpen,
  Home,
  Library,
  BookMarked,
  Users,
  Settings,
  LogOut,
  RefreshCw,
  Briefcase,
  X,
  Bell,
  Clock,
  Info
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Badge } from "../ui/index.js";
import { useAppDispatch } from "../../redux/hooks";
import { logout } from "../../redux/features/auth/authSlice";
import { persistor } from "../../redux/store";
import { useEffect, useState } from "react";
import { useUnreadNotifications } from "../../customHooks/useUnreadNotifications.js";
import { ComingSoonWrapper } from "../common/ComingSoonWrapper.jsx";
export function Sidebar({ isMobileMenuOpen, setIsMobileMenuOpen }) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const { notifications, unreadCount, hasUnread } = useUnreadNotifications();

  const confirmLogout = async () => {
    dispatch(logout());
    try {
      await persistor.purge();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Error purging persisted state:", error);
    } finally {
      setShowLogoutModal(false);
    }
  };

  const requestedNotification = notifications?.filter((notification)=>{
    return notification.type === "REQUEST" && !notification?.read;
  })

  useEffect(()=>{
    console.log("renderer");
    
  }, [notifications])
  
console.log(requestedNotification.length);

  const menuItems = [
    { to: "/librarian", label: "Home", icon: Home, end: true },
    {
      to: "/librarian/issue-return",
      label: "Issue & Return",
      icon: RefreshCw,
      futureEnhance: true,
    },
    {
      to: "/librarian/pending-requests",
      label: "Pending Requests",
      icon: BookOpen,
      badge: requestedNotification.length > 0 ? requestedNotification.length : null
    },
    { to: "/librarian/books", label: "Manage Books", icon: Library },
    { to: "/librarian/borrowed", label: "Borrowed Books", icon: BookMarked },
    { to: "/librarian/members", label: "Members", icon: Users },
    {
      to: "/librarian/notifications",
      label: "Notifications",
      icon: Bell,
      badge: unreadCount > 0 ? unreadCount : null,
    },
    { to: "/librarian/settings", label: "Settings", icon: Settings },
     { to: '/librarian/teams', label: 'About Team', icon: Info },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-68 bg-white dark:bg-gray-800
          border-r border-gray-200 dark:border-gray-700
          flex flex-col transition-all duration-300
          ${
            isMobileMenuOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
      >
        {/* Mobile Close */}
        <button
          onClick={() => setIsMobileMenuOpen(false)}
          className="lg:hidden absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          <X className="w-5 h-5 text-gray-700 dark:text-gray-300" />
        </button>

        {/* Header */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
                  Library
                </h2>

                <span
                  className="px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-wide
                 rounded bg-yellow-100 text-yellow-800
                 dark:bg-yellow-900/40 dark:text-yellow-300"
                >
                  beta
                </span>
              </div>
              <div className="flex items-center gap-1.5 mt-1">
                <Briefcase className="w-3 h-3 text-purple-600" />
                <span className="text-purple-600 dark:text-purple-400">
                  Librarian
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 overflow-y-auto">
          <ul className="space-y-1">
            {menuItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.li
                  key={item.to}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.5 }}
                >
                  {item?.futureEnhance ? (
                    <ComingSoonWrapper message="Issue & Return are coming soon 🚀">
                     <div
    className="
      w-full flex items-center gap-3 px-4 py-3 rounded-lg
      text-gray-400 dark:text-gray-500
      cursor-not-allowed
    "
    title="Coming soon"
  >
    <Icon className="w-5 h-5 flex-shrink-0" />
    <span className="flex-1 text-left">{item.label}</span>

    <Clock
      className="
        w-4 h-4
        text-yellow-500
        dark:text-yellow-400
        ml-auto
      "
    />
  </div>
                    </ComingSoonWrapper>
                  ) : (
                    <NavLink
                      to={item.to}
                      end={item.end}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors relative ${
                          isActive
                            ? "bg-blue-600 text-white"
                            : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                        }`
                      }
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      <span className="flex-1 text-left">{item.label}</span>

                      {item.badge && (
                        <Badge className="bg-red-600 text-white px-1.5 py-0 min-w-5 h-5 flex items-center justify-center">
                          {item.badge}
                        </Badge>
                      )}
                    </NavLink>
                  )}
                </motion.li>
              );
            })}
          </ul>
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setShowLogoutModal(true)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {showLogoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-[90%] max-w-sm shadow-lg">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Confirm Logout
            </h3>

            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
              Are you sure you want to logout?
            </p>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                Cancel
              </button>

              <button
                onClick={confirmLogout}
                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

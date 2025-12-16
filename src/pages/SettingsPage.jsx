import { Moon, Sun, Bell, Lock, User, Database } from "lucide-react";
import { Button, Switch, Label, Input } from "../components/ui/index.js";
import { useOutletContext } from "react-router-dom";
import { useAppSelector } from "../redux/hooks.js";
export function SettingsPage() {
  const { toggleTheme } = useOutletContext();
  const isDarkMode = useAppSelector((state) => state.theme?.isDarkMode);

  return (
    <div className="p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      <div className="mb-8">
        <h1 className="text-gray-900 dark:text-white mb-1">Settings</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Manage your library system preferences
        </p>
      </div>

      <div className="max-w-3xl space-y-6">
        {/* Appearance */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            {!isDarkMode ? (
              <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            ) : (
              <Sun className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            )}
            <h2 className="text-gray-900 dark:text-white">Appearance</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-gray-900 dark:text-white">
                  Dark Mode
                </Label>
                <p className="text-gray-500 dark:text-gray-400">
                  Toggle dark mode theme
                </p>
              </div>
              <Switch checked={!isDarkMode} onCheckedChange={toggleTheme} />
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            <h2 className="text-gray-900 dark:text-white">Notifications</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-gray-900 dark:text-white">
                  Overdue Reminders
                </Label>
                <p className="text-gray-500 dark:text-gray-400">
                  Notify about overdue books
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-gray-900 dark:text-white">
                  New Members
                </Label>
                <p className="text-gray-500 dark:text-gray-400">
                  Alert when new members join
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-gray-900 dark:text-white">
                  Book Returns
                </Label>
                <p className="text-gray-500 dark:text-gray-400">
                  Notify when books are returned
                </p>
              </div>
              <Switch />
            </div>
          </div>
        </div>

        {/* Account */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <User className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            <h2 className="text-gray-900 dark:text-white">Account</h2>
          </div>
          <div className="space-y-4">
            <div>
              <Label className="text-gray-900 dark:text-white">
                Admin Email
              </Label>
              <Input
                type="email"
                defaultValue="admin@library.com"
                className="mt-1 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
              />
            </div>
            <div>
              <Label className="text-gray-900 dark:text-white">
                Library Name
              </Label>
              <Input
                type="text"
                defaultValue="Central Public Library"
                className="mt-1 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
              />
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">
              Save Changes
            </Button>
          </div>
        </div>

        {/* Security */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <Lock className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            <h2 className="text-gray-900 dark:text-white">Security</h2>
          </div>
          <div className="space-y-4">
            <Button
              variant="outline"
              className="w-full border-gray-200 dark:border-gray-700"
            >
              Change Password
            </Button>
            <Button
              variant="outline"
              className="w-full border-gray-200 dark:border-gray-700"
            >
              Enable Two-Factor Authentication
            </Button>
          </div>
        </div>

        {/* Data */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <Database className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            <h2 className="text-gray-900 dark:text-white">Data Management</h2>
          </div>
          <div className="space-y-4">
            <Button
              variant="outline"
              className="w-full border-gray-200 dark:border-gray-700"
            >
              Export Data
            </Button>
            <Button
              variant="outline"
              className="w-full border-gray-200 dark:border-gray-700"
            >
              Backup Database
            </Button>
            <Button
              variant="outline"
              className="w-full border-red-200 dark:border-red-700 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              Clear All Data
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

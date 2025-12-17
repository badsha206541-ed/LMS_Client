import { useState } from 'react';
import { Moon, Sun, Bell, User, Mail } from 'lucide-react';
import { Button } from '../ui/Button';
import { Switch } from '../ui/Switch';
import { Label } from '../ui/Label';
import { Input } from '../ui/Input';
import { useOutletContext } from 'react-router-dom';
import { useAppSelector } from '../../redux/hooks';

export function MemberSettingsPage() {
 const { toggleTheme } = useOutletContext();
  const isDarkMode = useAppSelector((state) => state.theme?.isDarkMode);
  return (
    <div className="p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      <div className="mb-8">
        <h1 className="text-gray-900 dark:text-white mb-1">Settings</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Manage your preferences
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
              <Switch checked={!isDarkMode} onCheckedChange={toggleDarkMode} />
            </div>
          </div>
        </div>

        {/* Profile */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <User className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            <h2 className="text-gray-900 dark:text-white">Profile</h2>
          </div>
          <div className="space-y-4">
            <div>
              <Label className="text-gray-900 dark:text-white">Full Name</Label>
              <Input
                type="text"
                defaultValue="John Smith"
                className="mt-1 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
              />
            </div>
            <div>
              <Label className="text-gray-900 dark:text-white">Email</Label>
              <Input
                type="email"
                defaultValue="john.smith@email.com"
                className="mt-1 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
              />
            </div>
            <div>
              <Label className="text-gray-900 dark:text-white">
                Phone Number
              </Label>
              <Input
                type="tel"
                defaultValue="+1 234-567-8900"
                className="mt-1 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
              />
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">
              Save Changes
            </Button>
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
                  Due Date Reminders
                </Label>
                <p className="text-gray-500 dark:text-gray-400">
                  Get notified before books are due
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-gray-900 dark:text-white">
                  New Books
                </Label>
                <p className="text-gray-500 dark:text-gray-400">
                  Updates on new arrivals
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-gray-900 dark:text-white">
                  Email Notifications
                </Label>
                <p className="text-gray-500 dark:text-gray-400">
                  Receive updates via email
                </p>
              </div>
              <Switch />
            </div>
          </div>
        </div>

        {/* Email Preferences */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <Mail className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            <h2 className="text-gray-900 dark:text-white">Email Preferences</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-gray-900 dark:text-white">
                  Weekly Newsletter
                </Label>
                <p className="text-gray-500 dark:text-gray-400">
                  Book recommendations and news
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-gray-900 dark:text-white">
                  Promotional Emails
                </Label>
                <p className="text-gray-500 dark:text-gray-400">
                  Special offers and events
                </p>
              </div>
              <Switch />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

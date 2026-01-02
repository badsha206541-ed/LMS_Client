import { useState } from "react";
import { Moon, Sun, Bell, User, Mail, ChevronDown, Lock , Eye, EyeOff} from "lucide-react";
import { Button } from "../ui/Button";
import { Switch } from "../ui/Switch";
import { Label } from "../ui/Label";
import { Input } from "../ui/Input";
import { useOutletContext } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../../redux/hooks";
import {
  useUpdateNameMutation,
  useChangePasswordMutation,
} from "../../redux/features/users/usersApi";
import { updateUser } from "../../redux/features/auth/authSlice";
import toast from "react-hot-toast";
export function MemberSettingsPage() {
  const { toggleTheme } = useOutletContext();
  const isDarkMode = useAppSelector((state) => state.theme?.isDarkMode);
  const user = useAppSelector((state) => state.auth.user);
  const [fullName, setFullName] = useState(user?.name || "");
  const dispatch = useAppDispatch();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPasswords, setShowPasswords] = useState({
  current: false,
  new: false,
  confirm: false,
});

  const [updateProfile, { isLoading: isUpdatingProfile }] =
    useUpdateNameMutation();

  const [changePassword, { isLoading: isChangingPassword }] =
    useChangePasswordMutation();

  const handleUpdateName = async () => {
    try {
      await updateProfile({
        userId: user?.userId,
        name: fullName,
      }).unwrap();

      dispatch(
        // Update the name in the auth slice if necessary
        updateUser({ name: fullName })
      );

      toast.success("Name updated successfully");
    } catch (err) {
      toast.error(
        err?.data?.message || "Failed to update name. Please try again."
      );
    }
  };

  const handleChangePassword = async () => {
    if (newPassword !== confirmPassword) {
      toast.error("New password and confirm password do not match.");
      return;
    }
    try {
      await changePassword({
        userId: user?.userId,
        oldPassword: currentPassword,
        newPassword: newPassword,
      }).unwrap();
      toast.success("Password changed successfully");
      // Clear input fields
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      toast.error(
        err?.data?.message || "Failed to change password. Please try again."
      );
    }
  };

  /* ---------------- Collapsible Logic ---------------- */
  const [openSections, setOpenSections] = useState(
    new Set(["appearance", "profile"])
  );

  const toggleSection = (key) => {
    setOpenSections((prev) => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  };

  const isOpen = (key) => openSections.has(key);
  /* -------------------------------------------------- */

  return (
    <div className="p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      <div className="mb-8">
        <h1 className="text-gray-900 dark:text-white mb-1">Settings</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Manage your preferences
        </p>
      </div>

      <div className="max-w-3xl space-y-6">
        {/* ================= Appearance ================= */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <button
            onClick={() => toggleSection("appearance")}
            className="flex items-center justify-between mb-4 w-full text-left"
          >
            <div className="flex items-center gap-3">
              {!isDarkMode ? (
                <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              ) : (
                <Sun className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              )}
              <h2 className="text-gray-900 dark:text-white">Appearance</h2>
            </div>

            <ChevronDown
              className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${
                isOpen("appearance") ? "rotate-180" : ""
              }`}
            />
          </button>

          <div
            className={`transition-all duration-300 overflow-hidden ${
              isOpen("appearance")
                ? "max-h-[500px] opacity-100"
                : "max-h-0 opacity-0 pointer-events-none"
            }`}
          >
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
        </div>

        {/* ================= Profile ================= */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <button
            onClick={() => toggleSection("profile")}
            className="flex items-center justify-between mb-4 w-full text-left"
          >
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              <h2 className="text-gray-900 dark:text-white">Profile</h2>
            </div>

            <ChevronDown
              className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${
                isOpen("profile") ? "rotate-180" : ""
              }`}
            />
          </button>

          <div
            className={`transition-all duration-300 overflow-hidden ${
              isOpen("profile")
                ? "max-h-[700px] opacity-100"
                : "max-h-0 opacity-0 pointer-events-none"
            }`}
          >
            <div className="space-y-4">
              <div>
                <Label className="text-gray-900 dark:text-white">
                  Full Name
                </Label>
                <Input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-1 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
                />
              </div>

              <div>
                <Label className="text-gray-900 dark:text-white">Email</Label>
                <Input
                  type="email"
                  disabled
                  defaultValue={user?.email || ""}
                  className="mt-1 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
                />
              </div>

              <div>
                <Label className="text-gray-900 dark:text-white">
                  Phone Number
                </Label>
                <Input
                  type="tel"
                  disabled
                  defaultValue="+1 234-567-8900"
                  className="mt-1 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
                />
              </div>

              <Button
                className="bg-blue-600 hover:bg-blue-700"
                onClick={handleUpdateName}
                disabled={isUpdatingProfile}
              >
                {isUpdatingProfile ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </div>
        </div>
        {/* ================= Notifications ================= */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <button
            onClick={() => toggleSection("notifications")}
            className="flex items-center justify-between mb-4 w-full text-left"
          >
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              <h2 className="text-gray-900 dark:text-white">Notifications</h2>
            </div>

            <ChevronDown
              className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${
                isOpen("notifications") ? "rotate-180" : ""
              }`}
            />
          </button>

          <div
            className={`transition-all duration-300 overflow-hidden ${
              isOpen("notifications")
                ? "max-h-[500px] opacity-100"
                : "max-h-0 opacity-0 pointer-events-none"
            }`}
          >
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
        </div>

        {/* ================= Email Preferences ================= */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <button
            onClick={() => toggleSection("email")}
            className="flex items-center justify-between mb-4 w-full text-left"
          >
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              <h2 className="text-gray-900 dark:text-white">
                Email Preferences
              </h2>
            </div>

            <ChevronDown
              className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${
                isOpen("email") ? "rotate-180" : ""
              }`}
            />
          </button>

          <div
            className={`transition-all duration-300 overflow-hidden ${
              isOpen("email")
                ? "max-h-[400px] opacity-100"
                : "max-h-0 opacity-0 pointer-events-none"
            }`}
          >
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

        {/* ================= Security ================= */}
      {/* ================= Security ================= */}
<div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
  <button
    onClick={() => toggleSection("security")}
    className="flex items-center justify-between mb-4 w-full text-left"
  >
    <div className="flex items-center gap-3">
      <Lock className="w-5 h-5 text-gray-700 dark:text-gray-300" />
      <h2 className="text-gray-900 dark:text-white">Security</h2>
    </div>

    <ChevronDown
      className={`w-5 h-5 text-gray-500 transition-transform ${
        isOpen("security") ? "rotate-180" : ""
      }`}
    />
  </button>

  <div
    className={`transition-all duration-300 overflow-hidden ${
      isOpen("security")
        ? "max-h-[500px] opacity-100"
        : "max-h-0 opacity-0 pointer-events-none"
    }`}
  >
    <div className="space-y-4 max-w-md">

      {/* Current Password */}
      <div className="relative">
        <Label>Current Password</Label>
        <Input
          required
          type={showPasswords.current ? "text" : "password"}
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          placeholder="Enter current password"
          className="mt-1 pr-10"
        />
        <button
          type="button"
          onClick={() => showPasswords.current ? setShowPasswords({...showPasswords, current: false}) : setShowPasswords({...showPasswords, current: true})}
          className="absolute right-3 top-7 text-gray-500"
        >
          {!showPasswords.current ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>

      {/* New Password */}
      <div className="relative">
        <Label>New Password</Label>
        <Input
          type={showPasswords.new ? "text" : "password"}
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="Enter new password"
          className="mt-1 pr-10"
        />
        <button
          type="button"
          onClick={() => showPasswords.new ? setShowPasswords({...showPasswords, new: false}) : setShowPasswords({...showPasswords, new: true})}
          className="absolute right-3 top-7 text-gray-500"
        >
          {!showPasswords.new ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>

      {/* Confirm Password */}
      <div className="relative">
        <Label>Confirm New Password</Label>
        <Input
          type={showPasswords.confirm ? "text" : "password"}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Confirm new password"
          className="mt-1 pr-10"
        />
        <button
          type="button"
          onClick={() => showPasswords.confirm ? setShowPasswords({...showPasswords, confirm: false}) : setShowPasswords({...showPasswords, confirm: true})}
          className="absolute right-3 top-7 text-gray-500"
        >
          {!showPasswords.confirm ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>

      <Button
        className="bg-blue-600 hover:bg-blue-700"
        onClick={handleChangePassword}
        disabled={isChangingPassword}
      >
        {isChangingPassword ? "Updating..." : "Update Password"}
      </Button>
    </div>
  </div>
</div>

      </div>
    </div>
  );
}

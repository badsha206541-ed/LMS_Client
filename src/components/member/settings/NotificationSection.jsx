import { Bell } from "lucide-react";
import { Switch, Label } from "../../ui/index.js";
import { SettingsSection } from "./SettingsSection.jsx";

export function NotificationsSection({ open, onToggle }) {
  return (
    <SettingsSection
      icon={Bell}
      title="Notifications"
      open={open}
      onToggle={onToggle}
    >
      <div className="space-y-4">
        <NotificationItem
          label="Due Date Reminders"
          description="Get notified before books are due"
          defaultChecked
        />

        <NotificationItem
          label="New Books"
          description="Updates on new arrivals"
          defaultChecked
        />

        <NotificationItem
          label="Email Notifications"
          description="Receive updates via email"
        />
      </div>
    </SettingsSection>
  );
}

/* 🔁 Small reusable row */
function NotificationItem({ label, description, defaultChecked }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <Label className="text-gray-900 dark:text-white">{label}</Label>
        <p className="text-gray-500 dark:text-gray-400">{description}</p>
      </div>
      <Switch defaultChecked={defaultChecked} />
    </div>
  );
}

import { useOutletContext } from "react-router-dom";
import { useAppSelector } from "../../../redux/hooks";
import { useCollapsibleSections } from "../../../customHooks/useCollapsibleSections";
import { AppearanceSection } from "./AppearanceSection";
import { ProfileSection } from "./ProfileSection";
import { SecuritySection } from "./SecuritySection";
import { NotificationsSection } from "./NotificationSection";
import { EmailPreferencesSection } from "./EmailPreferencesSection";
import { DataManagementSection } from "./DataManagementSection";
import { SETTINGS_BY_ROLE } from "../../../config/settings.config.js";
import { ComingSoonWrapper } from "../../common/ComingSoonWrapper.jsx";
export function SettingsPage() {
  const { toggleTheme } = useOutletContext();
  const user = useAppSelector((s) => s.auth.user);

  const { isOpen, toggle } = useCollapsibleSections(["appearance", "profile"]);

  const role = user.role;
  const sections = SETTINGS_BY_ROLE[role];

  return (
    <div className="md:p-8 p-4 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      <div className="mb-8">
        <h1 className="text-gray-900 dark:text-white mb-1">Settings</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Manage your preferences
        </p>
      </div>

      <div className="max-w-3xl space-y-6">
        {sections.includes("appearance") && (
          <AppearanceSection
            open={isOpen("appearance")}
            onToggle={() => toggle("appearance")}
            toggleTheme={toggleTheme}
          />
        )}

        {sections.includes("profile") && (
          <ProfileSection
            open={isOpen("profile")}
            onToggle={() => toggle("profile")}
            user={user}
          />
        )}
        {sections.includes("security") && (
          <SecuritySection
            open={isOpen("security")}
            onToggle={() => toggle("security")}
            userId={user.userId}
          />
        )}
        {sections.includes("notifications") && (
          <NotificationsSection
            open={isOpen("notifications")}
            onToggle={() => toggle("notifications")}
          />
        )}
        {sections.includes("email") && (
          <EmailPreferencesSection
            open={isOpen("email")}
            onToggle={() => toggle("email")}
          />
        )}
        {sections.includes("dataManagement") && (
          <DataManagementSection
            open={isOpen("dataManagement")}
            onToggle={() => toggle("dataManagement")}
          />
        )}
      </div>
    </div>
  );
}

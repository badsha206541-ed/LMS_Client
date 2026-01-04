import { User } from "lucide-react";
import { Input, Button, Label } from "../../ui/index.js";

import { SettingsSection } from "./SettingsSection";
import { useProfileSettings } from "../../../customHooks/useProfileSettings.js";

export function ProfileSection({ open, onToggle, user }) {
  const { fullName, setFullName, save, isLoading } = useProfileSettings(user);

  return (
    <SettingsSection
      icon={User}
      title="Profile"
      open={open}
      onToggle={onToggle}
    >
      <div className="space-y-4">
        <div className="ml-1">
          <Label className="text-gray-900 dark:text-white">Full Name</Label>
          <Input
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="mt-1 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
          />
        </div>

        <div>
          <Label className="text-gray-900 dark:text-white">Email</Label>
          <Input
            disabled
            defaultValue={user.email}
            className="mt-1 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
          />
        </div>

        <div>
          <Label className="text-gray-900 dark:text-white">Phone Number</Label>
          <Input
            type="tel"
            disabled
            defaultValue="+1 234-567-8900"
            className="mt-1 bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600"
          />
        </div>

        <Button
          onClick={save}
          disabled={isLoading}
          className="bg-blue-600 hover:bg-blue-700"
        >
          {isLoading ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </SettingsSection>
  );
}

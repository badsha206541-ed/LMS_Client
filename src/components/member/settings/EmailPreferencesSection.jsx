import { Mail } from "lucide-react";
import { Switch, Label } from "../../ui/index.js";
import { SettingsSection } from "./SettingsSection";

export function EmailPreferencesSection({ open, onToggle }) {
  return (
    <SettingsSection
      icon={Mail}
      title="Email Preferences"
      open={open}
      onToggle={onToggle}
    >
      <div className="space-y-4">
        <EmailPreferenceItem
          label="Weekly Newsletter"
          description="Book recommendations and news"
          defaultChecked
        />

        <EmailPreferenceItem
          label="Promotional Emails"
          description="Special offers and events"
        />
      </div>
    </SettingsSection>
  );
}

/* 🔁 Small reusable row */
function EmailPreferenceItem({ label, description, defaultChecked }) {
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

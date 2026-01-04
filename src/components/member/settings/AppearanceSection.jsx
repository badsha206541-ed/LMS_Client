import { Moon, Sun } from "lucide-react";
import { Switch, Label } from "../../ui/index.js";
import { useAppSelector } from "../../../redux/hooks";
import { SettingsSection } from "./SettingsSection";

export function AppearanceSection({ open, onToggle, toggleTheme }) {
  const isDarkMode = useAppSelector((s) => s.theme?.isDarkMode);

  return (
    <SettingsSection
      icon={isDarkMode ? Sun : Moon}
      title="Appearance"
      open={open}
      onToggle={onToggle}
    >
      <div className="flex items-center justify-between">
        <div>
          <Label>Dark Mode</Label>
          <p className="text-gray-500">Toggle dark mode theme</p>
        </div>
        <Switch checked={!isDarkMode} onCheckedChange={toggleTheme} />
      </div>
    </SettingsSection>
  );
}

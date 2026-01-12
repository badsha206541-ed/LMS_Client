import { Database } from "lucide-react";
import { Button } from "../../ui/index.js";
import { SettingsSection } from "./SettingsSection.jsx";
import { ComingSoonWrapper } from "../../common/ComingSoonWrapper.jsx";
export function DataManagementSection({ open, onToggle }) {
  return (
    <ComingSoonWrapper message="Data management tools are coming soon 🚀">
      <SettingsSection
        icon={Database}
        title="Data Management"
        open={open}
        onToggle={onToggle}
      >
        <span className="text-xs text-muted-foreground">Planned Feature</span>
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
      </SettingsSection>
    </ComingSoonWrapper>
  );
}

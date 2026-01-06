import { ChevronDown } from "lucide-react";

export function SettingsSection({
  icon: Icon,
  title,
  open,
  onToggle,
  children,
}) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border dark:border-gray-700">
      <button
        onClick={onToggle}
        className="flex items-center justify-between mb-4 w-full"
      >
        <div className="flex items-center gap-3">
          <Icon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          <h2 className="text-gray-900 dark:text-white">{title}</h2>
          {["Email Preferences", "Data Management"].includes(title) && (
            <span
              className="
    ml-auto
    text-xs
    font-medium
    bg-yellow-100
    text-yellow-700
    dark:bg-yellow-900/30
    dark:text-yellow-400
    px-2
    py-0.5
    rounded-full
  "
            >
              Coming Soon
            </span>
          )}
        </div>

        <ChevronDown
          className={`w-5 h-5 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div
        className={`transition-all duration-300 overflow-hidden ${
          open ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

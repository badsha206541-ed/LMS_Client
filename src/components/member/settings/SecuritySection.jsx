import { Lock, Eye, EyeOff } from "lucide-react";
import { Input, Button, Label } from "../../ui/index.js";
import { SettingsSection } from "./SettingsSection";
import { useSecuritySettings } from "../../../customHooks/useSecuritySettings.js";
import { useState } from "react";

export function SecuritySection({ open, onToggle, userId }) {
  const { values, setValues, update, isLoading } = useSecuritySettings(userId);

  const [show, setShow] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const toggleEye = (key) => setShow((p) => ({ ...p, [key]: !p[key] }));

  return (
    <SettingsSection
      icon={Lock}
      title="Security"
      open={open}
      onToggle={onToggle}
    >
      <div className="space-y-4 max-w-md">
        {/* Current Password */}
        <div className="relative ml-1">
          <Label>Current Password</Label>
          <Input
            type={show.current ? "text" : "password"}
            value={values.current}
            onChange={(e) => setValues({ ...values, current: e.target.value })}
            className="pr-10 mt-1"
            placeholder="Enter current password"
          />
          <EyeButton
            active={show.current}
            onClick={() => toggleEye("current")}
          />
        </div>

        {/* New Password */}
        <div className="relative ml-1">
          <Label>New Password</Label>
          <Input
            type={show.new ? "text" : "password"}
            value={values.new}
            onChange={(e) => setValues({ ...values, new: e.target.value })}
            className="pr-10 mt-1"
            placeholder="Enter new password"
          />
          <EyeButton active={show.new} onClick={() => toggleEye("new")} />
        </div>

        {/* Confirm Password */}
        <div className="relative ml-1">
          <Label>Confirm New Password</Label>
          <Input
            type={show.confirm ? "text" : "password"}
            value={values.confirm}
            onChange={(e) => setValues({ ...values, confirm: e.target.value })}
            className="pr-10 mt-1"
            placeholder="Confirm new password"
          />
          <EyeButton
            active={show.confirm}
            onClick={() => toggleEye("confirm")}
          />
        </div>

        <Button
          onClick={update}
          disabled={isLoading}
          className="bg-blue-600 hover:bg-blue-700"
        >
          {isLoading ? "Updating..." : "Update Password"}
        </Button>
      </div>
    </SettingsSection>
  );
}

/* 🔁 Eye Toggle Button */
function EyeButton({ active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="absolute right-3 top-8 text-gray-500"
    >
      {active ? <Eye size={18} /> : <EyeOff size={18} />}
    </button>
  );
}

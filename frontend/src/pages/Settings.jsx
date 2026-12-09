import { useState } from "react";
import { User, Bell, Shield, Palette } from "lucide-react";

function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="p-8 bg-gray-50 min-h-full">
      <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
      <p className="text-gray-500 mt-1">
        Manage your account and application preferences.
      </p>

      <div className="mt-8 space-y-5 max-w-3xl">
        <div className="bg-white p-6 rounded-2xl border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <User className="text-green-600" />
            <h2 className="font-semibold text-gray-800">Account</h2>
          </div>
          <p className="text-sm text-gray-500">
            Manage your profile information.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="text-green-600" />
            <h2 className="font-semibold text-gray-800">Notifications</h2>
          </div>
          <label className="flex items-center justify-between text-sm text-gray-600">
            Enable notifications
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
              className="accent-green-600 w-4 h-4"
            />
          </label>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <Palette className="text-green-600" />
            <h2 className="font-semibold text-gray-800">Appearance</h2>
          </div>
          <label className="flex items-center justify-between text-sm text-gray-600">
            Dark mode preference
            <input
              type="checkbox"
              checked={darkMode}
              onChange={(e) => setDarkMode(e.target.checked)}
              className="accent-green-600 w-4 h-4"
            />
          </label>
          <p className="text-xs text-gray-400 mt-2">
            Preference only; dark theme is not applied yet.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="text-green-600" />
            <h2 className="font-semibold text-gray-800">Privacy & Security</h2>
          </div>
          <p className="text-sm text-gray-500">
            Your resume and chat data are managed by the application.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Settings;

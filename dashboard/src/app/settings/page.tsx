"use client";
import { useState } from "react";

import EnterpriseFeatures from "../security/components/EnterpriseFeatures";
import SettingsSecurityPanel from "../security/components/SettingsSecurityPanel";
import type { EnterpriseFeature } from "../security/types";

const defaultEnterpriseFeatures: EnterpriseFeature[] = [
  { id: "subnet", type: "subnet", enabled: false, config: {} },
  { id: "identity", type: "identity", enabled: false, config: {} },
  { id: "billing", type: "billing", enabled: false, config: {} },
  { id: "compliance", type: "compliance", enabled: false, config: {} },
];

const defaultSettings = {
  theme: "system",
  notifications: true,
  autoUpdate: false,
  language: "en",
  privacy: "standard",
  enterpriseFeatures: defaultEnterpriseFeatures,
};

export default function SettingsPage() {
  const [settings, setSettings] = useState(defaultSettings);
  // interface Settings {
  //   theme: string;
  //   notifications: boolean;
  //   autoUpdate: boolean;
  //   language: string;
  //   privacy: string;
  //   enterpriseFeatures: EnterpriseFeature[];
  // }
  function handleToggleFeature(id: string) {
    setSettings(s => ({
      ...s,
      enterpriseFeatures: s.enterpriseFeatures.map((f) =>
        f.id === id ? { ...f, enabled: !f.enabled } : f
      ),
    }));
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value, type } = e.target;
    let checked = false;
    if (type === "checkbox") {
      checked = (e.target as HTMLInputElement).checked;
    }
    setSettings(s => ({
      ...s,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  return (
    <div className="min-h-screen w-full flex flex-col gap-8 p-6 sm:p-10 bg-neutral-50 dark:bg-neutral-950">
      <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">Settings</h1>
      <form className="bg-white dark:bg-neutral-900 rounded-xl shadow-md p-8 border border-neutral-200 dark:border-neutral-800 max-w-xl flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="theme" className="font-semibold text-neutral-700 dark:text-neutral-200">Theme</label>
          <select name="theme" id="theme" value={settings.theme} onChange={handleChange} className="rounded border border-neutral-300 dark:border-neutral-700 p-2 bg-neutral-100 dark:bg-neutral-800">
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <input type="checkbox" id="notifications" name="notifications" checked={settings.notifications} onChange={handleChange} className="accent-blue-600 w-5 h-5" />
          <label htmlFor="notifications" className="font-semibold text-neutral-700 dark:text-neutral-200">Enable Notifications</label>
        </div>
        <div className="flex items-center gap-2">
          <input type="checkbox" id="autoUpdate" name="autoUpdate" checked={settings.autoUpdate} onChange={handleChange} className="accent-blue-600 w-5 h-5" />
          <label htmlFor="autoUpdate" className="font-semibold text-neutral-700 dark:text-neutral-200">Enable Auto-Update</label>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="language" className="font-semibold text-neutral-700 dark:text-neutral-200">Language</label>
          <select name="language" id="language" value={settings.language} onChange={handleChange} className="rounded border border-neutral-300 dark:border-neutral-700 p-2 bg-neutral-100 dark:bg-neutral-800">
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="zh">Chinese</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="privacy" className="font-semibold text-neutral-700 dark:text-neutral-200">Privacy Level</label>
          <select name="privacy" id="privacy" value={settings.privacy} onChange={handleChange} className="rounded border border-neutral-300 dark:border-neutral-700 p-2 bg-neutral-100 dark:bg-neutral-800">
            <option value="standard">Standard</option>
            <option value="strict">Strict</option>
            <option value="custom">Custom</option>
          </select>
        </div>
        <button type="submit" className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors">Save Settings</button>
      </form>
    <EnterpriseFeatures features={settings.enterpriseFeatures} onToggle={handleToggleFeature} />
    <SettingsSecurityPanel user={"admin"} />
    </div>
  );
}

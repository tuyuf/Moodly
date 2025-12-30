// FILE: src/pages/Profile.tsx
import { useState } from "react";
import PageLayout from "../components/layout/PageLayout";
import { ProfileCard } from "../components/profile/ProfileCard";
import { QuickStats } from "../components/profile/QuickStats";
import { SettingsSheet } from "../components/profile/SettingsSheet";

export default function Profile() {
  const [showSettings, setShowSettings] = useState(false);

  return (
    <PageLayout>
      <div className="px-5 py-8 flex flex-col gap-5">
        <header className="mb-2">
          <h1 className="font-serif-display text-2xl text-primary">Profile</h1>
          <p className="text-sm text-secondary mt-1">Your personal space</p>
        </header>

        {/* User Card */}
        <ProfileCard />

        {/* Quick Stats */}
        <QuickStats />

        {/* Settings Button */}
        <button
          onClick={() => setShowSettings(true)}
          className="glass-panel px-5 py-4 flex items-center justify-between hover:bg-white/70 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="text-lg">⚙️</span>
            <div className="text-left">
              <p className="font-medium text-primary">Settings</p>
              <p className="text-sm text-secondary">Account, data, preferences</p>
            </div>
          </div>
          <span className="text-secondary">→</span>
        </button>

        {/* App Info */}
        <div className="text-center py-6">
          <p className="text-sm text-muted">
            MOODLY is your safe space for<br />
            emotional awareness and reflection.
          </p>
        </div>
      </div>

      {/* Settings Sheet */}
      <SettingsSheet isOpen={showSettings} onClose={() => setShowSettings(false)} />
    </PageLayout>
  );
}


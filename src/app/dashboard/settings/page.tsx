'use client';

import { useState } from 'react';
import { Card, Button, Input, Badge } from '@/components/ui';
import AppHeader from '@/components/layout';
import { DEMO_USER } from '@/lib/data';

const ProfileTab = () => {
  const [name, setName] = useState(DEMO_USER.name);
  const [email, setEmail] = useState(DEMO_USER.email);
  const [role, setRole] = useState(DEMO_USER.role);
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
    }, 1000);
  };

  return (
    <Card className="w-full p-6">
      <h2 className="text-lg font-bold">Profile</h2>
      <form>
        <div className="flex flex-col gap-4">
          <Input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            className="text-sm text-zinc-600 dark:text-zinc-100"
          />
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="text-sm text-zinc-600 dark:text-zinc-100"
          />
          <Input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Role"
            className="text-sm text-zinc-600 dark:text-zinc-100"
          />
        </div>
        <Button
          type="button"
          className="bg-zinc-900 text-white hover:bg-zinc-700"
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? 'Saving...' : 'Save'}
        </Button>
        {saving && <div className="text-sm text-emerald-600">Saved!</div>}
      </form>
    </Card>
  );
};

const NotificationsTab = () => {
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    weeklyDigest: true,
  });

  const handleToggle = (type: string) => {
    setNotifications((prev) => ({ ...prev, [type]: !prev[type] }));
  };

  return (
    <Card className="w-full p-6">
      <h2 className="text-lg font-bold">Notifications</h2>
      <div className="flex flex-col gap-4">
        <div className="flex justify-between">
          <span>Email</span>
          <div className="text-xs rounded border border-zinc-200 p-1">
            <input
              type="checkbox"
              checked={notifications.email}
              onChange={() => handleToggle('email')}
            />
          </div>
        </div>
        <div className="flex justify-between">
          <span>Push</span>
          <div className="text-xs rounded border border-zinc-200 p-1">
            <input
              type="checkbox"
              checked={notifications.push}
              onChange={() => handleToggle('push')}
            />
          </div>
        </div>
        <div className="flex justify-between">
          <span>Weekly Digest</span>
          <div className="text-xs rounded border border-zinc-200 p-1">
            <input
              type="checkbox"
              checked={notifications.weeklyDigest}
              onChange={() => handleToggle('weeklyDigest')}
            />
          </div>
        </div>
      </div>
    </Card>
  );
};

const AppearanceTab = () => {
  const [theme, setTheme] = useState('dark');
  const [language, setLanguage] = useState('en');

  const handleThemeChange = (theme: string) => {
    setTheme(theme);
  };

  const handleLanguageChange = (language: string) => {
    setLanguage(language);
  };

  return (
    <Card className="w-full p-6">
      <h2 className="text-lg font-bold">Appearance</h2>
      <div className="flex flex-col gap-4">
        <div className="flex justify-between">
          <span>Theme</span>
          <div className="flex gap-2">
            <Badge
              className="bg-emerald-50 text-emerald-600 dark:bg-emerald-100 dark:text-emerald-800 rounded-lg"
              onClick={() => handleThemeChange('dark')}
              active={theme === 'dark'}
            >
              Dark
            </Badge>
            <Badge
              className="bg-zinc-50 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-100 rounded-lg"
              onClick={() => handleThemeChange('light')}
              active={theme === 'light'}
            >
              Light
            </Badge>
            <Badge
              className="bg-zinc-50 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-100 rounded-lg"
              onClick={() => handleThemeChange('system')}
              active={theme === 'system'}
            >
              System
            </Badge>
          </div>
        </div>
        <div className="flex justify-between">
          <span>Language</span>
          <div className="flex gap-2">
            <Badge
              className="bg-emerald-50 text-emerald-600 dark:bg-emerald-100 dark:text-emerald-800 rounded-lg"
              onClick={() => handleLanguageChange('en')}
              active={language === 'en'}
            >
              English
            </Badge>
            <Badge
              className="bg-zinc-50 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-100 rounded-lg"
              onClick={() => handleLanguageChange('fr')}
              active={language === 'fr'}
            >
              Français
            </Badge>
          </div>
        </div>
      </div>
    </Card>
  );
};

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="flex h-screen">
      <div className="w-64 p-6 border-r border-zinc-200">
        <ul>
          <li
            className={activeTab === 'profile' ? 'bg-zinc-900 text-white' : 'text-zinc-600 dark:text-zinc-100'}
            onClick={() => setActiveTab('profile')}
          >
            Profile
          </li>
          <li
            className={activeTab === 'notifications' ? 'bg-zinc-900 text-white' : 'text-zinc-600 dark:text-zinc-100'}
            onClick={() => setActiveTab('notifications')}
          >
            Notifications
          </li>
          <li
            className={activeTab === 'appearance' ? 'bg-zinc-900 text-white' : 'text-zinc-600 dark:text-zinc-100'}
            onClick={() => setActiveTab('appearance')}
          >
            Appearance
          </li>
        </ul>
      </div>
      <div className="w-full p-6">
        {activeTab === 'profile' && <ProfileTab />}
        {activeTab === 'notifications' && <NotificationsTab />}
        {activeTab === 'appearance' && <AppearanceTab />}
      </div>
    </div>
  );
};

export default SettingsPage;
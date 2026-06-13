import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun, Bell, Mail, Smartphone, Palette } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/common/ThemeToggle';

const Toggle = ({ checked, onChange }) => (
  <button
    onClick={onChange}
    className={`relative flex h-7 w-12 items-center rounded-full transition-colors duration-300 ${checked ? 'bg-brand-gradient' : 'bg-slate-200 dark:bg-white/10'}`}
  >
    <motion.div
      className="h-5 w-5 rounded-full bg-white shadow-card"
      animate={{ x: checked ? 24 : 4 }}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
    />
  </button>
);

const Settings = () => {
  const { theme } = useTheme();
  const { updateUser } = useAuth();
  const [prefs, setPrefs] = useState({
    taskCreated: true,
    taskUpdated: true,
    taskCompleted: true,
    dueReminders: true,
    emailDigest: false,
  });

  const togglePref = (key) => setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));

  const handleThemeSave = async (selected) => {
    try {
      await updateUser({ theme: selected });
    } catch {
      // theme already applied locally; persistence failure is non-blocking
    }
  };

  return (
    <div className="space-y-5 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold font-display">Settings</h1>
        <p className="mt-1 text-sm text-muted dark:text-muted-dark">Customize your TaskFlow Pro experience</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Palette size={18} className="text-brand-500" />
          <h3 className="text-base font-semibold font-display">Appearance</h3>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-border dark:border-border-dark p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gradient-soft text-brand-500 dark:text-brand-300">
              {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
            </div>
            <div>
              <p className="text-sm font-medium">Theme</p>
              <p className="text-xs text-muted dark:text-muted-dark">Currently using {theme === 'dark' ? 'Dark' : 'Light'} mode</p>
            </div>
          </div>
          <ThemeToggle />
        </div>
        <button onClick={() => handleThemeSave(theme)} className="btn-secondary mt-3 text-xs">
          Save as default theme
        </button>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Bell size={18} className="text-brand-500" />
          <h3 className="text-base font-semibold font-display">Notifications</h3>
        </div>
        <div className="divide-y divide-border dark:divide-border-dark">
          {[
            { key: 'taskCreated', label: 'Task created', desc: 'Get notified when a new task is created' },
            { key: 'taskUpdated', label: 'Task updated', desc: 'Get notified when a task is edited' },
            { key: 'taskCompleted', label: 'Task completed', desc: 'Get notified when a task is marked complete' },
            { key: 'dueReminders', label: 'Due date reminders', desc: 'Get reminders before tasks are due' },
          ].map(({ key, label, desc }) => (
            <div key={key} className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm font-medium">{label}</p>
                <p className="text-xs text-muted dark:text-muted-dark">{desc}</p>
              </div>
              <Toggle checked={prefs[key]} onChange={() => togglePref(key)} />
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Mail size={18} className="text-brand-500" />
          <h3 className="text-base font-semibold font-display">Email Preferences</h3>
        </div>
        <div className="flex items-center justify-between py-1">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gradient-soft text-brand-500 dark:text-brand-300">
              <Smartphone size={18} />
            </div>
            <div>
              <p className="text-sm font-medium">Weekly summary email</p>
              <p className="text-xs text-muted dark:text-muted-dark">Receive a digest of your productivity each week</p>
            </div>
          </div>
          <Toggle checked={prefs.emailDigest} onChange={() => togglePref('emailDigest')} />
        </div>
      </motion.div>
    </div>
  );
};

export default Settings;

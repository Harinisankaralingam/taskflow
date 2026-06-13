import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, ShieldCheck } from 'lucide-react';
import ProfileForm from '../components/profile/ProfileForm';
import ChangePasswordForm from '../components/profile/ChangePasswordForm';

const tabs = [
  { id: 'profile', label: 'Profile Info', icon: User },
  { id: 'security', label: 'Security', icon: ShieldCheck },
];

const Profile = () => {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold font-display">Profile Settings</h1>
        <p className="mt-1 text-sm text-muted dark:text-muted-dark">Manage your personal information and account security</p>
      </div>

      <div className="card p-1.5 inline-flex gap-1">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`relative flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors duration-200 ${
              activeTab === id ? 'text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-brand-50 dark:hover:bg-white/5'
            }`}
          >
            {activeTab === id && (
              <motion.div layoutId="profile-tab" className="absolute inset-0 rounded-xl bg-brand-gradient" transition={{ type: 'spring', stiffness: 350, damping: 30 }} />
            )}
            <Icon size={16} className="relative z-10" />
            <span className="relative z-10">{label}</span>
          </button>
        ))}
      </div>

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="card max-w-2xl p-6"
      >
        {activeTab === 'profile' ? <ProfileForm /> : <ChangePasswordForm />}
      </motion.div>
    </div>
  );
};

export default Profile;

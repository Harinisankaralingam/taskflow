import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Save } from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../common/Avatar';
import Spinner from '../common/Spinner';

const ProfileForm = () => {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: user?.bio || '',
    avatar: user?.avatar || '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateUser(form);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center gap-4">
        <Avatar name={form.name} src={form.avatar} size="xl" />
        <div className="flex-1">
          <label className="mb-1.5 block text-sm font-medium">Avatar URL</label>
          <input
            type="url"
            value={form.avatar}
            onChange={(e) => setForm({ ...form, avatar: e.target.value })}
            placeholder="https://example.com/avatar.jpg"
            className="input-field"
          />
          <p className="mt-1 text-xs text-muted dark:text-muted-dark">Paste a link to an image, or leave blank for initials.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Full Name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="input-field"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Email</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="input-field"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium">Bio</label>
        <textarea
          value={form.bio}
          onChange={(e) => setForm({ ...form, bio: e.target.value })}
          placeholder="Tell us a little about yourself..."
          rows={3}
          maxLength={250}
          className="input-field resize-none"
        />
        <p className="mt-1 text-right text-xs text-muted dark:text-muted-dark">{form.bio.length}/250</p>
      </div>

      <motion.button type="submit" disabled={loading} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className="btn-primary">
        {loading ? <Spinner size="sm" /> : <><Save size={16} /> Save Changes</>}
      </motion.button>
    </form>
  );
};

export default ProfileForm;

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, KeyRound, Eye, EyeOff } from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';
import Spinner from '../common/Spinner';

const ChangePasswordForm = () => {
  const { changePassword } = useAuth();
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.currentPassword) newErrors.currentPassword = 'Current password is required';
    if (!form.newPassword) newErrors.newPassword = 'New password is required';
    else if (form.newPassword.length < 6) newErrors.newPassword = 'Password must be at least 6 characters';
    if (form.newPassword !== form.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await changePassword({ currentPassword: form.currentPassword, newPassword: form.newPassword });
      setForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { key: 'currentPassword', label: 'Current Password', icon: Lock },
    { key: 'newPassword', label: 'New Password', icon: KeyRound },
    { key: 'confirmPassword', label: 'Confirm New Password', icon: KeyRound },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {fields.map(({ key, label, icon: Icon }) => (
        <div key={key}>
          <label className="mb-1.5 block text-sm font-medium">{label}</label>
          <div className="relative">
            <Icon size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted dark:text-muted-dark" />
            <input
              type={show ? 'text' : 'password'}
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              className="input-field pl-10 pr-10"
              autoComplete="new-password"
            />
            {key === 'newPassword' && (
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted dark:text-muted-dark hover:text-brand-500"
              >
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            )}
          </div>
          {errors[key] && <p className="mt-1 text-xs text-rose-500">{errors[key]}</p>}
        </div>
      ))}

      <motion.button type="submit" disabled={loading} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className="btn-primary">
        {loading ? <Spinner size="sm" /> : 'Update Password'}
      </motion.button>
    </form>
  );
};

export default ChangePasswordForm;

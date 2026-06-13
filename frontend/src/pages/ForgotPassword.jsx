import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import Spinner from '../components/common/Spinner';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }
    setError('');
    setLoading(true);
    // Simulated request - wire this up to a real password-reset endpoint in production
    await new Promise((resolve) => setTimeout(resolve, 900));
    setLoading(false);
    setSent(true);
  };

  if (sent) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
          <CheckCircle2 size={28} />
        </div>
        <h2 className="text-xl font-bold font-display">Check your inbox</h2>
        <p className="mt-2 text-sm text-muted dark:text-muted-dark">
          If an account exists for <span className="font-medium">{email}</span>, we've sent a link to reset your password.
        </p>
        <Link to="/login" className="btn-secondary mt-6 inline-flex">
          <ArrowLeft size={16} /> Back to Sign In
        </Link>
      </motion.div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold font-display">Forgot password?</h2>
      <p className="mt-1 text-sm text-muted dark:text-muted-dark">
        Enter your email and we'll send you a link to reset your password.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Email</label>
          <div className="relative">
            <Mail size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted dark:text-muted-dark" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="input-field pl-10"
              autoComplete="email"
            />
          </div>
          {error && <p className="mt-1 text-xs text-rose-500">{error}</p>}
        </div>

        <motion.button
          type="submit"
          disabled={loading}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="btn-primary w-full"
        >
          {loading ? <Spinner size="sm" /> : 'Send Reset Link'}
        </motion.button>
      </form>

      <Link to="/login" className="mt-6 flex items-center justify-center gap-1.5 text-sm font-medium text-brand-500 hover:text-brand-600 transition-colors">
        <ArrowLeft size={14} /> Back to Sign In
      </Link>
    </div>
  );
};

export default ForgotPassword;

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, SearchX } from 'lucide-react';
import ThemeToggle from '../components/common/ThemeToggle';

const NotFound = () => (
  <div className="relative flex min-h-screen flex-col items-center justify-center bg-surface dark:bg-surface-dark px-4 text-center">
    <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-brand-400/30 blur-3xl" />
    <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-accent-400/30 blur-3xl" />
    <div className="absolute right-4 top-4"><ThemeToggle /></div>

    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10">
      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-brand-gradient-soft text-brand-500 dark:text-brand-300">
        <SearchX size={36} />
      </div>
      <h1 className="font-display text-5xl font-bold bg-brand-gradient bg-clip-text text-transparent">404</h1>
      <h2 className="mt-2 text-xl font-semibold font-display">Page not found</h2>
      <p className="mt-2 max-w-sm text-sm text-muted dark:text-muted-dark">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/dashboard" className="btn-primary mt-6 inline-flex">
        <Home size={16} /> Back to Dashboard
      </Link>
    </motion.div>
  </div>
);

export default NotFound;

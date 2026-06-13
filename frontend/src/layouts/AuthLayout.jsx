import React from 'react';
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Kanban, Zap, ShieldCheck } from 'lucide-react';
import ThemeToggle from '../components/common/ThemeToggle';

const features = [
  { icon: Kanban, text: 'Drag-and-drop Kanban boards that feel alive' },
  { icon: Zap, text: 'Real-time updates across every device' },
  { icon: ShieldCheck, text: 'Secure JWT authentication out of the box' },
];

const AuthLayout = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-surface dark:bg-surface-dark">
      {/* Ambient gradient orbs */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-brand-400/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-accent-400/30 blur-3xl" />

      <div className="absolute right-4 top-4 z-10">
        <ThemeToggle />
      </div>

      <div className="relative z-10 mx-auto grid min-h-screen max-w-6xl grid-cols-1 lg:grid-cols-2">
        {/* Left: branding panel */}
        <div className="hidden lg:flex flex-col justify-center px-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-8 flex items-center gap-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-glow">
                <CheckCircle2 size={24} />
              </div>
              <span className="font-display text-2xl font-bold">
                TaskFlow <span className="bg-brand-gradient bg-clip-text text-transparent">Pro</span>
              </span>
            </div>
            <h1 className="font-display text-4xl font-bold leading-tight">
              Organize your work.
              <br />
              <span className="bg-brand-gradient bg-clip-text text-transparent">Ship it faster.</span>
            </h1>
            <p className="mt-4 max-w-md text-muted dark:text-muted-dark">
              TaskFlow Pro brings your tasks, deadlines, and team activity into one
              beautifully designed workspace.
            </p>
            <div className="mt-10 space-y-4">
              {features.map(({ icon: Icon, text }, i) => (
                <motion.div
                  key={text}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 * (i + 1) }}
                  className="flex items-center gap-3"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-gradient-soft text-brand-500 dark:text-brand-300">
                    <Icon size={18} />
                  </div>
                  <span className="text-sm text-slate-600 dark:text-slate-300">{text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right: form panel */}
        <div className="flex items-center justify-center px-4 py-12 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="card w-full max-w-md p-6 sm:p-8"
          >
            {/* Mobile branding */}
            <div className="mb-6 flex items-center gap-2 lg:hidden">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-glow">
                <CheckCircle2 size={20} />
              </div>
              <span className="font-display text-lg font-bold">
                TaskFlow <span className="bg-brand-gradient bg-clip-text text-transparent">Pro</span>
              </span>
            </div>
            <Outlet />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;

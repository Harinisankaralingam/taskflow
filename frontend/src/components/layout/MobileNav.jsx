import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutDashboard,
  Kanban,
  ListTodo,
  CalendarDays,
  Archive,
  User,
  Settings,
  Menu,
  X,
  CheckCircle2,
} from 'lucide-react';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/board', label: 'Kanban Board', icon: Kanban },
  { to: '/tasks', label: 'All Tasks', icon: ListTodo },
  { to: '/calendar', label: 'Calendar', icon: CalendarDays },
  { to: '/archive', label: 'Archive', icon: Archive },
  { to: '/profile', label: 'Profile', icon: User },
  { to: '/settings', label: 'Settings', icon: Settings },
];

const MobileNav = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-border dark:border-border-dark hover:bg-brand-50 dark:hover:bg-white/5 active:scale-95 transition-all"
      >
        <Menu size={20} />
      </button>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="glass-strong absolute left-0 top-0 h-full w-72 p-4 shadow-glow"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-glow">
                    <CheckCircle2 size={20} />
                  </div>
                  <span className="font-display text-lg font-bold">
                    TaskFlow <span className="bg-brand-gradient bg-clip-text text-transparent">Pro</span>
                  </span>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="rounded-lg p-1.5 hover:bg-brand-50 dark:hover:bg-white/5 active:scale-95 transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="space-y-1">
                {navItems.map(({ to, label, icon: Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
                        isActive
                          ? 'bg-brand-gradient-soft text-brand-600 dark:text-brand-300'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-brand-50 dark:hover:bg-white/5'
                      }`
                    }
                  >
                    <Icon size={18} />
                    {label}
                  </NavLink>
                ))}
              </nav>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MobileNav;

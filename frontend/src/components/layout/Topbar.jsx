import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Plus, LogOut, Search, ChevronDown } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTasks } from '../../context/TaskContext';
import { useNavigate } from 'react-router-dom';
import ThemeToggle from '../common/ThemeToggle';
import Avatar from '../common/Avatar';
import MobileNav from './MobileNav';
import { timeAgo, ACTIVITY_LABELS } from '../../utils/helpers';

const Topbar = ({ onQuickAdd }) => {
  const { user, logout } = useAuth();
  const { activityFeed, filters, updateFilters } = useTasks();
  const [notifOpen, setNotifOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const notifRef = useRef(null);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-border dark:border-border-dark glass">
      <div className="flex items-center gap-3 px-4 py-3 lg:px-8">
        <MobileNav />

        <div className="relative flex-1 max-w-md">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted dark:text-muted-dark" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => updateFilters({ search: e.target.value })}
            placeholder="Search tasks, tags, categories..."
            className="input-field pl-9"
          />
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <motion.button
            onClick={onQuickAdd}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary hidden sm:inline-flex"
          >
            <Plus size={16} /> Quick Add
          </motion.button>
          <motion.button
            onClick={onQuickAdd}
            whileTap={{ scale: 0.9 }}
            className="sm:hidden flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-glow"
            aria-label="Quick add task"
          >
            <Plus size={18} />
          </motion.button>

          <ThemeToggle />

          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => setNotifOpen((o) => !o)}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-border dark:border-border-dark hover:bg-brand-50 dark:hover:bg-white/5 active:scale-95 transition-all"
              aria-label="Notifications"
            >
              <Bell size={18} />
              {activityFeed.length > 0 && (
                <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-rose-500 ring-2 ring-white dark:ring-panel-dark" />
              )}
            </button>
            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="glass-strong absolute right-0 mt-2 w-80 rounded-xl2 shadow-glow overflow-hidden"
                >
                  <div className="border-b border-border dark:border-border-dark px-4 py-3">
                    <h4 className="text-sm font-semibold font-display">Recent Activity</h4>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {activityFeed.length === 0 ? (
                      <p className="px-4 py-6 text-center text-sm text-muted dark:text-muted-dark">No recent activity yet</p>
                    ) : (
                      activityFeed.map((item, i) => (
                        <div key={i} className="flex items-start gap-3 border-b border-border/50 dark:border-border-dark/50 px-4 py-3 last:border-0">
                          <div className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-brand-gradient" />
                          <div className="text-sm">
                            <p className="text-slate-700 dark:text-slate-200">
                              You {ACTIVITY_LABELS[item.action] || item.action}{' '}
                              <span className="font-medium">"{item.title}"</span>
                            </p>
                            <p className="text-xs text-muted dark:text-muted-dark mt-0.5">{timeAgo(item.createdAt)}</p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User menu */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="flex items-center gap-2 rounded-xl border border-border dark:border-border-dark px-2 py-1.5 hover:bg-brand-50 dark:hover:bg-white/5 active:scale-95 transition-all"
            >
              <Avatar name={user?.name} src={user?.avatar} size="sm" />
              <ChevronDown size={14} className="hidden sm:block text-muted dark:text-muted-dark" />
            </button>
            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="glass-strong absolute right-0 mt-2 w-52 rounded-xl2 shadow-glow overflow-hidden"
                >
                  <div className="px-4 py-3 border-b border-border dark:border-border-dark">
                    <p className="text-sm font-semibold truncate">{user?.name}</p>
                    <p className="text-xs text-muted dark:text-muted-dark truncate">{user?.email}</p>
                  </div>
                  <button
                    onClick={() => { setMenuOpen(false); navigate('/profile'); }}
                    className="flex w-full items-center gap-2 px-4 py-2.5 text-sm hover:bg-brand-50 dark:hover:bg-white/5 transition-colors"
                  >
                    <Avatar name={user?.name} src={user?.avatar} size="sm" className="h-5 w-5 text-[10px]" /> View Profile
                  </button>
                  <button
                    onClick={logout}
                    className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;

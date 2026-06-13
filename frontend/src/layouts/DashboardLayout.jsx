import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Sidebar from '../components/layout/Sidebar';
import Topbar from '../components/layout/Topbar';
import TaskFormModal from '../components/tasks/TaskFormModal';

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

const DashboardLayout = () => {
  const location = useLocation();
  const [quickAddOpen, setQuickAddOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface dark:bg-surface-dark">
      <Sidebar />
      <div className="lg:pl-64">
        <Topbar onQuickAdd={() => setQuickAddOpen(true)} />
        <main className="px-4 py-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <TaskFormModal
        isOpen={quickAddOpen}
        onClose={() => setQuickAddOpen(false)}
        mode="create"
      />
    </div>
  );
};

export default DashboardLayout;

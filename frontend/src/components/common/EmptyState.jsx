import React from 'react';
import { motion } from 'framer-motion';

const EmptyState = ({ icon: Icon, title, description, action }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex flex-col items-center justify-center rounded-xl2 border border-dashed border-border dark:border-border-dark py-16 px-6 text-center"
  >
    {Icon && (
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient-soft text-brand-500 dark:text-brand-300">
        <Icon size={26} />
      </div>
    )}
    <h3 className="text-base font-semibold font-display">{title}</h3>
    {description && <p className="mt-1 max-w-sm text-sm text-muted dark:text-muted-dark">{description}</p>}
    {action && <div className="mt-4">{action}</div>}
  </motion.div>
);

export default EmptyState;

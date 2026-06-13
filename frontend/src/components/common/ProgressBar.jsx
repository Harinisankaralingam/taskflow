import React from 'react';
import { motion } from 'framer-motion';

const ProgressBar = ({ value = 0, className = '', showLabel = false }) => {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className={`w-full ${className}`}>
      <div className="h-2 w-full rounded-full bg-brand-50 dark:bg-white/10 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-brand-gradient"
          initial={{ width: 0 }}
          animate={{ width: `${clamped}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>
      {showLabel && (
        <span className="mt-1 block text-xs text-muted dark:text-muted-dark">{clamped}% complete</span>
      )}
    </div>
  );
};

export default ProgressBar;

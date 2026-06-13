import React from 'react';
import { motion } from 'framer-motion';

const sizes = {
  sm: 'h-4 w-4 border-2',
  md: 'h-8 w-8 border-2',
  lg: 'h-12 w-12 border-[3px]',
};

const Spinner = ({ size = 'md', className = '' }) => (
  <motion.span
    className={`inline-block rounded-full border-brand-200 border-t-brand-500 dark:border-white/10 dark:border-t-brand-400 ${sizes[size]} ${className}`}
    animate={{ rotate: 360 }}
    transition={{ repeat: Infinity, duration: 0.7, ease: 'linear' }}
  />
);

export default Spinner;

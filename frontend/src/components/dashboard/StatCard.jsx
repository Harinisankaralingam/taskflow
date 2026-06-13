import React from 'react';
import { motion } from 'framer-motion';

const colorMap = {
  brand: 'from-brand-500 to-brand-400',
  cyan: 'from-accent-500 to-accent-400',
  emerald: 'from-emerald-500 to-teal-400',
  rose: 'from-rose-500 to-orange-400',
};

const StatCard = ({ label, value, icon: Icon, color = 'brand', suffix = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ y: -4 }}
    className="card card-hover p-5"
  >
    <div className="flex items-center justify-between">
      <p className="text-sm font-medium text-muted dark:text-muted-dark">{label}</p>
      <div className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${colorMap[color]} text-white shadow-glow`}>
        <Icon size={17} />
      </div>
    </div>
    <p className="mt-3 font-display text-3xl font-bold">
      {value}{suffix}
    </p>
  </motion.div>
);

export default StatCard;

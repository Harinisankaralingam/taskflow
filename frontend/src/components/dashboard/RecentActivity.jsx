import React from 'react';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';
import EmptyState from '../common/EmptyState';
import { timeAgo, ACTIVITY_LABELS } from '../../utils/helpers';

const RecentActivity = ({ activity = [] }) => {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card p-5">
      <h3 className="mb-4 text-sm font-semibold font-display">Recent Activity</h3>

      {activity.length === 0 ? (
        <EmptyState
          icon={Activity}
          title="No activity yet"
          description="Create or update a task to see your activity feed come to life."
        />
      ) : (
        <div className="space-y-4">
          {activity.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className="flex items-start gap-3"
            >
              <div className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-brand-gradient" />
              <div className="text-sm">
                <p className="text-slate-700 dark:text-slate-200">
                  You {ACTIVITY_LABELS[item.action] || item.action}{' '}
                  <span className="font-medium">"{item.title}"</span>
                </p>
                <p className="text-xs text-muted dark:text-muted-dark mt-0.5">{timeAgo(item.createdAt)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default RecentActivity;

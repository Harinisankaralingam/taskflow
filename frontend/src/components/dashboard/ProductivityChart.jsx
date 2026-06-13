import React from 'react';
import { motion } from 'framer-motion';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';

const STATUS_COLORS = {
  Todo: '#94a3b8',
  'In Progress': '#3b82f6',
  Review: '#8b5cf6',
  Completed: '#10b981',
};

const PRIORITY_COLORS = {
  Low: '#10b981',
  Medium: '#f59e0b',
  High: '#fb923c',
  Urgent: '#f43f5e',
};

const ProductivityChart = ({ byStatus = [], byPriority = [] }) => {
  const statusData = byStatus.map((s) => ({ name: s._id, value: s.count }));
  const priorityData = byPriority.map((p) => ({ name: p._id, value: p.count }));

  const hasStatusData = statusData.some((d) => d.value > 0);
  const hasPriorityData = priorityData.some((d) => d.value > 0);

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card p-5">
        <h3 className="mb-3 text-sm font-semibold font-display">Tasks by Status</h3>
        {hasStatusData ? (
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                animationDuration={700}
              >
                {statusData.map((entry) => (
                  <Cell key={entry.name} fill={STATUS_COLORS[entry.name] || '#a78bfa'} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 8px 24px -8px rgba(0,0,0,0.2)', fontSize: '12px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-[220px] items-center justify-center text-sm text-muted dark:text-muted-dark">
            No task data yet
          </div>
        )}
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          {Object.entries(STATUS_COLORS).map(([name, color]) => (
            <div key={name} className="flex items-center gap-1.5 text-xs text-muted dark:text-muted-dark">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} /> {name}
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="card p-5">
        <h3 className="mb-3 text-sm font-semibold font-display">Tasks by Priority</h3>
        {hasPriorityData ? (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={priorityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 8px 24px -8px rgba(0,0,0,0.2)', fontSize: '12px' }}
              />
              <Bar dataKey="value" radius={[8, 8, 0, 0]} animationDuration={700}>
                {priorityData.map((entry) => (
                  <Cell key={entry.name} fill={PRIORITY_COLORS[entry.name] || '#7C3AED'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-[220px] items-center justify-center text-sm text-muted dark:text-muted-dark">
            No task data yet
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default ProductivityChart;

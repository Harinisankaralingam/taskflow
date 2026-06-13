import React from 'react';
import { motion } from 'framer-motion';
import { Star, ArrowUpDown, RotateCcw } from 'lucide-react';
import { useTasks } from '../../context/TaskContext';
import { PRIORITIES, STATUSES, CATEGORY_OPTIONS } from '../../utils/constants';

const TaskFilters = () => {
  const { filters, updateFilters, resetFilters } = useTasks();

  return (
    <div className="card flex flex-wrap items-center gap-3 p-3">
      <select
        value={filters.status}
        onChange={(e) => updateFilters({ status: e.target.value })}
        className="input-field w-auto min-w-[130px]"
      >
        <option value="">All Statuses</option>
        {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>

      <select
        value={filters.priority}
        onChange={(e) => updateFilters({ priority: e.target.value })}
        className="input-field w-auto min-w-[130px]"
      >
        <option value="">All Priorities</option>
        {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
      </select>

      <select
        value={filters.category}
        onChange={(e) => updateFilters({ category: e.target.value })}
        className="input-field w-auto min-w-[130px]"
      >
        <option value="">All Categories</option>
        {CATEGORY_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
      </select>

      <div className="flex items-center gap-1.5">
        <select
          value={filters.sortBy}
          onChange={(e) => updateFilters({ sortBy: e.target.value })}
          className="input-field w-auto min-w-[150px]"
        >
          <option value="createdAt">Sort: Date Created</option>
          <option value="dueDate">Sort: Due Date</option>
          <option value="priority">Sort: Priority</option>
        </select>
        <button
          onClick={() => updateFilters({ order: filters.order === 'asc' ? 'desc' : 'asc' })}
          className="btn-ghost border border-border dark:border-border-dark"
          aria-label="Toggle sort order"
          title={filters.order === 'asc' ? 'Ascending' : 'Descending'}
        >
          <ArrowUpDown size={16} className={filters.order === 'asc' ? 'rotate-180 transition-transform' : 'transition-transform'} />
        </button>
      </div>

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => updateFilters({ favorite: !filters.favorite })}
        className={`btn-ghost border ${filters.favorite ? 'border-amber-300 bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400' : 'border-border dark:border-border-dark'}`}
      >
        <Star size={16} className={filters.favorite ? 'fill-amber-400 text-amber-400' : ''} /> Favorites
      </motion.button>

      <button onClick={resetFilters} className="btn-ghost text-muted dark:text-muted-dark ml-auto">
        <RotateCcw size={14} /> Reset
      </button>
    </div>
  );
};

export default TaskFilters;

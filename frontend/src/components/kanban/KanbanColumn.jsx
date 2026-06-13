import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { STATUS_STYLES } from '../../utils/constants';
import KanbanCard from './KanbanCard';
import EmptyState from '../common/EmptyState';
import { Inbox } from 'lucide-react';

const KanbanColumn = ({ status, tasks, onDragStart, onDragEnd, onDrop, draggingId, isOver, onDragOverColumn, onDragLeaveColumn }) => {
  const style = STATUS_STYLES[status] || STATUS_STYLES.Todo;

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); onDragOverColumn(status); }}
      onDragLeave={() => onDragLeaveColumn(status)}
      onDrop={(e) => onDrop(e, status)}
      className={`flex h-full min-h-[420px] w-full flex-shrink-0 flex-col rounded-xl2 border transition-colors duration-200 sm:w-80 ${
        isOver
          ? 'border-brand-400 bg-brand-gradient-soft'
          : 'border-border dark:border-border-dark bg-white/40 dark:bg-white/[0.02]'
      }`}
    >
      <div className="flex items-center justify-between px-4 py-3.5">
        <div className="flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-full bg-gradient-to-br ${style.accent}`} />
          <h3 className="text-sm font-semibold font-display">{status}</h3>
        </div>
        <span className="rounded-full bg-brand-50 dark:bg-white/10 px-2 py-0.5 text-xs font-semibold text-brand-600 dark:text-brand-300">
          {tasks.length}
        </span>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-3 pb-3">
        <AnimatePresence>
          {tasks.map((task) => (
            <KanbanCard
              key={task._id}
              task={task}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
              isDragging={draggingId === task._id}
            />
          ))}
        </AnimatePresence>

        {tasks.length === 0 && (
          <div className="flex h-32 items-center justify-center rounded-xl border border-dashed border-border dark:border-border-dark">
            <p className="text-xs text-muted dark:text-muted-dark flex items-center gap-1.5"><Inbox size={14} /> Drop tasks here</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default KanbanColumn;

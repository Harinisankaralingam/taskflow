import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MessageSquare, Star } from 'lucide-react';
import { PRIORITY_STYLES } from '../../utils/constants';
import { formatDueDate, isOverdue } from '../../utils/helpers';
import { useTasks } from '../../context/TaskContext';
import TaskDetailModal from '../tasks/TaskDetailModal';

const KanbanCard = ({ task, onDragStart, onDragEnd, isDragging }) => {
  const { toggleFavorite } = useTasks();
  const [detailOpen, setDetailOpen] = useState(false);
  const priorityStyle = PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.Medium;
  const overdue = isOverdue(task.dueDate, task.completed);

  return (
    <>
      <motion.div
        layout
        draggable
        onDragStart={(e) => onDragStart(e, task)}
        onDragEnd={onDragEnd}
        onClick={() => setDetailOpen(true)}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: isDragging ? 0.4 : 1, scale: 1 }}
        whileHover={{ y: -2 }}
        whileDrag={{ scale: 1.03, rotate: 1, boxShadow: '0 12px 32px -8px rgba(124,58,237,0.45)' }}
        className="card cursor-grab active:cursor-grabbing p-3.5"
      >
        <div className="flex items-start justify-between gap-2">
          <span className={`badge ${priorityStyle.badge}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${priorityStyle.dot}`} />
            {task.priority}
          </span>
          <button
            onClick={(e) => { e.stopPropagation(); toggleFavorite(task._id); }}
            aria-label="Toggle favorite"
            className="text-muted dark:text-muted-dark hover:scale-110 transition-transform"
          >
            <Star size={14} className={task.favorite ? 'fill-amber-400 text-amber-400' : ''} />
          </button>
        </div>

        <h4 className="mt-2.5 text-sm font-semibold leading-snug">{task.title}</h4>

        {task.tags?.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {task.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="rounded-md bg-brand-50 dark:bg-white/5 px-1.5 py-0.5 text-[10px] font-medium text-brand-600 dark:text-brand-300">
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-3 flex items-center justify-between text-xs text-muted dark:text-muted-dark">
          {task.dueDate ? (
            <span className={`flex items-center gap-1 ${overdue ? 'text-rose-500 font-medium' : ''}`}>
              <Calendar size={12} /> {formatDueDate(task.dueDate)}
            </span>
          ) : <span />}
          {task.comments?.length > 0 && (
            <span className="flex items-center gap-1"><MessageSquare size={12} /> {task.comments.length}</span>
          )}
        </div>
      </motion.div>

      <TaskDetailModal isOpen={detailOpen} onClose={() => setDetailOpen(false)} task={task} />
    </>
  );
};

export default KanbanCard;

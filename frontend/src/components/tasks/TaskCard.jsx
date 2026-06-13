import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MoreVertical,
  CheckCircle2,
  Circle,
  Star,
  Copy,
  Archive,
  Trash2,
  Pencil,
  Calendar,
  MessageSquare,
} from 'lucide-react';
import { PRIORITY_STYLES, STATUS_STYLES } from '../../utils/constants';
import { formatDueDate, isOverdue } from '../../utils/helpers';
import { useTasks } from '../../context/TaskContext';
import ConfirmDialog from '../common/ConfirmDialog';
import TaskFormModal from './TaskFormModal';
import TaskDetailModal from './TaskDetailModal';

const TaskCard = ({ task, index = 0 }) => {
  const { completeTask, duplicateTask, archiveTask, deleteTask, toggleFavorite } = useTasks();
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const overdue = isOverdue(task.dueDate, task.completed);
  const priorityStyle = PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.Medium;
  const statusStyle = STATUS_STYLES[task.status] || STATUS_STYLES.Todo;

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.3) }}
        whileHover={{ y: -3 }}
        onClick={() => setDetailOpen(true)}
        className="card card-hover group cursor-pointer p-4"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className={`badge ${priorityStyle.badge}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${priorityStyle.dot}`} />
              {task.priority}
            </span>
            <span className={`badge ${statusStyle.badge}`}>{task.status}</span>
          </div>

          <div className="relative" ref={menuRef}>
            <button
              onClick={(e) => { e.stopPropagation(); setMenuOpen((o) => !o); }}
              className="rounded-lg p-1 text-muted dark:text-muted-dark opacity-0 transition-opacity group-hover:opacity-100 hover:bg-brand-50 dark:hover:bg-white/10"
              aria-label="Task options"
            >
              <MoreVertical size={16} />
            </button>
            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -4 }}
                  transition={{ duration: 0.12 }}
                  onClick={(e) => e.stopPropagation()}
                  className="glass-strong absolute right-0 z-20 mt-1 w-44 rounded-xl shadow-glow overflow-hidden"
                >
                  <button onClick={() => { setEditOpen(true); setMenuOpen(false); }} className="flex w-full items-center gap-2 px-3.5 py-2.5 text-sm hover:bg-brand-50 dark:hover:bg-white/5">
                    <Pencil size={14} /> Edit
                  </button>
                  <button onClick={() => { duplicateTask(task._id); setMenuOpen(false); }} className="flex w-full items-center gap-2 px-3.5 py-2.5 text-sm hover:bg-brand-50 dark:hover:bg-white/5">
                    <Copy size={14} /> Duplicate
                  </button>
                  <button onClick={() => { toggleFavorite(task._id); setMenuOpen(false); }} className="flex w-full items-center gap-2 px-3.5 py-2.5 text-sm hover:bg-brand-50 dark:hover:bg-white/5">
                    <Star size={14} className={task.favorite ? 'fill-amber-400 text-amber-400' : ''} /> {task.favorite ? 'Unfavorite' : 'Favorite'}
                  </button>
                  <button onClick={() => { archiveTask(task._id); setMenuOpen(false); }} className="flex w-full items-center gap-2 px-3.5 py-2.5 text-sm hover:bg-brand-50 dark:hover:bg-white/5">
                    <Archive size={14} /> Archive
                  </button>
                  <button onClick={() => { setConfirmOpen(true); setMenuOpen(false); }} className="flex w-full items-center gap-2 px-3.5 py-2.5 text-sm text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10">
                    <Trash2 size={14} /> Delete
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <h4 className={`mt-3 text-sm font-semibold leading-snug ${task.completed ? 'text-muted dark:text-muted-dark line-through' : ''}`}>
          {task.title}
        </h4>
        {task.description && (
          <p className="mt-1 line-clamp-2 text-xs text-muted dark:text-muted-dark">{task.description}</p>
        )}

        {task.tags?.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {task.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="rounded-md bg-brand-50 dark:bg-white/5 px-2 py-0.5 text-[11px] font-medium text-brand-600 dark:text-brand-300">
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-3 flex items-center justify-between text-xs text-muted dark:text-muted-dark">
          <div className="flex items-center gap-3">
            {task.dueDate && (
              <span className={`flex items-center gap-1 ${overdue ? 'text-rose-500 font-medium' : ''}`}>
                <Calendar size={12} /> {formatDueDate(task.dueDate)}
              </span>
            )}
            {task.comments?.length > 0 && (
              <span className="flex items-center gap-1">
                <MessageSquare size={12} /> {task.comments.length}
              </span>
            )}
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); if (!task.completed) completeTask(task._id); }}
            className="flex items-center gap-1 transition-colors hover:text-brand-500"
            aria-label="Mark complete"
          >
            {task.completed ? (
              <CheckCircle2 size={16} className="text-emerald-500" />
            ) : (
              <Circle size={16} className="hover:scale-110 transition-transform" />
            )}
          </button>
        </div>
      </motion.div>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => deleteTask(task._id)}
        title="Delete this task?"
        message={`"${task.title}" will be permanently deleted. This cannot be undone.`}
        confirmLabel="Delete"
      />

      <TaskFormModal isOpen={editOpen} onClose={() => setEditOpen(false)} mode="edit" task={task} />

      <TaskDetailModal isOpen={detailOpen} onClose={() => setDetailOpen(false)} task={task} />
    </>
  );
};

export default TaskCard;

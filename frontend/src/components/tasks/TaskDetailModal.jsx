import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Calendar, Tag as TagIcon, Clock } from 'lucide-react';
import { toast } from 'react-toastify';
import Modal from '../common/Modal';
import ProgressBar from '../common/ProgressBar';
import Avatar from '../common/Avatar';
import { useTasks } from '../../context/TaskContext';
import { PRIORITY_STYLES, STATUS_STYLES } from '../../utils/constants';
import { formatDueDate, timeAgo, ACTIVITY_LABELS } from '../../utils/helpers';

const TaskDetailModal = ({ isOpen, onClose, task }) => {
  const { addComment, updateTask } = useTasks();
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [progress, setProgress] = useState(task?.progress || 0);

  if (!task) return null;

  const priorityStyle = PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.Medium;
  const statusStyle = STATUS_STYLES[task.status] || STATUS_STYLES.Todo;

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setSubmitting(true);
    try {
      await addComment(task._id, comment.trim());
      setComment('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add comment');
    } finally {
      setSubmitting(false);
    }
  };

  const handleProgressChange = async (e) => {
    const value = Number(e.target.value);
    setProgress(value);
  };

  const commitProgress = async () => {
    if (progress !== task.progress) {
      await updateTask(task._id, { progress });
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Task Details" maxWidth="max-w-2xl">
      <div className="space-y-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`badge ${priorityStyle.badge}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${priorityStyle.dot}`} /> {task.priority}
            </span>
            <span className={`badge ${statusStyle.badge}`}>{task.status}</span>
            <span className="badge bg-brand-50 dark:bg-white/5 text-brand-600 dark:text-brand-300">{task.category}</span>
          </div>
          <h2 className="mt-3 text-xl font-bold font-display">{task.title}</h2>
          {task.description && <p className="mt-2 text-sm text-muted dark:text-muted-dark">{task.description}</p>}
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-muted dark:text-muted-dark">
          {task.dueDate && (
            <span className="flex items-center gap-1.5"><Calendar size={14} /> Due {formatDueDate(task.dueDate)}</span>
          )}
          <span className="flex items-center gap-1.5"><Clock size={14} /> Created {timeAgo(task.createdAt)}</span>
        </div>

        {task.tags?.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <TagIcon size={14} className="text-muted dark:text-muted-dark" />
            {task.tags.map((tag) => (
              <span key={tag} className="rounded-md bg-brand-50 dark:bg-white/5 px-2 py-0.5 text-xs font-medium text-brand-600 dark:text-brand-300">#{tag}</span>
            ))}
          </div>
        )}

        <div>
          <div className="mb-1.5 flex items-center justify-between text-sm font-medium">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            step="5"
            value={progress}
            onChange={handleProgressChange}
            onMouseUp={commitProgress}
            onTouchEnd={commitProgress}
            className="w-full accent-brand-500"
          />
          <ProgressBar value={progress} className="mt-1" />
        </div>

        {/* Activity History */}
        {task.history?.length > 0 && (
          <div>
            <h4 className="mb-2 text-sm font-semibold">Activity History</h4>
            <div className="max-h-32 space-y-2 overflow-y-auto rounded-xl bg-brand-50/50 dark:bg-white/5 p-3">
              {task.history.slice().reverse().map((h, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <span className="text-slate-600 dark:text-slate-300">
                    {ACTIVITY_LABELS[h.action] || h.action}
                    {h.detail ? ` — ${h.detail}` : ''}
                  </span>
                  <span className="text-muted dark:text-muted-dark whitespace-nowrap ml-2">{timeAgo(h.createdAt)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Comments */}
        <div>
          <h4 className="mb-2 text-sm font-semibold">Comments ({task.comments?.length || 0})</h4>
          <div className="max-h-40 space-y-3 overflow-y-auto">
            {task.comments?.length === 0 && (
              <p className="text-sm text-muted dark:text-muted-dark">No comments yet. Start the discussion below.</p>
            )}
            {task.comments?.map((c) => (
              <div key={c._id} className="flex items-start gap-2.5">
                <Avatar name={c.name} size="sm" />
                <div className="flex-1 rounded-xl bg-brand-50/50 dark:bg-white/5 px-3 py-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{c.name}</span>
                    <span className="text-xs text-muted dark:text-muted-dark">{timeAgo(c.createdAt)}</span>
                  </div>
                  <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">{c.text}</p>
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={handleAddComment} className="mt-3 flex items-center gap-2">
            <input
              type="text"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Add a comment..."
              className="input-field flex-1"
            />
            <motion.button whileTap={{ scale: 0.92 }} type="submit" disabled={submitting} className="btn-primary px-3.5">
              <Send size={16} />
            </motion.button>
          </form>
        </div>
      </div>
    </Modal>
  );
};

export default TaskDetailModal;

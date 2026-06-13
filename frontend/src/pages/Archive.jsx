import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Archive as ArchiveIcon, RotateCcw, Trash2 } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { PRIORITY_STYLES } from '../utils/constants';
import { timeAgo } from '../utils/helpers';
import EmptyState from '../components/common/EmptyState';
import ConfirmDialog from '../components/common/ConfirmDialog';
import { SkeletonGrid } from '../components/common/Skeleton';

const Archive = () => {
  const { archivedTasks, fetchArchivedTasks, restoreTask, deleteTask } = useTasks();
  const [loading, setLoading] = useState(true);
  const [confirmId, setConfirmId] = useState(null);

  useEffect(() => {
    (async () => {
      setLoading(true);
      await fetchArchivedTasks();
      setLoading(false);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold font-display">Archive</h1>
        <p className="mt-1 text-sm text-muted dark:text-muted-dark">
          {archivedTasks.length} archived task{archivedTasks.length !== 1 ? 's' : ''}
        </p>
      </div>

      {loading ? (
        <SkeletonGrid count={4} />
      ) : archivedTasks.length === 0 ? (
        <EmptyState
          icon={ArchiveIcon}
          title="Archive is empty"
          description="Tasks you archive will show up here and can be restored anytime."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {archivedTasks.map((task, i) => {
              const priorityStyle = PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.Medium;
              return (
                <motion.div
                  key={task._id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25, delay: i * 0.03 }}
                  className="card p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className={`badge ${priorityStyle.badge}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${priorityStyle.dot}`} /> {task.priority}
                    </span>
                    <span className="text-xs text-muted dark:text-muted-dark">Archived {timeAgo(task.updatedAt)}</span>
                  </div>
                  <h4 className="mt-3 text-sm font-semibold leading-snug text-muted dark:text-muted-dark">{task.title}</h4>
                  {task.description && <p className="mt-1 line-clamp-2 text-xs text-muted dark:text-muted-dark">{task.description}</p>}

                  <div className="mt-4 flex gap-2">
                    <button onClick={() => restoreTask(task._id)} className="btn-secondary flex-1 text-xs">
                      <RotateCcw size={14} /> Restore
                    </button>
                    <button onClick={() => setConfirmId(task._id)} className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-rose-200 dark:border-rose-500/30 px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 transition-all hover:-translate-y-0.5 hover:bg-rose-50 dark:hover:bg-rose-500/10 active:scale-95">
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      <ConfirmDialog
        isOpen={!!confirmId}
        onClose={() => setConfirmId(null)}
        onConfirm={() => deleteTask(confirmId)}
        title="Permanently delete task?"
        message="This task will be removed forever. This action cannot be undone."
        confirmLabel="Delete Forever"
      />
    </div>
  );
};

export default Archive;

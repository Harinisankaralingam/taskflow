import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ListTodo } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import TaskFilters from '../components/tasks/TaskFilters';
import TaskCard from '../components/tasks/TaskCard';
import TaskFormModal from '../components/tasks/TaskFormModal';
import EmptyState from '../components/common/EmptyState';
import { SkeletonGrid } from '../components/common/Skeleton';

const Tasks = () => {
  const { tasks, loading } = useTasks();
  const [createOpen, setCreateOpen] = useState(false);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display">All Tasks</h1>
          <p className="mt-1 text-sm text-muted dark:text-muted-dark">{tasks.length} task{tasks.length !== 1 ? 's' : ''} found</p>
        </div>
        <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }} onClick={() => setCreateOpen(true)} className="btn-primary">
          <Plus size={16} /> New Task
        </motion.button>
      </div>

      <TaskFilters />

      {loading ? (
        <SkeletonGrid count={6} />
      ) : tasks.length === 0 ? (
        <EmptyState
          icon={ListTodo}
          title="No tasks found"
          description="Try adjusting your filters, or create a new task to get started."
          action={
            <button onClick={() => setCreateOpen(true)} className="btn-primary">
              <Plus size={16} /> Create Task
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {tasks.map((task, i) => (
              <TaskCard key={task._id} task={task} index={i} />
            ))}
          </AnimatePresence>
        </div>
      )}

      <TaskFormModal isOpen={createOpen} onClose={() => setCreateOpen(false)} mode="create" />
    </div>
  );
};

export default Tasks;

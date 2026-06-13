import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import KanbanBoard from '../components/kanban/KanbanBoard';
import TaskFormModal from '../components/tasks/TaskFormModal';
import { useTasks } from '../context/TaskContext';
import Spinner from '../components/common/Spinner';

const Board = () => {
  const { loading } = useTasks();
  const [createOpen, setCreateOpen] = useState(false);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display">Kanban Board</h1>
          <p className="mt-1 text-sm text-muted dark:text-muted-dark">Drag and drop tasks to update their status in real time.</p>
        </div>
        <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }} onClick={() => setCreateOpen(true)} className="btn-primary">
          <Plus size={16} /> New Task
        </motion.button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><Spinner size="lg" /></div>
      ) : (
        <KanbanBoard />
      )}

      <TaskFormModal isOpen={createOpen} onClose={() => setCreateOpen(false)} mode="create" />
    </div>
  );
};

export default Board;

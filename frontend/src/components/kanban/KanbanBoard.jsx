import React, { useState, useMemo } from 'react';
import { STATUSES } from '../../utils/constants';
import { useTasks } from '../../context/TaskContext';
import KanbanColumn from './KanbanColumn';

const KanbanBoard = () => {
  const { tasks, updateTaskStatus } = useTasks();
  const [draggingId, setDraggingId] = useState(null);
  const [overColumn, setOverColumn] = useState(null);

  const grouped = useMemo(() => {
    const map = {};
    STATUSES.forEach((status) => {
      map[status] = tasks.filter((t) => t.status === status);
    });
    return map;
  }, [tasks]);

  const handleDragStart = (e, task) => {
    setDraggingId(task._id);
    e.dataTransfer.setData('taskId', task._id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragEnd = () => {
    setDraggingId(null);
    setOverColumn(null);
  };

  const handleDrop = (e, status) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    const task = tasks.find((t) => t._id === taskId);
    if (task && task.status !== status) {
      updateTaskStatus(taskId, status);
    }
    setDraggingId(null);
    setOverColumn(null);
  };

  return (
    <div className="flex gap-4 overflow-x-auto pb-4 -mx-1 px-1 sm:overflow-x-visible sm:flex-nowrap lg:grid lg:grid-cols-4 lg:gap-5">
      {STATUSES.map((status) => (
        <KanbanColumn
          key={status}
          status={status}
          tasks={grouped[status]}
          draggingId={draggingId}
          isOver={overColumn === status}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDrop={handleDrop}
          onDragOverColumn={setOverColumn}
          onDragLeaveColumn={(status) => setOverColumn((curr) => (curr === status ? null : curr))}
        />
      ))}
    </div>
  );
};

export default KanbanBoard;

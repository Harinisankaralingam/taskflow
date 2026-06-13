import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameMonth,
  isToday,
  addMonths,
  subMonths,
} from 'date-fns';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { PRIORITY_STYLES } from '../utils/constants';
import TaskDetailModal from '../components/tasks/TaskDetailModal';
import EmptyState from '../components/common/EmptyState';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const Calendar = () => {
  const { tasks } = useTasks();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedTask, setSelectedTask] = useState(null);

  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(currentMonth));
    const end = endOfWeek(endOfMonth(currentMonth));
    return eachDayOfInterval({ start, end });
  }, [currentMonth]);

  const tasksByDay = useMemo(() => {
    const map = {};
    tasks.forEach((task) => {
      if (!task.dueDate) return;
      const key = format(new Date(task.dueDate), 'yyyy-MM-dd');
      if (!map[key]) map[key] = [];
      map[key].push(task);
    });
    return map;
  }, [tasks]);

  const hasAnyDueDates = Object.keys(tasksByDay).length > 0;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display">Calendar</h1>
          <p className="mt-1 text-sm text-muted dark:text-muted-dark">View your tasks by due date</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setCurrentMonth((m) => subMonths(m, 1))} className="btn-ghost border border-border dark:border-border-dark">
            <ChevronLeft size={16} />
          </button>
          <span className="min-w-[140px] text-center text-sm font-semibold font-display">{format(currentMonth, 'MMMM yyyy')}</span>
          <button onClick={() => setCurrentMonth((m) => addMonths(m, 1))} className="btn-ghost border border-border dark:border-border-dark">
            <ChevronRight size={16} />
          </button>
          <button onClick={() => setCurrentMonth(new Date())} className="btn-secondary text-xs px-3 py-1.5">Today</button>
        </div>
      </div>

      {!hasAnyDueDates && (
        <EmptyState
          icon={CalendarIcon}
          title="No scheduled tasks"
          description="Add due dates to your tasks to see them appear on the calendar."
        />
      )}

      <div className="card overflow-hidden p-2 sm:p-4">
        <div className="grid grid-cols-7 gap-1 sm:gap-2">
          {WEEKDAYS.map((day) => (
            <div key={day} className="px-1 py-2 text-center text-xs font-semibold text-muted dark:text-muted-dark">
              {day}
            </div>
          ))}
          {days.map((day) => {
            const key = format(day, 'yyyy-MM-dd');
            const dayTasks = tasksByDay[key] || [];
            const inMonth = isSameMonth(day, currentMonth);

            return (
              <motion.div
                key={key}
                whileHover={{ scale: 1.02 }}
                className={`min-h-[90px] sm:min-h-[110px] rounded-xl border p-1.5 sm:p-2 transition-colors ${
                  inMonth ? 'border-border dark:border-border-dark bg-white/40 dark:bg-white/[0.02]' : 'border-transparent opacity-40'
                } ${isToday(day) ? 'ring-2 ring-brand-400' : ''}`}
              >
                <span className={`text-xs font-medium ${isToday(day) ? 'text-brand-500 font-bold' : 'text-muted dark:text-muted-dark'}`}>
                  {format(day, 'd')}
                </span>
                <div className="mt-1 space-y-1">
                  {dayTasks.slice(0, 2).map((task) => {
                    const style = PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.Medium;
                    return (
                      <button
                        key={task._id}
                        onClick={() => setSelectedTask(task)}
                        className={`block w-full truncate rounded-md px-1.5 py-0.5 text-left text-[10px] font-medium transition-transform hover:scale-[1.03] ${style.badge}`}
                      >
                        {task.title}
                      </button>
                    );
                  })}
                  {dayTasks.length > 2 && (
                    <span className="block px-1.5 text-[10px] text-muted dark:text-muted-dark">+{dayTasks.length - 2} more</span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <TaskDetailModal isOpen={!!selectedTask} onClose={() => setSelectedTask(null)} task={selectedTask} />
    </div>
  );
};

export default Calendar;

import React from 'react';
import { motion } from 'framer-motion';
import { ListChecks, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';
import StatCard from '../components/dashboard/StatCard';
import ProductivityChart from '../components/dashboard/ProductivityChart';
import ProfileCard from '../components/dashboard/ProfileCard';
import RecentActivity from '../components/dashboard/RecentActivity';
import { SkeletonStatCard } from '../components/common/Skeleton';
import TaskCard from '../components/tasks/TaskCard';
import EmptyState from '../components/common/EmptyState';
import { ListTodo } from 'lucide-react';

const Dashboard = () => {
  const { stats, tasks, activityFeed } = useTasks();
  const { user } = useAuth();

  const upcoming = tasks
    .filter((t) => !t.completed)
    .sort((a, b) => new Date(a.dueDate || Infinity) - new Date(b.dueDate || Infinity))
    .slice(0, 3);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold font-display">
          Welcome back, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p className="mt-1 text-sm text-muted dark:text-muted-dark">
          Here's what's happening with your tasks today.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats ? (
          <>
            <StatCard label="Total Tasks" value={stats.total} icon={ListChecks} color="brand" />
            <StatCard label="Completed" value={stats.completed} icon={CheckCircle2} color="emerald" />
            <StatCard label="Pending" value={stats.pending} icon={Clock} color="cyan" />
            <StatCard label="Overdue" value={stats.overdue} icon={AlertTriangle} color="rose" />
          </>
        ) : (
          Array.from({ length: 4 }).map((_, i) => <SkeletonStatCard key={i} />)
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-5">
          {stats && <ProductivityChart byStatus={stats.byStatus} byPriority={stats.byPriority} />}

          <div>
            <h2 className="mb-3 text-sm font-semibold font-display">Upcoming Tasks</h2>
            {upcoming.length === 0 ? (
              <EmptyState
                icon={ListTodo}
                title="No upcoming tasks"
                description="You're all caught up! Create a new task to get started."
              />
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {upcoming.map((task, i) => (
                  <TaskCard key={task._id} task={task} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-5">
          <ProfileCard progressPercentage={stats?.progressPercentage || 0} />
          <RecentActivity activity={activityFeed} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { toast } from 'react-toastify';
import {
  getTasksRequest,
  createTaskRequest,
  updateTaskRequest,
  updateTaskStatusRequest,
  deleteTaskRequest,
  completeTaskRequest,
  archiveTaskRequest,
  restoreTaskRequest,
  duplicateTaskRequest,
  toggleFavoriteRequest,
  addCommentRequest,
  getStatsRequest,
} from '../services/taskService';
import { getSocket, disconnectSocket } from '../services/socket';
import { useAuth } from './AuthContext';

const TaskContext = createContext(null);

const initialFilters = {
  search: '',
  priority: '',
  category: '',
  status: '',
  sortBy: 'createdAt',
  order: 'desc',
  favorite: false,
};

export const TaskProvider = ({ children }) => {
  const { token, isAuthenticated } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [archivedTasks, setArchivedTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState(initialFilters);
  const [activityFeed, setActivityFeed] = useState([]);
  const socketRef = useRef(null);

  const fetchTasks = useCallback(async (customFilters = filters) => {
    setLoading(true);
    try {
      const params = { ...customFilters, archived: 'false' };
      if (!params.favorite) delete params.favorite;
      else params.favorite = 'true';
      Object.keys(params).forEach((key) => {
        if (params[key] === '' || params[key] === undefined) delete params[key];
      });
      const { data } = await getTasksRequest(params);
      setTasks(data.tasks);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchArchivedTasks = useCallback(async () => {
    try {
      const { data } = await getTasksRequest({ archived: 'true' });
      setArchivedTasks(data.tasks);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load archived tasks');
    }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const { data } = await getStatsRequest();
      setStats(data.stats);
      setActivityFeed(data.stats.recentActivity || []);
    } catch (err) {
      // silent fail for stats
    }
  }, []);

  // Initial load + whenever filters change
  useEffect(() => {
    if (isAuthenticated) {
      fetchTasks();
      fetchStats();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, filters]);

  // Real-time sync via Socket.io
  useEffect(() => {
    if (!isAuthenticated || !token) {
      disconnectSocket();
      return;
    }

    const socket = getSocket(token);
    socketRef.current = socket;

    const upsertTask = (task, notify) => {
      setTasks((prev) => {
        if (task.archived) {
          return prev.filter((t) => t._id !== task._id);
        }
        const exists = prev.some((t) => t._id === task._id);
        if (exists) {
          return prev.map((t) => (t._id === task._id ? task : t));
        }
        return [task, ...prev];
      });
      if (notify) toast.info(notify, { autoClose: 2500 });
      fetchStats();
    };

    socket.on('task:created', (task) => upsertTask(task, `New task created: "${task.title}"`));
    socket.on('task:updated', (task) => upsertTask(task));
    socket.on('task:deleted', ({ _id }) => {
      setTasks((prev) => prev.filter((t) => t._id !== _id));
      fetchStats();
    });

    return () => {
      socket.off('task:created');
      socket.off('task:updated');
      socket.off('task:deleted');
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, token]);

  const createTask = async (payload) => {
    const { data } = await createTaskRequest(payload);
    setTasks((prev) => [data.task, ...prev]);
    fetchStats();
    toast.success('Task created successfully');
    return data.task;
  };

  const updateTask = async (id, payload) => {
    const { data } = await updateTaskRequest(id, payload);
    setTasks((prev) => prev.map((t) => (t._id === id ? data.task : t)));
    fetchStats();
    toast.success('Task updated successfully');
    return data.task;
  };

  const updateTaskStatus = async (id, status) => {
    // Optimistic update for smooth drag & drop
    setTasks((prev) => prev.map((t) => (t._id === id ? { ...t, status, completed: status === 'Completed' } : t)));
    try {
      const { data } = await updateTaskStatusRequest(id, status);
      setTasks((prev) => prev.map((t) => (t._id === id ? data.task : t)));
      fetchStats();
    } catch (err) {
      toast.error('Failed to update task status');
      fetchTasks();
    }
  };

  const deleteTask = async (id) => {
    await deleteTaskRequest(id);
    setTasks((prev) => prev.filter((t) => t._id !== id));
    setArchivedTasks((prev) => prev.filter((t) => t._id !== id));
    fetchStats();
    toast.success('Task deleted');
  };

  const completeTask = async (id) => {
    const { data } = await completeTaskRequest(id);
    setTasks((prev) => prev.map((t) => (t._id === id ? data.task : t)));
    fetchStats();
    toast.success('Task marked as completed 🎉');
  };

  const archiveTask = async (id) => {
    const { data } = await archiveTaskRequest(id);
    setTasks((prev) => prev.filter((t) => t._id !== id));
    setArchivedTasks((prev) => [data.task, ...prev]);
    fetchStats();
    toast.success('Task archived');
  };

  const restoreTask = async (id) => {
    const { data } = await restoreTaskRequest(id);
    setArchivedTasks((prev) => prev.filter((t) => t._id !== id));
    setTasks((prev) => [data.task, ...prev]);
    fetchStats();
    toast.success('Task restored');
  };

  const duplicateTask = async (id) => {
    const { data } = await duplicateTaskRequest(id);
    setTasks((prev) => [data.task, ...prev]);
    fetchStats();
    toast.success('Task duplicated');
  };

  const toggleFavorite = async (id) => {
    const { data } = await toggleFavoriteRequest(id);
    setTasks((prev) => prev.map((t) => (t._id === id ? data.task : t)));
  };

  const addComment = async (id, text) => {
    const { data } = await addCommentRequest(id, text);
    setTasks((prev) => prev.map((t) => (t._id === id ? data.task : t)));
    return data.task;
  };

  const updateFilters = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const resetFilters = () => setFilters(initialFilters);

  const value = {
    tasks,
    archivedTasks,
    stats,
    loading,
    filters,
    activityFeed,
    fetchTasks,
    fetchArchivedTasks,
    fetchStats,
    createTask,
    updateTask,
    updateTaskStatus,
    deleteTask,
    completeTask,
    archiveTask,
    restoreTask,
    duplicateTask,
    toggleFavorite,
    addComment,
    updateFilters,
    resetFilters,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error('useTasks must be used within TaskProvider');
  return context;
};

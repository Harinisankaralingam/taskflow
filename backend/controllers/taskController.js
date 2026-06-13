const Task = require('../models/Task');

/**
 * Emits a real-time event to the requesting user's private socket room,
 * if Socket.io has been initialized on the app.
 */
const emitToUser = (req, event, payload) => {
  const io = req.app.get('io');
  if (io) {
    io.to(`user:${req.user._id}`).emit(event, payload);
  }
};

/**
 * @desc    Create a new task
 * @route   POST /api/tasks
 * @access  Private
 */
const createTask = async (req, res, next) => {
  try {
    const { title, description, priority, status, category, tags, dueDate } = req.body;

    const task = await Task.create({
      user: req.user._id,
      title,
      description,
      priority,
      status,
      category,
      tags,
      dueDate,
      history: [{ action: 'created', detail: 'Task created' }],
    });

    emitToUser(req, 'task:created', task);

    res.status(201).json({ success: true, message: 'Task created successfully', task });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all tasks for the logged-in user, with search/filter/sort
 * @route   GET /api/tasks
 * @access  Private
 * Query params:
 *   search    - text search across title/description/tags
 *   priority  - Low | Medium | High | Urgent
 *   category  - exact category match
 *   status    - Todo | In Progress | Review | Completed
 *   archived  - 'true' | 'false' (default 'false')
 *   favorite  - 'true' to only return favorited tasks
 *   sortBy    - dueDate | createdAt | priority (default '-createdAt')
 *   order     - asc | desc (default desc)
 */
const getTasks = async (req, res, next) => {
  try {
    const {
      search,
      priority,
      category,
      status,
      archived,
      favorite,
      sortBy,
      order,
    } = req.query;

    const query = { user: req.user._id };

    query.archived = archived === 'true';

    if (priority) query.priority = priority;
    if (category) query.category = category;
    if (status) query.status = status;
    if (favorite === 'true') query.favorite = true;

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
      ];
    }

    let sortField = 'createdAt';
    if (sortBy === 'dueDate') sortField = 'dueDate';
    if (sortBy === 'priority') sortField = 'priorityWeight';
    if (sortBy === 'createdAt') sortField = 'createdAt';

    const sortDirection = order === 'asc' ? 1 : -1;

    let tasks;
    if (sortBy === 'priority') {
      const priorityOrder = { Urgent: 4, High: 3, Medium: 2, Low: 1 };
      tasks = await Task.find(query).lean();
      tasks.sort((a, b) => {
        const diff = (priorityOrder[a.priority] || 0) - (priorityOrder[b.priority] || 0);
        return sortDirection === 1 ? diff : -diff;
      });
    } else {
      tasks = await Task.find(query).sort({ [sortField]: sortDirection });
    }

    res.status(200).json({ success: true, count: tasks.length, tasks });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get a single task by id
 * @route   GET /api/tasks/:id
 * @access  Private
 */
const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    res.status(200).json({ success: true, task });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a task (title, description, priority, status, category, tags, dueDate, progress)
 * @route   PUT /api/tasks/:id
 * @access  Private
 */
const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    const fields = ['title', 'description', 'priority', 'status', 'category', 'tags', 'dueDate', 'progress'];
    const changes = [];

    fields.forEach((field) => {
      if (req.body[field] !== undefined && JSON.stringify(req.body[field]) !== JSON.stringify(task[field])) {
        changes.push(field);
        task[field] = req.body[field];
      }
    });

    if (task.status === 'Completed') {
      task.completed = true;
      if (task.progress < 100) task.progress = 100;
    } else if (changes.includes('status')) {
      task.completed = false;
    }

    if (changes.length > 0) {
      task.history.push({ action: 'updated', detail: `Updated: ${changes.join(', ')}` });
    }

    await task.save();

    emitToUser(req, 'task:updated', task);

    res.status(200).json({ success: true, message: 'Task updated successfully', task });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update only the status of a task (used for Kanban drag & drop)
 * @route   PATCH /api/tasks/:id/status
 * @access  Private
 */
const updateTaskStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = ['Todo', 'In Progress', 'Review', 'Completed'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value' });
    }

    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    const previousStatus = task.status;
    task.status = status;
    task.completed = status === 'Completed';
    if (status === 'Completed') task.progress = 100;
    task.history.push({ action: 'status_changed', detail: `${previousStatus} → ${status}` });

    await task.save();

    emitToUser(req, 'task:updated', task);

    res.status(200).json({ success: true, message: 'Task status updated', task });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a task permanently
 * @route   DELETE /api/tasks/:id
 * @access  Private
 */
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    emitToUser(req, 'task:deleted', { _id: task._id });

    res.status(200).json({ success: true, message: 'Task deleted successfully', taskId: task._id });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Mark a task as complete
 * @route   PATCH /api/tasks/:id/complete
 * @access  Private
 */
const completeTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    task.completed = true;
    task.status = 'Completed';
    task.progress = 100;
    task.history.push({ action: 'completed', detail: 'Task marked as completed' });
    await task.save();

    emitToUser(req, 'task:updated', task);

    res.status(200).json({ success: true, message: 'Task marked as completed', task });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Archive a task
 * @route   PATCH /api/tasks/:id/archive
 * @access  Private
 */
const archiveTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    task.archived = true;
    task.history.push({ action: 'archived', detail: 'Task archived' });
    await task.save();

    emitToUser(req, 'task:updated', task);

    res.status(200).json({ success: true, message: 'Task archived successfully', task });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Restore an archived task
 * @route   PATCH /api/tasks/:id/restore
 * @access  Private
 */
const restoreTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    task.archived = false;
    task.history.push({ action: 'restored', detail: 'Task restored from archive' });
    await task.save();

    emitToUser(req, 'task:updated', task);

    res.status(200).json({ success: true, message: 'Task restored successfully', task });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Duplicate a task
 * @route   POST /api/tasks/:id/duplicate
 * @access  Private
 */
const duplicateTask = async (req, res, next) => {
  try {
    const original = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!original) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    const duplicate = await Task.create({
      user: req.user._id,
      title: `${original.title} (Copy)`,
      description: original.description,
      priority: original.priority,
      status: 'Todo',
      category: original.category,
      tags: original.tags,
      dueDate: original.dueDate,
      history: [{ action: 'created', detail: `Duplicated from "${original.title}"` }],
    });

    emitToUser(req, 'task:created', duplicate);

    res.status(201).json({ success: true, message: 'Task duplicated successfully', task: duplicate });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Toggle a task's favorite flag
 * @route   PATCH /api/tasks/:id/favorite
 * @access  Private
 */
const toggleFavorite = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    task.favorite = !task.favorite;
    await task.save();

    emitToUser(req, 'task:updated', task);

    res.status(200).json({ success: true, message: 'Favorite status updated', task });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Add a comment to a task
 * @route   POST /api/tasks/:id/comments
 * @access  Private
 */
const addComment = async (req, res, next) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ success: false, message: 'Comment text is required' });
    }

    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    task.comments.push({ user: req.user._id, name: req.user.name, text: text.trim() });
    task.history.push({ action: 'comment_added', detail: 'New comment added' });
    await task.save();

    emitToUser(req, 'task:updated', task);

    res.status(201).json({ success: true, message: 'Comment added successfully', task });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get dashboard statistics for the logged-in user
 * @route   GET /api/tasks/stats
 * @access  Private
 */
const getStats = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const now = new Date();

    const [total, completed, pending, overdue, byPriority, byStatus] = await Promise.all([
      Task.countDocuments({ user: userId, archived: false }),
      Task.countDocuments({ user: userId, archived: false, status: 'Completed' }),
      Task.countDocuments({ user: userId, archived: false, status: { $ne: 'Completed' } }),
      Task.countDocuments({
        user: userId,
        archived: false,
        status: { $ne: 'Completed' },
        dueDate: { $lt: now, $ne: null },
      }),
      Task.aggregate([
        { $match: { user: userId, archived: false } },
        { $group: { _id: '$priority', count: { $sum: 1 } } },
      ]),
      Task.aggregate([
        { $match: { user: userId, archived: false } },
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
    ]);

    const progressPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    const recentActivity = await Task.aggregate([
      { $match: { user: userId } },
      { $unwind: '$history' },
      { $sort: { 'history.createdAt': -1 } },
      { $limit: 10 },
      {
        $project: {
          _id: 0,
          taskId: '$_id',
          title: '$title',
          action: '$history.action',
          detail: '$history.detail',
          createdAt: '$history.createdAt',
        },
      },
    ]);

    res.status(200).json({
      success: true,
      stats: {
        total,
        completed,
        pending,
        overdue,
        progressPercentage,
        byPriority,
        byStatus,
        recentActivity,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  updateTaskStatus,
  deleteTask,
  completeTask,
  archiveTask,
  restoreTask,
  duplicateTask,
  toggleFavorite,
  addComment,
  getStats,
};

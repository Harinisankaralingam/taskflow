const express = require('express');
const router = express.Router();
const {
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
} = require('../controllers/taskController');
const { protect } = require('../middleware/auth');
const { validateRequest, taskRules } = require('../middleware/validate');

router.use(protect);

router.get('/stats', getStats);

router.route('/')
  .get(getTasks)
  .post(taskRules, validateRequest, createTask);

router.route('/:id')
  .get(getTaskById)
  .put(taskRules, validateRequest, updateTask)
  .delete(deleteTask);

router.patch('/:id/status', updateTaskStatus);
router.patch('/:id/complete', completeTask);
router.patch('/:id/archive', archiveTask);
router.patch('/:id/restore', restoreTask);
router.patch('/:id/favorite', toggleFavorite);
router.post('/:id/duplicate', duplicateTask);
router.post('/:id/comments', addComment);

module.exports = router;

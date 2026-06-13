import api from './api';

export const getTasksRequest = (params = {}) => api.get('/tasks', { params });

export const getTaskByIdRequest = (id) => api.get(`/tasks/${id}`);

export const createTaskRequest = (data) => api.post('/tasks', data);

export const updateTaskRequest = (id, data) => api.put(`/tasks/${id}`, data);

export const updateTaskStatusRequest = (id, status) => api.patch(`/tasks/${id}/status`, { status });

export const deleteTaskRequest = (id) => api.delete(`/tasks/${id}`);

export const completeTaskRequest = (id) => api.patch(`/tasks/${id}/complete`);

export const archiveTaskRequest = (id) => api.patch(`/tasks/${id}/archive`);

export const restoreTaskRequest = (id) => api.patch(`/tasks/${id}/restore`);

export const duplicateTaskRequest = (id) => api.post(`/tasks/${id}/duplicate`);

export const toggleFavoriteRequest = (id) => api.patch(`/tasks/${id}/favorite`);

export const addCommentRequest = (id, text) => api.post(`/tasks/${id}/comments`, { text });

export const getStatsRequest = () => api.get('/tasks/stats');

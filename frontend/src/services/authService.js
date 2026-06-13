import api from './api';

export const registerRequest = (data) => api.post('/auth/register', data);

export const loginRequest = (data) => api.post('/auth/login', data);

export const logoutRequest = () => api.post('/auth/logout');

export const getProfileRequest = () => api.get('/auth/profile');

export const updateProfileRequest = (data) => api.put('/auth/profile', data);

export const changePasswordRequest = (data) => api.put('/auth/change-password', data);

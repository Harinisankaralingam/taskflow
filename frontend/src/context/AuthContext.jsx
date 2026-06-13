import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import {
  loginRequest,
  registerRequest,
  logoutRequest,
  getProfileRequest,
  updateProfileRequest,
  changePasswordRequest,
} from '../services/authService';
import { disconnectSocket } from '../services/socket';
import { useTheme } from './ThemeContext';

const AuthContext = createContext(null);

const getStoredToken = () =>
  localStorage.getItem('taskflow_token') || sessionStorage.getItem('taskflow_token');

const getStoredUser = () => {
  const raw = localStorage.getItem('taskflow_user') || sessionStorage.getItem('taskflow_user');
  return raw ? JSON.parse(raw) : null;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser());
  const [token, setToken] = useState(getStoredToken());
  const [loading, setLoading] = useState(true);
  const { setTheme } = useTheme();

  const persistSession = (newToken, newUser, rememberMe) => {
    const storage = rememberMe ? localStorage : sessionStorage;
    storage.setItem('taskflow_token', newToken);
    storage.setItem('taskflow_user', JSON.stringify(newUser));
  };

  const clearSession = () => {
    localStorage.removeItem('taskflow_token');
    localStorage.removeItem('taskflow_user');
    sessionStorage.removeItem('taskflow_token');
    sessionStorage.removeItem('taskflow_user');
  };

  // On first load, verify the stored token is still valid
  useEffect(() => {
    const verify = async () => {
      const storedToken = getStoredToken();
      if (!storedToken) {
        setLoading(false);
        return;
      }
      try {
        const { data } = await getProfileRequest();
        setUser(data.user);
        setToken(storedToken);
        if (data.user.theme) setTheme(data.user.theme);
      } catch (err) {
        clearSession();
        setUser(null);
        setToken(null);
      } finally {
        setLoading(false);
      }
    };
    verify();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = useCallback(async ({ email, password, rememberMe }) => {
    const { data } = await loginRequest({ email, password, rememberMe });
    persistSession(data.token, data.user, rememberMe);
    setToken(data.token);
    setUser(data.user);
    if (data.user.theme) setTheme(data.user.theme);
    toast.success(`Welcome back, ${data.user.name.split(' ')[0]}!`);
    return data.user;
  }, [setTheme]);

  const register = useCallback(async ({ name, email, password }) => {
    const { data } = await registerRequest({ name, email, password });
    persistSession(data.token, data.user, true);
    setToken(data.token);
    setUser(data.user);
    toast.success('Account created! Welcome to TaskFlow Pro 🎉');
    return data.user;
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutRequest();
    } catch (err) {
      // ignore network errors on logout
    }
    clearSession();
    disconnectSocket();
    setUser(null);
    setToken(null);
    toast.info('You have been logged out');
  }, []);

  const updateUser = useCallback(async (payload) => {
    const { data } = await updateProfileRequest(payload);
    setUser(data.user);
    const storage = localStorage.getItem('taskflow_token') ? localStorage : sessionStorage;
    storage.setItem('taskflow_user', JSON.stringify(data.user));
    if (data.user.theme) setTheme(data.user.theme);
    toast.success('Profile updated successfully');
    return data.user;
  }, [setTheme]);

  const changePassword = useCallback(async (payload) => {
    await changePasswordRequest(payload);
    toast.success('Password changed successfully');
  }, []);

  const value = {
    user,
    token,
    loading,
    isAuthenticated: !!token,
    login,
    register,
    logout,
    updateUser,
    changePassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

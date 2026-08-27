import React, { createContext, useState, useEffect, useCallback } from 'react';
import { authApi } from '../api/authApi';
import { storageService } from '../services/storageService';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchCurrentUser = useCallback(async () => {
    const token = storageService.getToken();
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const res = await authApi.getCurrentUser();
      setUser(res.data.user || res.data);
    } catch {
      storageService.removeToken();
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCurrentUser();
  }, [fetchCurrentUser]);

  const login = async (credentials) => {
    const res = await authApi.login(credentials);
    const { token, user: userData } = res.data;
    if (token) storageService.setToken(token);
    setUser(userData);
    return res.data;
  };

  const register = async (userData) => {
    const res = await authApi.register(userData);
    const { token, user: registeredUser } = res.data;
    if (token) storageService.setToken(token);
    setUser(registeredUser);
    return res.data;
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } finally {
      storageService.removeToken();
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
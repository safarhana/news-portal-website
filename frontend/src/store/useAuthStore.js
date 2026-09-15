import { create } from 'zustand';
import API from '../api/axios';
import toast from 'react-hot-toast';

const storedUser = localStorage.getItem('user')
  ? JSON.parse(localStorage.getItem('user'))
  : null;
const storedToken = localStorage.getItem('token') || null;

export const useAuthStore = create((set, get) => ({
  user: storedUser,
  token: storedToken,
  isAuthenticated: !!storedToken,
  isLoading: false,

  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const response = await API.post('/auth/login', { email, password });
      const data = response.data;

      localStorage.setItem('user', JSON.stringify(data));
      localStorage.setItem('token', data.token);

      set({
        user: data,
        token: data.token,
        isAuthenticated: true,
        isLoading: false,
      });

      toast.success(`Welcome back, ${data.name}!`);
      return { success: true };
    } catch (error) {
      set({ isLoading: false });
      const msg = error.response?.data?.message || 'Login failed. Check credentials.';
      toast.error(msg);
      return { success: false, error: msg };
    }
  },

  register: async (userData) => {
    set({ isLoading: true });
    try {
      const response = await API.post('/auth/register', userData);
      const data = response.data;

      localStorage.setItem('user', JSON.stringify(data));
      localStorage.setItem('token', data.token);

      set({
        user: data,
        token: data.token,
        isAuthenticated: true,
        isLoading: false,
      });

      toast.success('Registration successful! Welcome to The Chronicle.');
      return { success: true };
    } catch (error) {
      set({ isLoading: false });
      const msg = error.response?.data?.message || 'Registration failed. Please try again.';
      toast.error(msg);
      return { success: false, error: msg };
    }
  },

  updateProfile: async (profileData) => {
    set({ isLoading: true });
    try {
      const response = await API.put('/auth/profile', profileData);
      const updatedUser = response.data;

      localStorage.setItem('user', JSON.stringify(updatedUser));
      if (updatedUser.token) {
        localStorage.setItem('token', updatedUser.token);
      }

      set({
        user: updatedUser,
        token: updatedUser.token || get().token,
        isLoading: false,
      });

      toast.success('Profile updated successfully!');
      return { success: true, user: updatedUser };
    } catch (error) {
      set({ isLoading: false });
      const msg = error.response?.data?.message || 'Failed to update profile';
      toast.error(msg);
      return { success: false, error: msg };
    }
  },

  logout: () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    set({
      user: null,
      token: null,
      isAuthenticated: false,
    });
    toast.success('Logged out successfully');
  },
}));

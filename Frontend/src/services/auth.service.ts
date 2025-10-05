import api from './api';
import { User } from '../types';

export const AuthService = {
  login: (email: string, password: string) => 
    api.post<{ token: string; user: User }>('/auth/login', { email, password }),
  
  register: (userData: Omit<User, 'isVerified'>) =>
    api.post<{ token: string; user: User }>('/auth/register', userData),
  
  verifyEmail: (token: string) =>
    api.post('/auth/verify-email', { token }),
  
  forgotPassword: (email: string) =>
    api.post('/auth/forgot-password', { email }),
  
  resetPassword: (token: string, newPassword: string) =>
    api.post('/auth/reset-password', { token, newPassword }),
  
  getCurrentUser: () =>
    api.get<User>('/auth/me')
};
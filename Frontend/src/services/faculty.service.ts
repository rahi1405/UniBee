import api from './api';
import { Faculty, Research } from '../types';

export const FacultyService = {
  getAllFaculty: () => 
    api.get<Faculty[]>('/faculty'),
  
  getFacultyById: (id: string) =>
    api.get<Faculty>(`/faculty/${id}`),
  
  getFacultyResearch: (id: string) =>
    api.get<Research[]>(`/faculty/${id}/research`),
  
  createFaculty: (faculty: Omit<Faculty, 'id'>) =>
    api.post<Faculty>('/faculty', faculty),
  
  updateFaculty: (id: string, faculty: Partial<Faculty>) =>
    api.put<Faculty>(`/faculty/${id}`, faculty),
  
  deleteFaculty: (id: string) =>
    api.delete(`/faculty/${id}`)
};
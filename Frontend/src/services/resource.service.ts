import api from './api';
import { Resource } from '../types';

export const ResourceService = {
  getAllResources: () => 
    api.get<Resource[]>('/resources'),
  
  getResourceById: (id: string) =>
    api.get<Resource>(`/resources/${id}`),
  
  createResource: (resource: Omit<Resource, 'id'>) =>
    api.post<Resource>('/resources', resource),
  
  updateResource: (id: string, resource: Partial<Resource>) =>
    api.put<Resource>(`/resources/${id}`, resource),
  
  deleteResource: (id: string) =>
    api.delete(`/resources/${id}`),
  
  likeResource: (id: string) =>
    api.post(`/resources/${id}/like`),
  
  downloadResource: (id: string) =>
    api.get(`/resources/${id}/download`, { responseType: 'blob' })
};
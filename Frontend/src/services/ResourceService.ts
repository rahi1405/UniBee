import axios from 'axios';
import { BASE_URL } from '../config';

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'BOOK' | 'LECTURE_NOTE' | 'ASSIGNMENT' | 'SOLUTION' | 'LAB_MATERIAL';
  courseCode: string;
  courseName: string;
  uploadedBy: string;
  uploadDate: string;
  fileUrl: string;
  fileSize: number;
  downloadCount: number;
}

class ResourceService {
  private readonly baseUrl = `${BASE_URL}/api/resources`;

  async getAllResources(): Promise<Resource[]> {
    try {
      const response = await axios.get(this.baseUrl);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch resources');
    }
  }

  async getResourcesByCourse(courseCode: string): Promise<Resource[]> {
    try {
      const response = await axios.get(`${this.baseUrl}/course/${courseCode}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch resources for course ${courseCode}`);
    }
  }

  async uploadResource(resource: Omit<Resource, 'id' | 'uploadDate' | 'downloadCount'>, file: File): Promise<Resource> {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('resource', JSON.stringify(resource));

      const response = await axios.post(this.baseUrl, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to upload resource');
    }
  }

  async deleteResource(id: string): Promise<void> {
    try {
      await axios.delete(`${this.baseUrl}/${id}`);
    } catch (error) {
      throw new Error('Failed to delete resource');
    }
  }

  async downloadResource(id: string): Promise<Blob> {
    try {
      const response = await axios.get(`${this.baseUrl}/${id}/download`, {
        responseType: 'blob',
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to download resource');
    }
  }
}

export const resourceService = new ResourceService();
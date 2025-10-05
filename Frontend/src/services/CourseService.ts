import axios from 'axios';
import { BASE_URL } from '../config';

export interface Course {
  id: string;
  code: string;
  name: string;
  description: string;
  credits: number;
  department: string;
  level: number;
  term: number;
  prerequisites: string[];
  instructor: {
    id: string;
    name: string;
    email: string;
  };
  enrollmentCount: number;
  maxEnrollment: number;
  syllabus: string;
  schedule: {
    dayOfWeek: string;
    startTime: string;
    endTime: string;
    room: string;
  }[];
  isActive: boolean;
}

export interface CreateCourseDTO {
  code: string;
  name: string;
  description: string;
  credits: number;
  department: string;
  level: number;
  term: number;
  prerequisites: string[];
  instructorId: string;
  maxEnrollment: number;
  syllabus: string;
  schedule: {
    dayOfWeek: string;
    startTime: string;
    endTime: string;
    room: string;
  }[];
}

class CourseService {
  private readonly baseUrl = `${BASE_URL}/api/courses`;

  async getAllCourses(): Promise<Course[]> {
    try {
      const response = await axios.get(this.baseUrl);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch courses');
    }
  }

  async getCourseById(id: string): Promise<Course> {
    try {
      const response = await axios.get(`${this.baseUrl}/${id}`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch course details');
    }
  }

  async getCoursesByDepartment(department: string): Promise<Course[]> {
    try {
      const response = await axios.get(`${this.baseUrl}/department/${department}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch courses for department ${department}`);
    }
  }

  async getCoursesByLevel(level: number): Promise<Course[]> {
    try {
      const response = await axios.get(`${this.baseUrl}/level/${level}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch courses for level ${level}`);
    }
  }

  async createCourse(courseData: CreateCourseDTO): Promise<Course> {
    try {
      const response = await axios.post(this.baseUrl, courseData);
      return response.data;
    } catch (error) {
      throw new Error('Failed to create course');
    }
  }

  async updateCourse(id: string, courseData: Partial<CreateCourseDTO>): Promise<Course> {
    try {
      const response = await axios.patch(`${this.baseUrl}/${id}`, courseData);
      return response.data;
    } catch (error) {
      throw new Error('Failed to update course');
    }
  }

  async deleteCourse(id: string): Promise<void> {
    try {
      await axios.delete(`${this.baseUrl}/${id}`);
    } catch (error) {
      throw new Error('Failed to delete course');
    }
  }

  async enrollStudent(courseId: string, studentId: string): Promise<void> {
    try {
      await axios.post(`${this.baseUrl}/${courseId}/enroll`, { studentId });
    } catch (error) {
      throw new Error('Failed to enroll in course');
    }
  }

  async unenrollStudent(courseId: string, studentId: string): Promise<void> {
    try {
      await axios.post(`${this.baseUrl}/${courseId}/unenroll`, { studentId });
    } catch (error) {
      throw new Error('Failed to unenroll from course');
    }
  }

  async getEnrolledStudents(courseId: string): Promise<{ id: string; name: string; email: string }[]> {
    try {
      const response = await axios.get(`${this.baseUrl}/${courseId}/students`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch enrolled students');
    }
  }
}

export const courseService = new CourseService();
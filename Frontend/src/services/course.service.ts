import api from './api';
import { Course } from '../types';

export const CourseService = {
  getAllCourses: () => 
    api.get<Course[]>('/courses'),
  
  getCourseByCode: (code: string) =>
    api.get<Course>(`/courses/${code}`),
  
  createCourse: (course: Course) =>
    api.post<Course>('/courses', course),
  
  updateCourse: (code: string, course: Partial<Course>) =>
    api.put<Course>(`/courses/${code}`, course),
  
  deleteCourse: (code: string) =>
    api.delete(`/courses/${code}`)
};
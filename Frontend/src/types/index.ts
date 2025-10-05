export interface User {
  email: string;
  type: 'student' | 'cr' | 'teacher';
  batch?: string;
  department: string;
  departmentName: string;
  roll?: string;
  name: string;
  isVerified: boolean;
}

export interface Faculty {
  id: string;
  name: string;
  email: string;
  department: string;
  designation: string;
  specialization: string[];
  office: string;
  phone: string;
  image: string;
  officeHours: string;
  researchInterests: string[];
}

export interface Research {
  id: string;
  title: string;
  authors: string[];
  journal: string;
  year: number;
  doi?: string;
  status: 'Published' | 'Accepted' | 'Under Review' | 'In Progress';
  abstract: string;
  keywords: string[];
  facultyId: string;
}

export interface Resource {
  id: string;
  name: string;
  type: 'folder' | 'file';
  level: number;
  term: number;
  subject?: string;
  uploadedBy: string;
  uploadDate: string;
  downloads: number;
  likes: number;
  children?: Resource[];
}

export interface Department {
  id: string;
  name: string;
  short: string;
}

export interface Course {
  code: string;
  name: string;
  level: number;
  term: number;
  department: string;
}
import React, { useState } from 'react';
import { GraduationCap, Users, BookOpen, Bell, Upload, User as UserTie, Home, Layers, Folder, LogOut, Eye, EyeOff, Mail, Lock, User, Search, Download, Heart, Calendar, MapPin, Phone, Award, TrendingUp, Plus, CreditCard as Edit, ExternalLink, FolderOpen, File } from 'lucide-react';
import { ToastProvider, useToast } from './contexts/ToastContext';
import { ErrorBoundary } from './components/ErrorBoundary';

// Types
interface User {
  email: string;
  type: 'student' | 'cr' | 'teacher';
  batch?: string;
  department: string;
  departmentName: string;
  roll?: string;
  name: string;
  isVerified: boolean;
}

interface Faculty {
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

interface Research {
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

interface Resource {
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

// Department mapping
const departments = {
  '01': { name: 'Civil Engineering', short: 'CE' },
  '02': { name: 'Electrical & Electronic Engineering', short: 'EEE' },
  '03': { name: 'Mechanical Engineering', short: 'ME' },
  '04': { name: 'Computer Science & Engineering', short: 'CSE' },
  '05': { name: 'Urban & Regional Planning', short: 'URP' },
  '06': { name: 'Architecture', short: 'ARCH' }
};

import { FacultyList } from './components/FacultyList';

// Sample research data
const researchData: Research[] = [
  {
    id: '1',
    title: 'Deep Learning Approaches for Bengali Text Classification',
    authors: ['Dr. Mohammad Rahman', 'Md. Karim Ahmed', 'Fatima Sultana'],
    journal: 'IEEE Transactions on Neural Networks',
    year: 2024,
    doi: '10.1109/TNNLS.2024.1234567',
    status: 'Published',
    abstract: 'This paper presents novel deep learning approaches for classifying Bengali text documents using transformer-based models.',
    keywords: ['Deep Learning', 'Bengali NLP', 'Text Classification', 'Transformers'],
    facultyId: '1'
  },
  {
    id: '2',
    title: 'Scalable Database Design for E-commerce Applications',
    authors: ['Prof. Fatima Khatun', 'Rashid Ali'],
    journal: 'Journal of Database Management',
    year: 2023,
    doi: '10.4018/JDM.2023.098765',
    status: 'Published',
    abstract: 'A comprehensive study on designing scalable database architectures for modern e-commerce platforms.',
    keywords: ['Database Design', 'Scalability', 'E-commerce', 'Performance'],
    facultyId: '2'
  },
  {
    id: '3',
    title: 'IoT Security Framework for Smart Cities',
    authors: ['Dr. Ahmed Hassan', 'Nusrat Jahan', 'Sabbir Rahman'],
    journal: 'Computer Networks',
    year: 2024,
    status: 'Under Review',
    abstract: 'Proposing a comprehensive security framework for IoT devices in smart city environments.',
    keywords: ['IoT Security', 'Smart Cities', 'Cybersecurity', 'Network Protection'],
    facultyId: '3'
  }
];

// Sample resources data
const resourcesData: Resource[] = [
  {
    id: '1',
    name: 'Data Structures and Algorithms',
    type: 'folder',
    level: 1,
    term: 1,
    subject: 'CSE 1101',
    uploadedBy: 'Ahmed Rahman',
    uploadDate: '2024-01-15',
    downloads: 245,
    likes: 32,
    children: [
      {
        id: '1-1',
        name: 'Lecture Notes - Arrays and Linked Lists.pdf',
        type: 'file',
        level: 1,
        term: 1,
        uploadedBy: 'Ahmed Rahman',
        uploadDate: '2024-01-15',
        downloads: 89,
        likes: 12
      },
      {
        id: '1-2',
        name: 'Assignment 1 - Sorting Algorithms.pdf',
        type: 'file',
        level: 1,
        term: 1,
        uploadedBy: 'Fatima Sultana',
        uploadDate: '2024-01-20',
        downloads: 67,
        likes: 8
      }
    ]
  },
  {
    id: '2',
    name: 'Object Oriented Programming',
    type: 'folder',
    level: 1,
    term: 2,
    subject: 'CSE 1201',
    uploadedBy: 'Karim Ahmed',
    uploadDate: '2024-02-10',
    downloads: 198,
    likes: 28,
    children: [
      {
        id: '2-1',
        name: 'Java Basics - Classes and Objects.pdf',
        type: 'file',
        level: 1,
        term: 2,
        uploadedBy: 'Karim Ahmed',
        uploadDate: '2024-02-10',
        downloads: 76,
        likes: 15
      }
    ]
  },
  {
    id: '3',
    name: 'Database Management Systems',
    type: 'folder',
    level: 2,
    term: 1,
    subject: 'CSE 2101',
    uploadedBy: 'Rashida Khatun',
    uploadDate: '2024-01-25',
    downloads: 156,
    likes: 22,
    children: [
      {
        id: '3-1',
        name: 'SQL Queries and Joins.pdf',
        type: 'file',
        level: 2,
        term: 1,
        uploadedBy: 'Rashida Khatun',
        uploadDate: '2024-01-25',
        downloads: 45,
        likes: 9
      }
    ]
  },
  {
    id: '4',
    name: 'Computer Networks',
    type: 'folder',
    level: 3,
    term: 1,
    subject: 'CSE 3101',
    uploadedBy: 'Sabbir Rahman',
    uploadDate: '2024-01-30',
    downloads: 134,
    likes: 19,
    children: [
      {
        id: '4-1',
        name: 'TCP-IP Protocol Stack.pdf',
        type: 'file',
        level: 3,
        term: 1,
        uploadedBy: 'Sabbir Rahman',
        uploadDate: '2024-01-30',
        downloads: 38,
        likes: 7
      }
    ]
  }
];

// Current term calculation
function getCurrentTerm(): { year: number; term: number } {
  const now = new Date();
  const month = now.getMonth() + 1; // 1-12
  const year = now.getFullYear();
  
  // Assuming academic year starts in January
  // Term 1: Jan-Jun, Term 2: Jul-Dec
  const term = month <= 6 ? 1 : 2;
  
  return { year, term };
}

export function calculateCurrentLevel(batch: string): { level: number; term: number } {
  const currentTerm = getCurrentTerm();
  const batchYear = 2000 + parseInt(batch);
  const yearsPassed = currentTerm.year - batchYear;
  
  let level = Math.min(4, Math.max(1, yearsPassed + 1));
  let term = currentTerm.term;
  
  // Adjust for mid-year admissions
  if (yearsPassed === 0 && currentTerm.term === 1) {
    level = 1;
    term = 1;
  }
  
  return { level, term };
}

export default function App() {
  const { showError, showSuccess } = useToast();
  const [currentScreen, setCurrentScreen] = useState<'login' | 'signup' | 'verification' | 'dashboard'>('login');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userType, setUserType] = useState<'student' | 'cr' | 'teacher'>('student');
  const [showPassword, setShowPassword] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFaculty, setSelectedFaculty] = useState<Faculty | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<number>(1);
  const [selectedTerm, setSelectedTerm] = useState<number>(1);
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set());
  const [newResearch, setNewResearch] = useState({
    title: '',
    authors: '',
    journal: '',
    year: new Date().getFullYear(),
    doi: '',
    status: 'In Progress' as Research['status'],
    abstract: '',
    keywords: ''
  });

  // Simulated user database
  const [users, setUsers] = useState<User[]>([
    {
      email: 'u2204001@student.cuet.ac.bd',
      type: 'student',
      batch: '22',
      department: 'CSE',
      departmentName: 'Computer Science & Engineering',
      roll: '001',
      name: 'Ahmed Rahman',
      isVerified: true
    }
  ]);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const email = formData.get('email') as string;
    const name = formData.get('name') as string;

    if (!validateEmail(email)) {
      showError('Please enter a valid email address for your user type.');
      return;
    }

    // Check if user already exists
    if (users.find(u => u.email === email)) {
      showError('User already exists. Please login instead.');
      return;
    }

    // Parse user info
    const userInfo = parseUserInfo(email, name);
    if (userInfo) {
      setCurrentUser({ ...userInfo, isVerified: false });
      setCurrentScreen('verification');
      showSuccess('Account created successfully! Please verify your email.');
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const email = formData.get('email') as string;

    const user = users.find(u => u.email === email);
    if (user && user.isVerified) {
      setCurrentUser(user);
      setCurrentScreen('dashboard');
      showSuccess(`Welcome back, ${user.name}!`);
    } else if (user && !user.isVerified) {
      showError('Please verify your email first.');
    } else {
      showError('Invalid credentials or user not found.');
    }
  };

  const handleVerification = () => {
    if (verificationCode.length === 6) {
      if (currentUser) {
        const verifiedUser = { ...currentUser, isVerified: true };
        setUsers(prev => [...prev, verifiedUser]);
        setCurrentUser(verifiedUser);
        setCurrentScreen('dashboard');
        showSuccess('Email verification successful! Welcome to UniBee!');
      }
    } else {
      showError('Please enter a valid 6-digit code.');
    }
  };

  const validateEmail = (email: string): boolean => {
    if (userType === 'teacher') {
      return email.endsWith('@cuet.ac.bd') && !email.includes('@student.');
    } else {
      const studentRegex = /^u(\d{2})(\d{2})(\d{3})@student\.cuet\.ac\.bd$/;
      return studentRegex.test(email);
    }
  };

  const parseUserInfo = (email: string, name: string): User | null => {
    if (userType === 'teacher') {
      return {
        email,
        type: 'teacher',
        name,
        department: 'CSE',
        departmentName: 'Computer Science & Engineering',
        isVerified: false
      };
    } else {
      const match = email.match(/^u(\d{2})(\d{2})(\d{3})@student\.cuet\.ac\.bd$/);
      if (match) {
        const [, batch, deptCode, roll] = match;
        const dept = departments[deptCode as keyof typeof departments];
        
        return {
          email,
          type: userType,
          batch,
          department: dept.short,
          departmentName: dept.name,
          roll,
          name,
          isVerified: false
        };
      }
    }
    return null;
  };

  const getEmailPlaceholder = () => {
    switch(userType) {
      case 'teacher': return 'teacher@cuet.ac.bd';
      case 'cr': return 'u2204001@student.cuet.ac.bd';
      default: return 'u2204001@student.cuet.ac.bd';
    }
  };

  const getEmailHelp = () => {
    switch(userType) {
      case 'teacher': return 'Format: username@cuet.ac.bd';
      case 'cr': return 'Format: uxxyyzzz@student.cuet.ac.bd (Verified CR only)';
      default: return 'Format: uxxyyzzz@student.cuet.ac.bd';
    }
  };

  const [faculties] = useState<Faculty[]>([]);
  
  const filteredFaculties = faculties.filter(faculty =>
    faculty.department === currentUser?.department &&
    (faculty.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
     faculty.specialization.some(spec => spec.toLowerCase().includes(searchTerm.toLowerCase())))
  );

  const getFacultyResearch = (facultyId: string) => {
    return researchData.filter(research => research.facultyId === facultyId);
  };

  const getTeacherResearch = () => {
    if (currentUser?.type === 'teacher') {
      return researchData.filter(research => research.facultyId === '1'); // Assuming current teacher is faculty id 1
    }
    return [];
  };

  const getFilteredResources = () => {
    return resourcesData.filter(resource => 
      resource.level === selectedLevel && resource.term === selectedTerm
    );
  };

  const toggleFolder = (folderId: string) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(folderId)) {
      newExpanded.delete(folderId);
    } else {
      newExpanded.add(folderId);
    }
    setExpandedFolders(newExpanded);
  };

  const handleAddResearch = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would save to database
    alert('Research paper added successfully!');
    setNewResearch({
      title: '',
      authors: '',
      journal: '',
      year: new Date().getFullYear(),
      doi: '',
      status: 'In Progress',
      abstract: '',
      keywords: ''
    });
  };

  if (currentScreen === 'login') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-900 to-green-800 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 bg-white/10 backdrop-blur-lg rounded-3xl p-8 w-full max-w-md border border-white/20 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <GraduationCap className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Welcome to UniBee</h1>
            <p className="text-white/80">Academic Resource Management System</p>
          </div>

          <div className="flex bg-white/10 rounded-2xl p-1 mb-6">
            {(['student', 'cr', 'teacher'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setUserType(type)}
                className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                  userType === type
                    ? 'bg-white text-emerald-600 shadow-lg'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {type === 'student' && <User className="w-4 h-4 mx-auto mb-1" />}
                {type === 'cr' && <UserTie className="w-4 h-4 mx-auto mb-1" />}
                {type === 'teacher' && <GraduationCap className="w-4 h-4 mx-auto mb-1" />}
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-white/90 text-sm font-medium mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5" />
                <input
                  type="email"
                  name="email"
                  placeholder={getEmailPlaceholder()}
                  className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  required
                />
              </div>
              <p className="text-white/60 text-xs mt-1">{getEmailHelp()}</p>
            </div>

            <div>
              <label className="block text-white/90 text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter your password"
                  className="w-full pl-12 pr-12 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-3 rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-700 transition-all transform hover:scale-105 shadow-lg"
            >
              Login to UniBee
            </button>
          </form>

          <div className="text-center mt-6">
            <p className="text-white/80 text-sm">
              Don't have an account?{' '}
              <button
                onClick={() => setCurrentScreen('signup')}
                className="text-emerald-300 hover:text-emerald-200 font-medium"
              >
                Sign up here
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (currentScreen === 'signup') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-900 to-green-800 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 bg-white/10 backdrop-blur-lg rounded-3xl p-8 w-full max-w-md border border-white/20 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <GraduationCap className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Join UniBee</h1>
            <p className="text-white/80">Create your academic account</p>
          </div>

          <div className="flex bg-white/10 rounded-2xl p-1 mb-6">
            {(['student', 'cr', 'teacher'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setUserType(type)}
                className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                  userType === type
                    ? 'bg-white text-emerald-600 shadow-lg'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {type === 'student' && <User className="w-4 h-4 mx-auto mb-1" />}
                {type === 'cr' && <UserTie className="w-4 h-4 mx-auto mb-1" />}
                {type === 'teacher' && <GraduationCap className="w-4 h-4 mx-auto mb-1" />}
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block text-white/90 text-sm font-medium mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5" />
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-white/90 text-sm font-medium mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5" />
                <input
                  type="email"
                  name="email"
                  placeholder={getEmailPlaceholder()}
                  className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  required
                />
              </div>
              <p className="text-white/60 text-xs mt-1">{getEmailHelp()}</p>
            </div>

            <div>
              <label className="block text-white/90 text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Create a strong password"
                  className="w-full pl-12 pr-12 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-3 rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-700 transition-all transform hover:scale-105 shadow-lg"
            >
              Create Account
            </button>
          </form>

          <div className="text-center mt-6">
            <p className="text-white/80 text-sm">
              Already have an account?{' '}
              <button
                onClick={() => setCurrentScreen('login')}
                className="text-emerald-300 hover:text-emerald-200 font-medium"
              >
                Login here
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (currentScreen === 'verification') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-900 to-green-800 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 bg-white/10 backdrop-blur-lg rounded-3xl p-8 w-full max-w-md border border-white/20 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Verify Your Email</h1>
            <p className="text-white/80">We've sent a 6-digit code to your email</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-white/90 text-sm font-medium mb-2">Verification Code</label>
              <input
                type="text"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                placeholder="Enter 6-digit code"
                maxLength={6}
                className="w-full py-4 px-4 bg-white/10 border border-white/20 rounded-xl text-white text-center text-2xl font-mono placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent tracking-widest"
              />
            </div>

            <button
              onClick={handleVerification}
              className="w-full bg-gradient-to-r from-green-500 to-blue-600 text-white py-3 rounded-xl font-semibold hover:from-green-600 hover:to-blue-700 transition-all transform hover:scale-105 shadow-lg"
            >
              Verify Account
            </button>

            <button
              onClick={() => alert('Verification code resent!')}
              className="w-full text-white/80 hover:text-white text-sm"
            >
              Didn't receive the code? Resend
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard
  const getNavItems = () => {
    const baseItems = [
      { id: 'dashboard', name: 'Dashboard', icon: Home },
      { id: 'levels', name: 'Academic Resources', icon: Layers },
      { id: 'resources', name: 'Resources', icon: Folder },
      { id: 'faculty', name: 'Faculty & Research', icon: Users },
      { id: 'notices', name: 'Notice Board', icon: Bell },
      { id: 'upload', name: 'Upload Notes', icon: Upload }
    ];

    if (currentUser?.type === 'cr') {
      baseItems.splice(-1, 0, { id: 'cr-panel', name: 'CR Panel', icon: UserTie });
    }

    if (currentUser?.type === 'teacher') {
      return [
        { id: 'dashboard', name: 'Dashboard', icon: Home },
        { id: 'courses', name: 'My Courses', icon: BookOpen },
        { id: 'research', name: 'My Research', icon: Award },
        { id: 'faculty', name: 'Faculty Directory', icon: Users },
        { id: 'upload', name: 'Upload Materials', icon: Upload }
      ];
    }

    return baseItems;
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Home className="w-5 h-5 text-emerald-600" />
                Welcome to UniBee
              </h3>
              <p className="text-gray-600 mb-6">
                Welcome back! Here's your academic overview for {currentUser?.departmentName}.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl p-6 text-white">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-lg font-semibold">Academic Info</h4>
                    <span className="bg-white/20 px-3 py-1 rounded-full text-sm">Active</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4" />
                      <span>{currentUser?.departmentName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>Batch {currentUser?.batch}</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Download className="w-4 h-4 text-green-500" />
                      <span>12 Downloads this week</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Heart className="w-4 h-4 text-red-500" />
                      <span>8 Likes given</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'levels':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
                <Layers className="w-5 h-5 text-emerald-600" />
                Academic Resources
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Level</label>
                  <select
                    value={selectedLevel}
                    onChange={(e) => setSelectedLevel(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value={1}>Level 1</option>
                    <option value={2}>Level 2</option>
                    <option value={3}>Level 3</option>
                    <option value={4}>Level 4</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Term</label>
                  <select
                    value={selectedTerm}
                    onChange={(e) => setSelectedTerm(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value={1}>Term 1</option>
                    <option value={2}>Term 2</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-gray-800">
                  Level {selectedLevel} Term {selectedTerm} Resources
                </h4>
                
                {getFilteredResources().length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Folder className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p>No resources available for Level {selectedLevel} Term {selectedTerm}</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {getFilteredResources().map((resource) => (
                      <div key={resource.id} className="border border-gray-200 rounded-lg">
                        <div 
                          className="p-4 hover:bg-gray-50 cursor-pointer flex items-center justify-between"
                          onClick={() => resource.type === 'folder' && toggleFolder(resource.id)}
                        >
                          <div className="flex items-center gap-3">
                            {resource.type === 'folder' ? (
                              expandedFolders.has(resource.id) ? (
                                <FolderOpen className="w-5 h-5 text-emerald-600" />
                              ) : (
                                <Folder className="w-5 h-5 text-emerald-600" />
                              )
                            ) : (
                              <File className="w-5 h-5 text-gray-500" />
                            )}
                            <div>
                              <h5 className="font-semibold text-gray-800">{resource.name}</h5>
                              {resource.subject && (
                                <p className="text-sm text-gray-600">{resource.subject}</p>
                              )}
                              <p className="text-xs text-gray-500">
                                Uploaded by {resource.uploadedBy} on {resource.uploadDate}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <div className="flex items-center gap-1">
                              <Download className="w-4 h-4" />
                              <span>{resource.downloads}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Heart className="w-4 h-4" />
                              <span>{resource.likes}</span>
                            </div>
                          </div>
                        </div>
                        
                        {resource.type === 'folder' && expandedFolders.has(resource.id) && resource.children && (
                          <div className="border-t border-gray-200 bg-gray-50">
                            {resource.children.map((child) => (
                              <div key={child.id} className="p-4 pl-12 flex items-center justify-between hover:bg-gray-100">
                                <div className="flex items-center gap-3">
                                  <File className="w-4 h-4 text-gray-500" />
                                  <div>
                                    <h6 className="font-medium text-gray-800">{child.name}</h6>
                                    <p className="text-xs text-gray-500">
                                      Uploaded by {child.uploadedBy} on {child.uploadDate}
                                    </p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-gray-500">
                                  <div className="flex items-center gap-1">
                                    <Download className="w-4 h-4" />
                                    <span>{child.downloads}</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Heart className="w-4 h-4" />
                                    <span>{child.likes}</span>
                                  </div>
                                  <button className="text-emerald-600 hover:text-emerald-800">
                                    <Download className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      case 'faculty':
        return (
          <div className="space-y-6">
            <FacultyList />
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                  <Users className="w-5 h-5 text-emerald-600" />
                  Faculty & Research
                </h3>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search faculty or research..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredFaculties.map((faculty: Faculty) => (
                  <div key={faculty.id} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer"
                       onClick={() => setSelectedFaculty(faculty)}>
                    <div className="flex items-center gap-4 mb-4">
                      <img
                        src={faculty.image}
                        alt={faculty.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="font-semibold text-gray-800">{faculty.name}</h4>
                        <p className="text-sm text-gray-600">{faculty.designation}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span>{faculty.office}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Phone className="w-4 h-4" />
                        <span>{faculty.phone}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {faculty.specialization.slice(0, 2).map((spec, index) => (
                        <span key={index} className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full text-xs">
                          {spec}
                        </span>
                      ))}
                      {faculty.specialization.length > 2 && (
                        <span className="bg-gray-200 text-gray-600 px-2 py-1 rounded-full text-xs">
                          +{faculty.specialization.length - 2} more
                        </span>
                      )}
                    </div>
                    
                    <div className="text-sm text-gray-600">
                      <strong>Research Papers:</strong> {getFacultyResearch(faculty.id).length}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {selectedFaculty && (
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-4">
                    <img
                      src={selectedFaculty.image}
                      alt={selectedFaculty.name}
                      className="w-20 h-20 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800">{selectedFaculty.name}</h3>
                      <p className="text-lg text-gray-600">{selectedFaculty.designation}</p>
                      <p className="text-sm text-gray-500">{selectedFaculty.department}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedFaculty(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3">Contact Information</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="w-4 h-4 text-gray-500" />
                        <span>{selectedFaculty.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="w-4 h-4 text-gray-500" />
                        <span>{selectedFaculty.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-gray-500" />
                        <span>{selectedFaculty.office}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-gray-500" />
                        <span>{selectedFaculty.officeHours}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3">Research Interests</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedFaculty.researchInterests.map((interest, index) => (
                        <span key={index} className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-sm">
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-4">Research Publications</h4>
                  <div className="space-y-4">
                    {getFacultyResearch(selectedFaculty.id).map((research) => (
                      <div key={research.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h5 className="font-semibold text-gray-800">{research.title}</h5>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            research.status === 'Published' ? 'bg-green-100 text-green-700' :
                            research.status === 'Accepted' ? 'bg-blue-100 text-blue-700' :
                            research.status === 'Under Review' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {research.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          {research.authors.join(', ')} • {research.journal} • {research.year}
                        </p>
                        <p className="text-sm text-gray-700 mb-3">{research.abstract}</p>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {research.keywords.map((keyword, index) => (
                            <span key={index} className="bg-emerald-50 text-emerald-600 px-2 py-1 rounded text-xs">
                              {keyword}
                            </span>
                          ))}
                        </div>
                        {research.doi && (
                          <a
                            href={`https://doi.org/${research.doi}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-emerald-600 hover:text-emerald-800 text-sm"
                          >
                            <ExternalLink className="w-4 h-4" />
                            View Publication
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      case 'research':
        if (currentUser?.type === 'teacher') {
          return (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                    <Award className="w-5 h-5 text-emerald-600" />
                    My Research Portfolio
                  </h3>
                  <div className="flex items-center gap-4">
                    <div className="text-sm text-gray-600">
                      <TrendingUp className="w-4 h-4 inline mr-1" />
                      {getTeacherResearch().length} Publications
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="text-2xl font-bold text-green-600">
                      {getTeacherResearch().filter(r => r.status === 'Published').length}
                    </div>
                    <div className="text-sm text-gray-600">Published</div>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="text-2xl font-bold text-blue-600">
                      {getTeacherResearch().filter(r => r.status === 'Under Review').length}
                    </div>
                    <div className="text-sm text-gray-600">Under Review</div>
                  </div>
                  <div className="bg-yellow-50 rounded-lg p-4">
                    <div className="text-2xl font-bold text-yellow-600">
                      {getTeacherResearch().filter(r => r.status === 'In Progress').length}
                    </div>
                    <div className="text-sm text-gray-600">In Progress</div>
                  </div>
                </div>

                <div className="space-y-4">
                  {getTeacherResearch().map((research) => (
                    <div key={research.id} className="border border-gray-200 rounded-lg p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="text-lg font-semibold text-gray-800 mb-2">{research.title}</h4>
                          <p className="text-sm text-gray-600">
                            {research.authors.join(', ')} • {research.journal} • {research.year}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`px-3 py-1 rounded-full text-sm ${
                            research.status === 'Published' ? 'bg-green-100 text-green-700' :
                            research.status === 'Accepted' ? 'bg-blue-100 text-blue-700' :
                            research.status === 'Under Review' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {research.status}
                          </span>
                          <button className="text-gray-400 hover:text-gray-600">
                            <Edit className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <p className="text-gray-700 mb-4">{research.abstract}</p>
                      <div className="flex flex-wrap gap-2">
                        {research.keywords.map((keyword, index) => (
                          <span key={index} className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded text-sm">
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
                  <Plus className="w-5 h-5 text-emerald-600" />
                  Add New Research
                </h3>
                
                <form onSubmit={handleAddResearch} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                      <input
                        type="text"
                        value={newResearch.title}
                        onChange={(e) => setNewResearch({...newResearch, title: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Journal</label>
                      <input
                        type="text"
                        value={newResearch.journal}
                        onChange={(e) => setNewResearch({...newResearch, journal: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Authors (comma-separated)</label>
                      <input
                        type="text"
                        value={newResearch.authors}
                        onChange={(e) => setNewResearch({...newResearch, authors: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                      <select
                        value={newResearch.status}
                        onChange={(e) => setNewResearch({...newResearch, status: e.target.value as Research['status']})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      >
                        <option value="In Progress">In Progress</option>
                        <option value="Under Review">Under Review</option>
                        <option value="Accepted">Accepted</option>
                        <option value="Published">Published</option>
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Abstract</label>
                    <textarea
                      value={newResearch.abstract}
                      onChange={(e) => setNewResearch({...newResearch, abstract: e.target.value})}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Keywords (comma-separated)</label>
                    <input
                      type="text"
                      value={newResearch.keywords}
                      onChange={(e) => setNewResearch({...newResearch, keywords: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      required
                    />
                  </div>
                  
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-emerald-600 hover:to-teal-700 transition-all"
                  >
                    Add Research Paper
                  </button>
                </form>
              </div>
            </div>
          );
        }
        break;

      default:
        return (
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </h3>
            <p className="text-gray-600">This section is under development.</p>
          </div>
        );
    }
  };

  return (
    <ToastProvider>
      <ErrorBoundary>
        <div className="min-h-screen bg-gray-50 flex">
          {/* Sidebar */}
          <div className="w-64 bg-gradient-to-b from-emerald-900 to-teal-900 text-white flex flex-col">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <GraduationCap className="w-8 h-8" />
            <span className="text-xl font-bold">UniBee</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold">{currentUser?.name}</div>
              <div className="text-sm text-white/80">{currentUser?.departmentName}</div>
              <div className="text-xs text-white/60">
                Batch {currentUser?.batch} • {currentUser?.type.toUpperCase()}
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {getNavItems().map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      activeTab === item.id
                        ? 'bg-white/20 text-white'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-4 border-t border-white/10">
          <button
            onClick={() => {
              setCurrentUser(null);
              setCurrentScreen('login');
              setActiveTab('dashboard');
            }}
            className="w-full flex items-center gap-3 px-4 py-3 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-sm border-b border-gray-200 p-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                {getNavItems().find(item => item.id === activeTab)?.name || 'Dashboard'}
              </h1>
              <p className="text-gray-600">
                {currentUser?.departmentName} • {currentUser?.email}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Bell className="w-6 h-6 text-gray-600" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  3
                </span>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
      </ErrorBoundary>
    </ToastProvider>
  );
}
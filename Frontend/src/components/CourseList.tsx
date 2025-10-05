import React, { useState, useEffect } from 'react';
import { Book, Users, Clock, Search, Plus, Edit, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { Course, courseService } from '../services/CourseService';
import { useToast } from '../contexts/ToastContext';
import { LoadingSpinner } from './LoadingSpinner';
import { ErrorMessage } from './ErrorMessage';

interface CourseListProps {
  department?: string;
  level?: number;
  showActions?: boolean;
  onCourseSelect?: (course: Course) => void;
}

export const CourseList: React.FC<CourseListProps> = ({
  department,
  level,
  showActions = true,
  onCourseSelect
}) => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTerm, setSelectedTerm] = useState<number | 'ALL'>('ALL');
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(null);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const { showSuccess, showError } = useToast();

  useEffect(() => {
    fetchCourses();
  }, [department, level]);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      let data: Course[];
      if (department) {
        data = await courseService.getCoursesByDepartment(department);
      } else if (level) {
        data = await courseService.getCoursesByLevel(level);
      } else {
        data = await courseService.getAllCourses();
      }
      setCourses(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch courses');
      showError('Could not load courses');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCourse = async (formData: FormData) => {
    try {
      const courseData = {
        code: formData.get('code') as string,
        name: formData.get('name') as string,
        description: formData.get('description') as string,
        credits: Number(formData.get('credits')),
        department: formData.get('department') as string,
        level: Number(formData.get('level')),
        term: Number(formData.get('term')),
        prerequisites: (formData.get('prerequisites') as string).split(',').map(p => p.trim()).filter(Boolean),
        instructorId: formData.get('instructorId') as string,
        maxEnrollment: Number(formData.get('maxEnrollment')),
        syllabus: formData.get('syllabus') as string,
        schedule: [
          {
            dayOfWeek: formData.get('dayOfWeek') as string,
            startTime: formData.get('startTime') as string,
            endTime: formData.get('endTime') as string,
            room: formData.get('room') as string,
          }
        ]
      };

      const newCourse = await courseService.createCourse(courseData);
      setCourses([newCourse, ...courses]);
      setCreateModalOpen(false);
      showSuccess('Course created successfully');
    } catch (err) {
      showError('Failed to create course');
    }
  };

  const handleUpdateCourse = async (formData: FormData) => {
    if (!editingCourse) return;

    try {
      const courseData = {
        name: formData.get('name') as string,
        description: formData.get('description') as string,
        credits: Number(formData.get('credits')),
        maxEnrollment: Number(formData.get('maxEnrollment')),
        syllabus: formData.get('syllabus') as string,
        schedule: [
          {
            dayOfWeek: formData.get('dayOfWeek') as string,
            startTime: formData.get('startTime') as string,
            endTime: formData.get('endTime') as string,
            room: formData.get('room') as string,
          }
        ]
      };

      const updatedCourse = await courseService.updateCourse(editingCourse.id, courseData);
      setCourses(courses.map(c => c.id === updatedCourse.id ? updatedCourse : c));
      setEditingCourse(null);
      showSuccess('Course updated successfully');
    } catch (err) {
      showError('Failed to update course');
    }
  };

  const handleDeleteCourse = async (course: Course) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      try {
        await courseService.deleteCourse(course.id);
        setCourses(courses.filter(c => c.id !== course.id));
        showSuccess('Course deleted successfully');
      } catch (err) {
        showError('Failed to delete course');
      }
    }
  };

  const filteredCourses = courses.filter(course => {
    const matchesSearch = 
      course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTerm = selectedTerm === 'ALL' || course.term === selectedTerm;
    return matchesSearch && matchesTerm;
  });

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="space-y-4">
      {/* Search and Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <div className="flex gap-4">
          <select
            value={selectedTerm}
            onChange={(e) => setSelectedTerm(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value))}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="ALL">All Terms</option>
            <option value="1">Term 1</option>
            <option value="2">Term 2</option>
          </select>
          {showActions && (
            <button
              onClick={() => setCreateModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span>Add Course</span>
            </button>
          )}
        </div>
      </div>

      {/* Course List */}
      <div className="space-y-4">
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow overflow-hidden"
          >
            <div
              className="p-4 cursor-pointer"
              onClick={() => {
                if (onCourseSelect) {
                  onCourseSelect(course);
                } else {
                  setExpandedCourseId(expandedCourseId === course.id ? null : course.id);
                }
              }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-gray-800">{course.code}</h3>
                    <span className="text-sm text-gray-500">•</span>
                    <h3 className="font-medium text-gray-800">{course.name}</h3>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{course.description}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Book className="w-4 h-4" />
                      <span>{course.credits} credits</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{course.enrollmentCount}/{course.maxEnrollment}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>Level {course.level}, Term {course.term}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {showActions && (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingCourse(course);
                        }}
                        className="p-1 text-gray-600 hover:text-emerald-600 transition-colors"
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteCourse(course);
                        }}
                        className="p-1 text-gray-600 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </>
                  )}
                  {!onCourseSelect && (
                    <button className="p-1 text-gray-600">
                      {expandedCourseId === course.id ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Expanded Details */}
            {expandedCourseId === course.id && (
              <div className="px-4 pb-4 border-t border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">Prerequisites</h4>
                    {course.prerequisites.length > 0 ? (
                      <ul className="list-disc list-inside text-gray-600">
                        {course.prerequisites.map((prereq, index) => (
                          <li key={index}>{prereq}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-gray-600">No prerequisites</p>
                    )}
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">Schedule</h4>
                    {course.schedule.map((slot, index) => (
                      <div key={index} className="flex items-center gap-2 text-gray-600">
                        <span className="font-medium">{slot.dayOfWeek}:</span>
                        <span>
                          {slot.startTime} - {slot.endTime}
                        </span>
                        <span className="text-gray-400">•</span>
                        <span>Room {slot.room}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-4">
                  <h4 className="font-medium text-gray-800 mb-2">Instructor</h4>
                  <div className="text-gray-600">
                    <p>{course.instructor.name}</p>
                    <p className="text-sm">{course.instructor.email}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <h4 className="font-medium text-gray-800 mb-2">Syllabus</h4>
                  <p className="text-gray-600 whitespace-pre-line">{course.syllabus}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredCourses.length === 0 && (
        <div className="text-center py-12">
          <Book className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-1">No courses found</h3>
          <p className="text-gray-600">
            {searchTerm || selectedTerm !== 'ALL'
              ? 'Try adjusting your search or filters'
              : 'No courses have been added yet'}
          </p>
        </div>
      )}

      {/* Create/Edit Modal */}
      {(createModalOpen || editingCourse) && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-semibold mb-4">
              {editingCourse ? 'Edit Course' : 'Add New Course'}
            </h2>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target as HTMLFormElement);
              editingCourse ? handleUpdateCourse(formData) : handleCreateCourse(formData);
            }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {!editingCourse && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Course Code</label>
                      <input
                        type="text"
                        name="code"
                        required
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                      <input
                        type="text"
                        name="department"
                        required
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                      />
                    </div>
                  </>
                )}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Course Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                    defaultValue={editingCourse?.name}
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    name="description"
                    required
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                    rows={3}
                    defaultValue={editingCourse?.description}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Credits</label>
                  <input
                    type="number"
                    name="credits"
                    required
                    min="1"
                    max="6"
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                    defaultValue={editingCourse?.credits}
                  />
                </div>
                {!editingCourse && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Level</label>
                      <select
                        name="level"
                        required
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                      >
                        <option value="1">Level 1</option>
                        <option value="2">Level 2</option>
                        <option value="3">Level 3</option>
                        <option value="4">Level 4</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Term</label>
                      <select
                        name="term"
                        required
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                      >
                        <option value="1">Term 1</option>
                        <option value="2">Term 2</option>
                      </select>
                    </div>
                  </>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Max Enrollment</label>
                  <input
                    type="number"
                    name="maxEnrollment"
                    required
                    min="1"
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                    defaultValue={editingCourse?.maxEnrollment}
                  />
                </div>
                {!editingCourse && (
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Prerequisites (comma-separated)</label>
                    <input
                      type="text"
                      name="prerequisites"
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                      placeholder="e.g., CSE101, CSE102"
                    />
                  </div>
                )}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Syllabus</label>
                  <textarea
                    name="syllabus"
                    required
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                    rows={5}
                    defaultValue={editingCourse?.syllabus}
                  />
                </div>
                {!editingCourse && (
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Instructor ID</label>
                    <input
                      type="text"
                      name="instructorId"
                      required
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                    />
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Day of Week</label>
                  <select
                    name="dayOfWeek"
                    required
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                    defaultValue={editingCourse?.schedule[0]?.dayOfWeek}
                  >
                    <option value="Sunday">Sunday</option>
                    <option value="Monday">Monday</option>
                    <option value="Tuesday">Tuesday</option>
                    <option value="Wednesday">Wednesday</option>
                    <option value="Thursday">Thursday</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Room</label>
                  <input
                    type="text"
                    name="room"
                    required
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                    defaultValue={editingCourse?.schedule[0]?.room}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
                  <input
                    type="time"
                    name="startTime"
                    required
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                    defaultValue={editingCourse?.schedule[0]?.startTime}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                  <input
                    type="time"
                    name="endTime"
                    required
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                    defaultValue={editingCourse?.schedule[0]?.endTime}
                  />
                </div>
              </div>
              <div className="flex justify-end gap-4 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setCreateModalOpen(false);
                    setEditingCourse(null);
                  }}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
                >
                  {editingCourse ? 'Save Changes' : 'Create Course'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
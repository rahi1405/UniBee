import React, { useState, useEffect } from 'react';
import { FileText, Download, Trash2, Upload, Search } from 'lucide-react';
import { Resource, resourceService } from '../services/ResourceService';
import { useToast } from '../contexts/ToastContext';
import { LoadingSpinner } from './LoadingSpinner';
import { ErrorMessage } from './ErrorMessage';

interface ResourceListProps {
  courseCode?: string;
  showUpload?: boolean;
  onUpload?: (resource: Resource) => void;
}

export const ResourceList: React.FC<ResourceListProps> = ({
  courseCode,
  showUpload = true,
  onUpload
}) => {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<Resource['type'] | 'ALL'>('ALL');
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const { showSuccess, showError } = useToast();

  useEffect(() => {
    fetchResources();
  }, [courseCode]);

  const fetchResources = async () => {
    try {
      setLoading(true);
      const data = courseCode
        ? await resourceService.getResourcesByCourse(courseCode)
        : await resourceService.getAllResources();
      setResources(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch resources');
      showError('Could not load resources');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (resource: Resource) => {
    try {
      const blob = await resourceService.downloadResource(resource.id);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = resource.title;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      showSuccess('Download started');
    } catch (err) {
      showError('Failed to download resource');
    }
  };

  const handleDelete = async (resource: Resource) => {
    if (window.confirm('Are you sure you want to delete this resource?')) {
      try {
        await resourceService.deleteResource(resource.id);
        setResources(resources.filter(r => r.id !== resource.id));
        showSuccess('Resource deleted successfully');
      } catch (err) {
        showError('Failed to delete resource');
      }
    }
  };

  const handleUpload = async (formData: FormData) => {
    try {
      const file = formData.get('file') as File;
      const resourceData = {
        title: formData.get('title') as string,
        description: formData.get('description') as string,
        type: formData.get('type') as Resource['type'],
        courseCode: courseCode || (formData.get('courseCode') as string),
        courseName: formData.get('courseName') as string,
        uploadedBy: 'current-user', // Replace with actual user ID
        fileUrl: '',
        fileSize: file.size
      };

      const newResource = await resourceService.uploadResource(resourceData, file);
      setResources([newResource, ...resources]);
      setUploadModalOpen(false);
      showSuccess('Resource uploaded successfully');
      onUpload?.(newResource);
    } catch (err) {
      showError('Failed to upload resource');
    }
  };

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.courseCode.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'ALL' || resource.type === selectedType;
    return matchesSearch && matchesType;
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
            placeholder="Search resources..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <div className="flex gap-4">
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value as Resource['type'] | 'ALL')}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="ALL">All Types</option>
            <option value="BOOK">Books</option>
            <option value="LECTURE_NOTE">Lecture Notes</option>
            <option value="ASSIGNMENT">Assignments</option>
            <option value="SOLUTION">Solutions</option>
            <option value="LAB_MATERIAL">Lab Materials</option>
          </select>
          {showUpload && (
            <button
              onClick={() => setUploadModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
            >
              <Upload className="w-5 h-5" />
              <span>Upload</span>
            </button>
          )}
        </div>
      </div>

      {/* Resource List */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredResources.map((resource) => (
          <div
            key={resource.id}
            className="p-4 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 mb-1">{resource.title}</h3>
                <p className="text-sm text-gray-600 mb-2">{resource.description}</p>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span>{resource.courseCode}</span>
                  <span>•</span>
                  <span>{new Date(resource.uploadDate).toLocaleDateString()}</span>
                  <span>•</span>
                  <span>{(resource.fileSize / 1024 / 1024).toFixed(2)} MB</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <button
                  onClick={() => handleDownload(resource)}
                  className="p-1 text-gray-600 hover:text-emerald-600 transition-colors"
                >
                  <Download className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleDelete(resource)}
                  className="p-1 text-gray-600 hover:text-red-600 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Modal */}
      {uploadModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 max-w-lg w-full">
            <h2 className="text-xl font-semibold mb-4">Upload Resource</h2>
            <form onSubmit={(e) => {
              e.preventDefault();
              handleUpload(new FormData(e.target as HTMLFormElement));
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input
                    type="text"
                    name="title"
                    required
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    name="description"
                    required
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                  <select
                    name="type"
                    required
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                  >
                    <option value="BOOK">Book</option>
                    <option value="LECTURE_NOTE">Lecture Note</option>
                    <option value="ASSIGNMENT">Assignment</option>
                    <option value="SOLUTION">Solution</option>
                    <option value="LAB_MATERIAL">Lab Material</option>
                  </select>
                </div>
                {!courseCode && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Course Code</label>
                      <input
                        type="text"
                        name="courseCode"
                        required
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Course Name</label>
                      <input
                        type="text"
                        name="courseName"
                        required
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                      />
                    </div>
                  </>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">File</label>
                  <input
                    type="file"
                    name="file"
                    required
                    className="w-full"
                  />
                </div>
                <div className="flex justify-end gap-4">
                  <button
                    type="button"
                    onClick={() => setUploadModalOpen(false)}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
                  >
                    Upload
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredResources.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-1">No resources found</h3>
          <p className="text-gray-600">
            {searchTerm || selectedType !== 'ALL'
              ? 'Try adjusting your search or filters'
              : 'Upload your first resource to get started'}
          </p>
        </div>
      )}
    </div>
  );
};
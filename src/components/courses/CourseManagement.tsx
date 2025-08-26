import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit, Trash2, BookOpen } from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';

interface Course {
  id: number;
  course_code: string;
  course_name: string;
  credits: number;
  department: string;
  semester: number;
  faculty_name: string;
  description: string;
}

const CourseManagement: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    const filtered = courses.filter(course =>
      course.course_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.course_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.department.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCourses(filtered);
  }, [courses, searchTerm]);

  const fetchCourses = async () => {
    try {
      const response = await axios.get('http://172.18.0.2:30001/api/courses');
      setCourses(response.data);
      setFilteredCourses(response.data);
    } catch (error) {
      toast.error('Failed to fetch courses');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="course-management">
      <div className="page-header">
        <div>
          <h2>Course Management</h2>
          <p>Manage course curriculum and assignments</p>
        </div>
        <button className="btn btn-primary">
          <Plus />
          Add Course
        </button>
      </div>

      <div className="filters-section">
        <div className="search-box">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {loading ? (
        <div className="loading-spinner">Loading courses...</div>
      ) : (
        <div className="courses-grid">
          {filteredCourses.map(course => (
            <div key={course.id} className="course-card">
              <div className="course-header">
                <BookOpen className="course-icon" />
                <div>
                  <h3>{course.course_name}</h3>
                  <p>{course.course_code}</p>
                </div>
              </div>
              
              <div className="course-details">
                <div className="detail-row">
                  <span>Credits:</span>
                  <span>{course.credits}</span>
                </div>
                <div className="detail-row">
                  <span>Department:</span>
                  <span>{course.department}</span>
                </div>
                <div className="detail-row">
                  <span>Semester:</span>
                  <span>{course.semester}</span>
                </div>
                <div className="detail-row">
                  <span>Faculty:</span>
                  <span>{course.faculty_name || 'Not Assigned'}</span>
                </div>
              </div>
              
              {course.description && (
                <div className="course-description">
                  <p>{course.description}</p>
                </div>
              )}
              
              <div className="course-actions">
                <button className="btn btn-sm btn-outline">
                  <Edit />
                  Edit
                </button>
                <button className="btn btn-sm btn-danger">
                  <Trash2 />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseManagement;
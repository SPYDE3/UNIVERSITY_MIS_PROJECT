import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit, Trash2, Filter } from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';

interface Student {
  id: number;
  student_id: string;
  first_name: string;
  last_name: string;
  email: string;
  department: string;
  semester: number;
  status: string;
  admission_year: number;
}

const StudentManagement: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    let filtered = students.filter(student =>
      `${student.first_name} ${student.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.student_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (departmentFilter) {
      filtered = filtered.filter(student => student.department === departmentFilter);
    }

    setFilteredStudents(filtered);
  }, [students, searchTerm, departmentFilter]);

  const fetchStudents = async () => {
    try {
      const response = await axios.get('http://172.18.0.2:30001/api/students');
      setStudents(response.data);
      setFilteredStudents(response.data);
    } catch (error) {
      toast.error('Failed to fetch students');
    } finally {
      setLoading(false);
    }
  };

  const departments = [...new Set(students.map(s => s.department))].filter(Boolean);

  return (
    <div className="student-management">
      <div className="page-header">
        <div>
          <h2>Student Management</h2>
          <p>Manage student records and information</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => setShowAddForm(true)}
        >
          <Plus />
          Add Student
        </button>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="search-box">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search students..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <Filter className="filter-icon" />
          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            className="filter-select"
          >
            <option value="">All Departments</option>
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Students Grid */}
      {loading ? (
        <div className="loading-spinner">Loading students...</div>
      ) : (
        <div className="students-grid">
          {filteredStudents.map(student => (
            <div key={student.id} className="student-card">
              <div className="student-header">
                <div className="student-avatar">
                  {student.first_name[0]}{student.last_name[0]}
                </div>
                <div className="student-info">
                  <h3>{student.first_name} {student.last_name}</h3>
                  <p>{student.student_id}</p>
                </div>
              </div>
              
              <div className="student-details">
                <div className="detail-item">
                  <span>Department:</span>
                  <span>{student.department}</span>
                </div>
                <div className="detail-item">
                  <span>Semester:</span>
                  <span>{student.semester}</span>
                </div>
                <div className="detail-item">
                  <span>Status:</span>
                  <span className={`status ${student.status}`}>{student.status}</span>
                </div>
                <div className="detail-item">
                  <span>Email:</span>
                  <span>{student.email}</span>
                </div>
              </div>
              
              <div className="student-actions">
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

      {filteredStudents.length === 0 && !loading && (
        <div className="empty-state">
          <h3>No students found</h3>
          <p>Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
};

export default StudentManagement;
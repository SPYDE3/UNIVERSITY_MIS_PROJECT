import React, { useState, useEffect } from 'react';
import { Calendar, CheckSquare, Users, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';

const AttendanceManagement: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedCourse, setSelectedCourse] = useState('');
  const [attendanceData, setAttendanceData] = useState([]);

  const courses = [
    { id: 1, name: 'Computer Science 101', code: 'CS101' },
    { id: 2, name: 'Mathematics 201', code: 'MATH201' },
    { id: 3, name: 'Physics 301', code: 'PHY301' },
  ];

  const students = [
    { id: 1, name: 'John Doe', studentId: 'ST001', status: 'present' },
    { id: 2, name: 'Jane Smith', studentId: 'ST002', status: 'absent' },
    { id: 3, name: 'Mike Johnson', studentId: 'ST003', status: 'present' },
    { id: 4, name: 'Sarah Wilson', studentId: 'ST004', status: 'late' },
  ];

  const handleStatusChange = (studentId: number, status: string) => {
    // Handle attendance status change
    console.log(`Student ${studentId} marked as ${status}`);
  };

  return (
    <div className="attendance-management">
      <div className="page-header">
        <div>
          <h2>Attendance Management</h2>
          <p>Track and manage student attendance</p>
        </div>
        <div className="attendance-stats">
          <div className="stat-item">
            <CheckSquare className="stat-icon green" />
            <div>
              <span>92%</span>
              <small>Present Today</small>
            </div>
          </div>
        </div>
      </div>

      <div className="attendance-controls">
        <div className="control-group">
          <label>Date</label>
          <input
            type="date"
            value={format(selectedDate, 'yyyy-MM-dd')}
            onChange={(e) => setSelectedDate(new Date(e.target.value))}
            className="form-input"
          />
        </div>
        
        <div className="control-group">
          <label>Course</label>
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="form-select"
          >
            <option value="">Select Course</option>
            {courses.map(course => (
              <option key={course.id} value={course.id}>
                {course.code} - {course.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {selectedCourse && (
        <div className="attendance-sheet">
          <div className="sheet-header">
            <h3>Attendance Sheet</h3>
            <p>{format(selectedDate, 'MMMM dd, yyyy')}</p>
          </div>

          <div className="students-list">
            {students.map(student => (
              <div key={student.id} className="student-attendance-item">
                <div className="student-info">
                  <div className="student-avatar">
                    {student.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4>{student.name}</h4>
                    <p>{student.studentId}</p>
                  </div>
                </div>
                
                <div className="attendance-options">
                  <button
                    className={`attendance-btn ${student.status === 'present' ? 'active' : ''} present`}
                    onClick={() => handleStatusChange(student.id, 'present')}
                  >
                    Present
                  </button>
                  <button
                    className={`attendance-btn ${student.status === 'absent' ? 'active' : ''} absent`}
                    onClick={() => handleStatusChange(student.id, 'absent')}
                  >
                    Absent
                  </button>
                  <button
                    className={`attendance-btn ${student.status === 'late' ? 'active' : ''} late`}
                    onClick={() => handleStatusChange(student.id, 'late')}
                  >
                    Late
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="attendance-summary">
            <div className="summary-item">
              <span>Total Students:</span>
              <span>{students.length}</span>
            </div>
            <div className="summary-item">
              <span>Present:</span>
              <span className="present">{students.filter(s => s.status === 'present').length}</span>
            </div>
            <div className="summary-item">
              <span>Absent:</span>
              <span className="absent">{students.filter(s => s.status === 'absent').length}</span>
            </div>
            <div className="summary-item">
              <span>Late:</span>
              <span className="late">{students.filter(s => s.status === 'late').length}</span>
            </div>
          </div>

          <button className="btn btn-primary submit-attendance">
            Submit Attendance
          </button>
        </div>
      )}
    </div>
  );
};

export default AttendanceManagement;
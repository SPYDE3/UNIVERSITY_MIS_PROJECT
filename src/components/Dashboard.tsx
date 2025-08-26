import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import {
  Users,
  BookOpen,
  CheckSquare,
  TrendingUp,
  Calendar,
  Award
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalStudents: 1250,
    totalCourses: 85,
    totalFaculty: 45,
    attendanceRate: 88.5
  });

  const quickActions = [
    { icon: Users, label: 'Add Student', action: () => {}, color: 'blue' },
    { icon: BookOpen, label: 'New Course', action: () => {}, color: 'green' },
    { icon: CheckSquare, label: 'Mark Attendance', action: () => {}, color: 'orange' },
    { icon: TrendingUp, label: 'View Reports', action: () => {}, color: 'purple' },
  ];

  const recentActivities = [
    { type: 'student', message: 'New student John Doe enrolled in Computer Science', time: '2 hours ago' },
    { type: 'course', message: 'Course "Data Structures" updated by Dr. Smith', time: '4 hours ago' },
    { type: 'attendance', message: 'Attendance marked for CS301 - Database Systems', time: '6 hours ago' },
    { type: 'fee', message: 'Fee payment received from student ID: ST2024001', time: '8 hours ago' },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Dashboard Overview</h2>
        <p>Monitor and manage your university operations</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card blue">
          <div className="stat-icon">
            <Users />
          </div>
          <div className="stat-info">
            <h3>{stats.totalStudents.toLocaleString()}</h3>
            <p>Total Students</p>
            <span className="stat-trend">+5.2% from last month</span>
          </div>
        </div>

        <div className="stat-card green">
          <div className="stat-icon">
            <BookOpen />
          </div>
          <div className="stat-info">
            <h3>{stats.totalCourses}</h3>
            <p>Active Courses</p>
            <span className="stat-trend">+2 new this semester</span>
          </div>
        </div>

        <div className="stat-card orange">
          <div className="stat-icon">
            <Award />
          </div>
          <div className="stat-info">
            <h3>{stats.totalFaculty}</h3>
            <p>Faculty Members</p>
            <span className="stat-trend">Stable</span>
          </div>
        </div>

        <div className="stat-card purple">
          <div className="stat-icon">
            <TrendingUp />
          </div>
          <div className="stat-info">
            <h3>{stats.attendanceRate}%</h3>
            <p>Avg Attendance</p>
            <span className="stat-trend">+2.1% this week</span>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        {/* Quick Actions */}
        <div className="dashboard-section">
          <h3>Quick Actions</h3>
          <div className="quick-actions">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <button
                  key={index}
                  className={`quick-action ${action.color}`}
                  onClick={action.action}
                >
                  <Icon />
                  <span>{action.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="dashboard-section">
          <h3>Recent Activities</h3>
          <div className="activity-list">
            {recentActivities.map((activity, index) => (
              <div key={index} className="activity-item">
                <div className={`activity-type ${activity.type}`}></div>
                <div className="activity-content">
                  <p>{activity.message}</p>
                  <span>{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Calendar Widget */}
        <div className="dashboard-section">
          <h3>Upcoming Events</h3>
          <div className="calendar-widget">
            <div className="event-item">
              <Calendar className="event-icon" />
              <div>
                <p>Mid-term Examinations</p>
                <span>March 15-20, 2024</span>
              </div>
            </div>
            <div className="event-item">
              <Calendar className="event-icon" />
              <div>
                <p>Faculty Meeting</p>
                <span>March 22, 2024</span>
              </div>
            </div>
            <div className="event-item">
              <Calendar className="event-icon" />
              <div>
                <p>Registration Opens</p>
                <span>March 25, 2024</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
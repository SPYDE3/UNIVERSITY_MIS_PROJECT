import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  Home,
  Users,
  BookOpen,
  CheckSquare,
  CreditCard,
  Library,
  Settings,
  GraduationCap
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();

  const menuItems = [
    { path: '/dashboard', icon: Home, label: 'Dashboard', roles: ['admin', 'faculty', 'student'] },
    { path: '/students', icon: Users, label: 'Students', roles: ['admin', 'faculty'] },
    { path: '/courses', icon: BookOpen, label: 'Courses', roles: ['admin', 'faculty', 'student'] },
    { path: '/attendance', icon: CheckSquare, label: 'Attendance', roles: ['admin', 'faculty', 'student'] },
    { path: '/fees', icon: CreditCard, label: 'Fee Management', roles: ['admin'] },
    { path: '/library', icon: Library, label: 'Library', roles: ['admin', 'faculty', 'student'] },
  ];

  const filteredItems = menuItems.filter(item => item.roles.includes(user?.role || ''));

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <GraduationCap className="sidebar-logo" />
        <h2>University MIS</h2>
      </div>
      
      <nav className="sidebar-nav">
        {filteredItems.map(item => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`sidebar-item ${isActive ? 'active' : ''}`}
            >
              <Icon className="sidebar-icon" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
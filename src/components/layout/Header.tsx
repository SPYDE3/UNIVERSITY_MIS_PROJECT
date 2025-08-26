import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { LogOut, User, Bell } from 'lucide-react';

const Header: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <header className="header">
      <div className="header-title">
        <h1>Welcome back, {user?.firstName}!</h1>
        <p>Manage your university operations efficiently</p>
      </div>
      
      <div className="header-actions">
        <button className="header-button">
          <Bell />
        </button>
        
        <div className="user-menu">
          <div className="user-info">
            <User className="user-avatar" />
            <div>
              <span>{user?.firstName} {user?.lastName}</span>
              <small>{user?.role}</small>
            </div>
          </div>
          
          <button onClick={logout} className="logout-button">
            <LogOut />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
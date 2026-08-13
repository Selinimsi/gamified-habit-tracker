import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, ListTodo, BarChart2, User } from 'lucide-react';
import './BottomNav.css';

const BottomNav = () => {
  return (
    <nav className="bottom-nav glass">
      <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <Home size={24} />
        <span className="text-xs font-medium">Home</span>
      </NavLink>
      <NavLink to="/create" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <div className="add-btn shadow-glow">
          <ListTodo size={24} color="white" />
        </div>
      </NavLink>
      <NavLink to="/stats" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <BarChart2 size={24} />
        <span className="text-xs font-medium">Stats</span>
      </NavLink>
      <NavLink to="/profile" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <User size={24} />
        <span className="text-xs font-medium">Profile</span>
      </NavLink>
    </nav>
  );
};

export default BottomNav;

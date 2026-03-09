import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  User, 
  Settings, 
  LogOut, 
  Wallet, 
  ShieldCheck,
  Moon,
  Sun
} from 'lucide-react';
import { ThemeContext } from '../context/ThemeContext'; // ThemeContext ઈમ્પોર્ટ કરો
import useAuth from '../hooks/useAuth';
import '../styles/sidebar.css';

const Sidebar = () => {
  const { logout, user } = useAuth();
  const { isDarkMode, toggleTheme } = useContext(ThemeContext); // Context નો ઉપયોગ
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Profile', path: '/profile', icon: <User size={20} /> },
    { name: 'Settings', path: '/settings', icon: <Settings size={20} /> },
    { name: 'Privacy', path: '/privacy', icon: <ShieldCheck size={20} /> },
  ];

  return (
    <aside className="sidebar-container">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Wallet className="text-gold" size={28} />
        </div>
        <h2 className="logo-text">ROYAL<span>FIN</span></h2>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`menu-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="item-icon">{item.icon}</span>
            <span className="item-name">{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        {/* Theme Toggle Button Inside Sidebar */}
        <button className="theme-toggle-sidebar" onClick={toggleTheme}>
          {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
        </button>

        <div className="user-brief">
          <div className="user-avatar-small">
             <img src={`https://ui-avatars.com/api/?name=${user?.name}&background=D4AF37&color=000&size=32`} alt="avatar" style={{borderRadius: '50%'}} />
          </div>
          <p>{user?.name || 'Pro User'}</p>
        </div>
        
        <button onClick={logout} className="logout-btn">
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
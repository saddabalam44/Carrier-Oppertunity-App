import React, { useContext, useState } from 'react';
import { Link, useNavigate, useLocation, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { 
  Layout, Sparkles, FileText, GraduationCap, Layers, Compass, Settings, LogOut, Menu, X 
} from 'lucide-react';
import '../pages/Dashboard.css';

const DashboardLayout = ({ children }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const avatarInitial = user && user.name ? user.name.charAt(0).toUpperCase() : 'U';

  const isActive = (path) => location.pathname === path ? 'active' : '';

  // Close sidebar drawer automatically on route navigation
  React.useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div className="dashboard-page">
      <div className="dashboard-window">
        
        {/* COLLAPSIBLE SIDEBAR DRAWER TOGGLE TRIGGER */}
        <button 
          onClick={() => setIsSidebarOpen(true)} 
          className="sidebar-hamburger-trigger"
          aria-label="Open Navigation Menu"
        >
          <Menu size={22} />
        </button>

        {/* SHARED VERTICAL SIDEBAR DRAWER */}
        <aside className={`sidebar-panel ${isSidebarOpen ? 'open' : ''}`}>
          
          <div className="sidebar-close-wrapper">
            <button 
              onClick={() => setIsSidebarOpen(false)} 
              className="sidebar-close-btn"
              aria-label="Close Navigation Menu"
            >
              <X size={18} />
            </button>
          </div>

          <div className="sidebar-top-wrapper">
            <div className="sidebar-top">
              <div className="user-avatar-container">
                <div className="user-avatar">{avatarInitial}</div>
                <div className="user-status-dot"></div>
              </div>
              <div className="user-info">
                <h3>{user?.name || 'Student'}</h3>
                <p>{user?.email || 'student@careerjini.com'}</p>
              </div>
            </div>

            <nav className="sidebar-nav">
              <Link to="/dashboard" className={`nav-item ${isActive('/dashboard')}`}>
                <Layout size={18} />
                Dashboard
              </Link>
              <Link to="/career-switch" className={`nav-item ${isActive('/career-switch')}`}>
                <Sparkles size={18} />
                Switch Engine
              </Link>
              <Link to="/resume-analyzer" className={`nav-item ${isActive('/resume-analyzer')}`}>
                <FileText size={18} />
                Resume Analyzer
              </Link>
              <Link to="/science" className={`nav-item ${isActive('/science')}`}>
                <GraduationCap size={18} />
                Science Streams
              </Link>
              <Link to="/commerce" className={`nav-item ${isActive('/commerce')}`}>
                <Layers size={18} />
                Commerce Streams
              </Link>
              <Link to="/arts" className={`nav-item ${isActive('/arts')}`}>
                <Compass size={18} />
                Arts Streams
              </Link>
            </nav>
          </div>

          <div className="sidebar-bottom">
            <Link to="/contact" className="nav-item">
              <Settings size={18} />
              Help & Support
            </Link>
            <button onClick={handleLogout} className="nav-item" style={{ width: '100%' }}>
              <LogOut size={18} />
              Log out
            </button>
          </div>
        </aside>

        {/* DRAWER BACKDROP OVERLAY */}
        {isSidebarOpen && (
          <div 
            className="sidebar-drawer-overlay" 
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* SHARED DYNAMIC CENTER AREA */}
        {children || <Outlet />}

      </div>
    </div>
  );
};

export default DashboardLayout;

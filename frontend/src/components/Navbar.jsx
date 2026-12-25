import React, { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Do not render the top navbar on dashboard layout pages since the left-side vertical sidebar handles navigation
  const hideNavbarOn = ['/dashboard', '/science', '/commerce', '/arts', '/career-switch', '/resume-analyzer', '/assessment-result'];
  if (hideNavbarOn.includes(location.pathname) || location.pathname.startsWith('/quiz/')) {
    return null;
  }

  return (
    <header className="navbar">
      <Link to="/"><h1>CAREER JINI</h1></Link>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/contact">Contact</Link>
        
        {user ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/career-switch">Career Switcher</Link>
            <Link to="/resume-analyzer">Resume Analyzer</Link>
            <button onClick={handleLogout} className="nav-button">Logout</button>
          </>
        ) : (
          <Link to="/login" className="nav-button">Login</Link>
        )}
      </nav>
    </header>
  );
};

export default Navbar;

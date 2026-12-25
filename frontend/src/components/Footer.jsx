import React from 'react';
import { useLocation } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const location = useLocation();
  const hideFooterOn = ['/dashboard', '/science', '/commerce', '/arts', '/career-switch', '/resume-analyzer', '/assessment-result'];

  if (hideFooterOn.includes(location.pathname) || location.pathname.startsWith('/quiz/')) {
    return null;
  }

  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} Career Jini | Helping Students Build Brighter Futures</p>
    </footer>
  );
};

export default Footer;

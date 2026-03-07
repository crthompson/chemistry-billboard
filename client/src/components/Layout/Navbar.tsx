import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar: React.FC = () => {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">Chemistry Billboard</Link>
        <ul className="navbar-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/archive">Archive</Link></li>
          <li><Link to="/quiz">Quiz</Link></li>
          <li><Link to="/drawing">Drawing</Link></li>
          <li><Link to="/admin">Admin</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

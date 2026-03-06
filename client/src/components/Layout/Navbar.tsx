import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar: React.FC = () => {
    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/">Chemistry Billboard</Link>
            </div>
            <ul className="navbar-links">
                <li>
                    <Link to="/current">Current Billboard</Link>
                </li>
                <li>
                    <Link to="/archive">Billboard Archive</Link>
                </li>
                <li>
                    <Link to="/quiz">Take a Quiz</Link>
                </li>
                <li>
                    <Link to="/drawing">Enter Drawing</Link>
                </li>
                <li>
                    <Link to="/admin">Admin</Link>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;
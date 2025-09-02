
import React from 'react';
import './Navbar.css';
import { Link } from 'react-router'; 

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="nav-logo">MyTodoApp</div>
      <div className="nav-links">
        <Link to="/" style={{ marginRight: '1rem' }}>Home</Link>
      <Link to="/about">About</Link>
      </div>
    </nav>
  );
};

export default Navbar;

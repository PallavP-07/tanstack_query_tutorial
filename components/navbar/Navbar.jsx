import React from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">Home</Link>
        <Link to="/cart" className="navbar-link">Cart</Link>
      </div>
    </nav>
  );
}

export default Navbar;

import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">U-Thinks</Link>
        <ul className="flex space-x-6">
          <li><Link to="/" className="hover:text-blue-200">Home</Link></li>
          <li><Link to="/courses" className="hover:text-blue-200">Courses</Link></li>
          <li><Link to="/login" className="hover:text-blue-200">Login</Link></li>
          <li><Link to="/register" className="hover:text-blue-200">Register</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

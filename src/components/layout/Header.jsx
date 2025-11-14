import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-blue-700 text-white">
      <div className="max-w-6xl mx-auto px-3 py-5">
        <div className="flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3">
            <h1 className="text-3xl font-bold">My Blog</h1>
          </Link>
          <nav>
            <ul className="flex space-x-6">
              <li><Link to="/" className="hover:text-blue-200 transition">Home (All Blogs)</Link></li>
              <li><Link to="/contact" className="hover:text-blue-200 transition">Contact</Link></li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
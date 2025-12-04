import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Header = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-blue-700 text-white">
      <div className="max-w-6xl mx-auto px-3 py-5">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            <h1 className="text-3xl font-bold">My Blog</h1>
          </Link>
          <nav>
            <ul className="flex space-x-6 items-center">
              <li>
                <Link to="/blogs" className="hover:text-blue-200 transition">
                  All Blogs
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-200 transition">
                  Contact
                </Link>
              </li>
              {isAuthenticated ? (
                <>
                  <li className="text-blue-200">
                    Welcome, {user?.username}!
                  </li>
                  <li>
                    <button
                      onClick={handleLogout}
                      className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition"
                    >
                      Logout
                    </button>
                  </li>
                </>
              ) : (
                <li>
                  <Link
                    to="/login"
                    className="bg-green-500 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition font-semibold"
                  >
                    Login
                  </Link>
                </li>
              )}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
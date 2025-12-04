import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LandingPage = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center px-4">
      <div className="flex flex-col items-center justify-center min-h-screen px-4 text-black">
        <div className="text-center max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Welcome to My Blog
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-800">
            Read and share stories and ideas among other readers and writers.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {!isAuthenticated ? (
              <>
                <Link
                  to="/login"
                  className="bg-black text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-600 transition duration-200 transform hover:scale-105"
                >
                  Login
                </Link>
                <Link
                  to="/blogs"
                  className="bg-black text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-600 transition duration-200 transform hover:scale-105"
                >
                  See Blog Posts
                </Link>
              </>
            ) : (
              <Link
                to="/blogs"
                className="bg-black text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-600 transition duration-200 transform hover:scale-105"
                >
                See Blog Posts
                </Link>
            )}
          </div>
        </div>


      </div>
    </div>
  );
};

export default LandingPage;
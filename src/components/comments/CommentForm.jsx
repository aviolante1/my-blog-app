import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const CommentForm = ({ onSubmit }) => {
  const { isAuthenticated, user } = useAuth();
  const [comment, setComment] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (comment.trim()) {
      onSubmit({ name: user.username, comment });
      setComment('');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-6 mb-8 text-center">
        <h3 className="text-2xl font-bold text-gray-800 mb-3">Want to Comment?</h3>
        <p className="text-gray-700 mb-4">
          Log in to share your thoughts.
        </p>
        <Link
          to="/login"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Login to Comment
        </Link>
      </div>
    );
  }

  // If user is logged in, show the comment form
  return (
    <div className="bg-white rounded-lg p-6 mb-8">
      <h3 className="text-2xl font-bold text-gray-800 mb-4">Post a Comment</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2">
            Posting as: <span className="text-blue-600">{user.username}</span>
          </label>
        </div>
        <div className="mb-4">
          <label htmlFor="comment" className="block text-gray-700 font-semibold mb-2">
            Message
          </label>
          <textarea
            id="comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows="4"
            className="w-full px-3 py-2 border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Write your message"
            required
          />
        </div>
        <button
          type="submit"
          className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-700 transition font-semibold"
        >
          Submit!
        </button>
      </form>
    </div>
  );
};

export default CommentForm;
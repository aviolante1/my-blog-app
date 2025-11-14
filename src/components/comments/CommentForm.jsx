import React, { useState } from 'react';

const CommentForm = ({ onSubmit }) => {
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() && comment.trim()) {
      onSubmit({ name, comment });
      setName('');
      setComment('');
    }
  };

  return (
    <div className="bg-white rounded-lg p-6 mb-8">
      <h3 className="text-2xl font-bold text-gray-800 mb-4">Post a Comment</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">
            Name
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 border border-gray-400 rounded-lg"
            placeholder="Enter your name"
          />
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
            className="w-full px-3 py-2 border border-gray-400 rounded-lg"
            placeholder="Write your message"
          />
        </div>
        <button
          type="submit"
          className="bg-red-500 text-white px-5 py-1 rounded-lg hover:bg-red-700 transition font-semibold"
        >
          Submit!
        </button>
      </form>
    </div>
  );
};

export default CommentForm;
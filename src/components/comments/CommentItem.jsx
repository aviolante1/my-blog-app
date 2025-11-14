import React from 'react';

const CommentItem = ({ name, email, body }) => {
  return (
    <div className="bg-gray-50 rounded-lg p-4 mb-4">
      <div className="flex items-center justify-between mb-2">
        <span className="font-semibold text-gray-800">{name}</span>
        <span className="text-sm text-gray-500">{email}</span>
      </div>
      <p className="text-gray-700">{body}</p>
    </div>
  );
};

export default CommentItem;
import React from 'react';
import CommentItem from './CommentItem';

const CommentsList = ({ comments }) => {
  return (
    <div className="bg-white rounded-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">
        Comments ({comments.length})
      </h3>
      {comments.length > 0 ? (
        comments.map((comment) => (
          <CommentItem
            key={comment.id}
            name={comment.name}
            email={comment.email}
            body={comment.body}
          />
        ))
      ) : (
        <p className="text-gray-500 text-center py-8">No comments.</p>
      )}
    </div>
  );
};

export default CommentsList;
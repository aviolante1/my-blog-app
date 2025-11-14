import React from 'react';

const BlogPost = ({ title, content, author, date }) => {
  return (
    <article className="bg-white rounded-lg p-7 mb-7">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">{title}</h2>
      <div className="flex items-center text-gray-600 text-sm mb-6 space-x-4">
        <span className="flex items-center">
          <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
          </svg>
          {author}
        </span>
        <span className="flex items-center">
          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
          </svg>
          {date}
        </span>
      </div>
      <p className="text-gray-700">{content}</p>
    </article>
  );
};

export default BlogPost;
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const BlogPostsPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching posts:', error);
        setError('Failed to load posts');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="max-w-4xl mx-auto px-4 py-8">Loading posts...</div>;
  }

  if (error) {
    return <div className="max-w-4xl mx-auto px-4 py-8 text-red-600">{error}</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">All posts</h1>
      <div className="space-y-6">
        {posts.map((post) => (
          <div key={post.id} className="bg-white rounded-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              <Link to={`/post/${post.id}`} className="hover:text-blue-600 transition">
                {post.title}
              </Link>
            </h2>
            <div className="flex items-center text-gray-600 text-sm mb-4 space-x-4">
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
                User {post.userId}
              </span>
            </div>
            <p className="text-gray-700 mb-4">{post.body.substring(0, 150)}...</p>
            <Link 
              to={`/post/${post.id}`}
              className="bg-red-500 text-white px-5 py-1 rounded-lg hover:bg-red-700 transition font-semibold"
            >
              Read More
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogPostsPage;
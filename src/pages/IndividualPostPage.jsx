import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import CommentForm from '../components/comments/CommentForm';
import CommentsList from '../components/comments/CommentsList';

const IndividualPostPage = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [comments, setComments] = useState([]);

  useEffect(() => {
    setLoading(true);

    Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/posts/${id}`).then(res => res.json()),
      fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`).then(res => res.json())
    ])
      .then(([postData, commentsData]) => {
        setPost(postData);
        setComments(commentsData);
        
        return fetch(`https://jsonplaceholder.typicode.com/users/${postData.userId}`);
      })
      .then(response => response.json())
      .then(userData => {
        setUser(userData);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
        setError('Failed to load post');
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="max-w-4xl mx-auto px-4 py-8">Loading post...</div>;
  }

  if (error) {
    return <div className="max-w-4xl mx-auto px-4 py-8 text-red-600">{error}</div>;
  }

  if (!post || !user) {
    return <div className="max-w-4xl mx-auto px-4 py-8">Post not found</div>;
  }

  const handleCommentSubmit = ({ name, comment }) => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        postId: id,
        name: name,
        email: `${name.toLowerCase().replace(/\s+/g, '')}@example.com`,
        body: comment
      })
    })
      .then(response => response.json())
      .then(data => {
        const newComment = {
          id: data.id || comments.length + 1,
          name: name,
          email: data.email,
          body: comment
        };
        setComments([...comments, newComment]);
      })
      .catch(error => {
        console.error('Error posting comment:', error);
        alert('Failed to post comment');
      });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link 
        to="/" 
        className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6 font-semibold"
      >
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Return to all blogs
      </Link>

      <article className="bg-white rounded-lg p-8 mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">{post.title}</h1>
        <div className="flex items-center text-gray-600 text-sm mb-6 space-x-4">
          <span className="flex items-center">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
            {user.name}
          </span>
          <span className="flex items-center">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
            {user.email}
          </span>
        </div>
        <p className="text-gray-700 leading-relaxed text-lg">
          {post.body}
        </p>
      </article>

      <CommentForm onSubmit={handleCommentSubmit} />
      <CommentsList comments={comments} />
    </div>
  );
};

export default IndividualPostPage;
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAuthors, getPostsByAuthorId } from '../../services/blogService.js';
import './authors.css';

export const AuthorsComponent = () => {
  const [authors, setAuthors] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Використання методу getAuthors для отримання списку авторів 
    getAuthors().then(setAuthors);
  }, []);

  return (
    <div className="authors-page">
      <h2>Authors page</h2>
      {authors.map(author => (
        <AuthorRow key={author.id} author={author} navigate={navigate} />
      ))}
    </div>
  );
};

const AuthorRow = ({ author, navigate }) => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    // Використання методу getPostsByAuthorId для отримання статей автора 
    getPostsByAuthorId(author.id).then(setPosts);
  }, [author.id]);

  return (
    <div className="author-row">
      <div className="author-card">
        <div className="author-avatar"></div>
        <div className="author-details">
          <p className="author-name">{author.name}</p>
          <p className="author-meta">{author.email}</p>
          <p className="author-meta">{author.phone}</p>
        </div>
      </div>
      
      <div className="posts-scroll-container">
        {posts.map(post => (
          <div key={post.id} className="post-mini-card">
            <p className="post-title-preview">{post.title.substring(0, 15)}...</p>
            {/* Кнопка open для переходу на статтю за адресою /posts/:postId  */}
            <button className="open-btn" onClick={() => navigate(`/posts/${post.id}`)}>
              open
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
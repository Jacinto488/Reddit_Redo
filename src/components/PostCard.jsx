// PostCard.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import './PostCard.css';

export const PostCard = ({ post }) => {
  const { title, author, score, id, preview, url, post_hint } = post;

  let imageUrl = null;
  if (preview?.images?.[0]?.source?.url) {
    imageUrl = preview.images[0].source.url.replace(/&amp;/g, '&');
  } else if (post_hint === 'image' && url) {
    imageUrl = url;
  }

  return (
    <div className="post-card fade-in">
      {imageUrl ? (
        <img src={imageUrl} alt="thumbnail" className="thumbnail" style={{ maxWidth: '100%', height: 'auto' }} />
      ) : (
        <div className="no-image" style={{ textAlign: 'center', padding: '20px', color: '#888', border: '1px dashed #ccc' }}>No image available</div>
      )}
      <Link to={`/post/${id}`}>
        <h2 className="post-title">{title}</h2>
      </Link>
      <div className="post-meta">
        <span className="author">{author}</span>
        <span className="score">▲ {score}</span>
      </div>
    </div>
  );
};
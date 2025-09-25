import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { loadComments } from '../store/postsSlice';
import './PostDetail.css';

export default function PostDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const post = useSelector(state => state.posts.items.find(p => p.id === id));
  const comments = useSelector(state => state.posts.comments);

  useEffect(() => {
    if (post) dispatch(loadComments(post.permalink));
  }, [dispatch, post]);

  if (!post) return <p className="post-detail">Post not found.</p>;

  const { title, author, score, preview, url, post_hint } = post;

  let imageUrl = null;
  if (preview?.images?.[0]?.source?.url) {
    imageUrl = preview.images[0].source.url.replace(/&amp;/g, '&');
  } else if (post_hint === 'image' && url) {
    imageUrl = url;
  }

  return (
    <div className="post-detail">
      {/* Home button */}
      <div className="home-button">
        <Link to="/">← Home</Link>
      </div>

      <h1>{title}</h1>
      {imageUrl ? (
        <img src={imageUrl} alt="post" />
      ) : (
        <div className="no-image">No image available</div>
      )}
      <p>Author: {author}</p>
      <p>Score: ▲ {score}</p>

      <h2>Comments</h2>
      {comments.length > 0 ? (
        <ul className="comments">
          {comments.map(comment => (
            <li key={comment.id} className="comment">
              <p><strong>{comment.author}</strong></p>
              <p>{comment.body}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p>No comments available.</p>
      )}
    </div>
  );
}

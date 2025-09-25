// PostList.jsx

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loadPosts } from '../store/postsSlice';
import { motion } from 'framer-motion';
import { PostCard } from './PostCard';

export default function PostList() {
  const dispatch = useDispatch();
  const posts = useSelector(state => state.posts.items);
  const status = useSelector(state => state.posts.status);

  useEffect(() => { dispatch(loadPosts()); }, [dispatch]);

  if (status === 'loading') return <p>Loading...</p>;
  if (status === 'failed') return <p>Error loading posts.</p>;

  return (
    <div className="post-list">
      {posts.map(post => (
        <motion.div key={post.id} whileHover={{ scale: 1.02 }} className="post">
          <PostCard post={post} />
        </motion.div>
      ))}
    </div>
  );
}
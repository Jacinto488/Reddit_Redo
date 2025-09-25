import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { searchPosts } from '../store/postsSlice';
import './searchBar.css';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() !== '') {
      dispatch(searchPosts(query));
      setQuery('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="searchbar-form">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search Reddit..."
        className="searchbar-input"
      />
      <button type="submit" className="searchbar-button">
        Search
      </button>
    </form>
  );
}
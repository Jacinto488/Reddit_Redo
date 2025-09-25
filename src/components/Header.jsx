// Header.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <h1>
        <Link to="/">Reddit Redo</Link>
      </h1>
    </header>
  );
}

import React from 'react';

function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <div className="search-banner">
      <h1>Campus Placement Portal</h1>
      <p style={{ marginBottom: '20px', color: '#e0e7ff' }}>
        Discover and apply to the latest openings curated just for you.
      </p>
        <input
          type="text"
          className="search-input"
          placeholder="Search by job title or company name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
  );
}

export default SearchBar;
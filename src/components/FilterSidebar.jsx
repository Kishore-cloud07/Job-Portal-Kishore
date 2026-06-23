import React from 'react';

function FilterSidebar({ 
  selectedRole, 
  setSelectedRole, 
  selectedLocation, 
  setSelectedLocation, 
  bookmarkedJobs = [], 
  onRemoveBookmark 
}) {
  const roles = ["All", "Frontend", "Backend", "Fullstack", "UI/UX"];
  const locations = ["All", "Remote", "New York, NY", "San Francisco, CA"];

  return (
    <div className="filter-sidebar">
      <h3 style={{ margin: '0 0 15px 0', borderBottom: '2px solid #f3f4f6', paddingBottom: '5px' }}>Filters</h3>
      
      <div className="filter-group">
        <label>Job Role</label>
        <select className="filter-select" value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)}>
          {roles.map(r => <option key={r} value={r}>{r}</option>)}
        </select>
      </div>

      <div className="filter-group" style={{ marginBottom: '30px' }}>
        <label>Location</label>
        <select className="filter-select" value={selectedLocation} onChange={(e) => setSelectedLocation(e.target.value)}>
          {locations.map(l => <option key={l} value={l}>{l}</option>)}
        </select>
      </div>

      {/* Bookmarks Display Section */}
      <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '20px' }}>
        <h3 style={{ margin: '0 0 10px 0', fontSize: '16px', color: '#1f2937' }}>Saved Jobs ({bookmarkedJobs.length})</h3>
        {bookmarkedJobs.length === 0 ? (
          <p style={{ fontSize: '13px', color: '#9ca3af', margin: 0, fontStyle: 'italic' }}>No bookmarks saved yet.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {bookmarkedJobs.map(job => (
              <div 
                key={job.id} 
                style={{
                  backgroundColor: '#f9fafb',
                  padding: '10px',
                  borderRadius: '6px',
                  border: '1px solid #e5e7eb',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>{job.title}</div>
                  <div style={{ fontSize: '11px', color: '#6b7280' }}>{job.company}</div>
                </div>
                <button 
                  onClick={() => onRemoveBookmark(job.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#ef4444',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: 'bold'
                  }}
                  title="Remove Bookmark"
                >
                  &times;
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default FilterSidebar;
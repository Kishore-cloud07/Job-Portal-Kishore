import React from 'react';

function JobCard({ job, onViewDetails, onToggleBookmark, isBookmarked }) {
  if (!job) return null;

  return (
    <div className="job-card">
      <div className="job-header">
        <div>
          <h3 className="job-title">{job.title}</h3>
          <p className="job-company">{job.company}</p>
        </div>
        <span className="job-badge">{job.type}</span>
      </div>
      
      <div className="job-details-grid">
        <div>📍 {job.location}</div>
        <div>💼 {job.role}</div>
        <div>💰 {job.salary}</div>
        <div>📅 {job.postedDate}</div>
      </div>

      <p className="job-description">{job.description}</p>
      
      <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
        <button 
          style={{
            padding: '8px 16px',
            backgroundColor: '#eff6ff',
            color: '#2563eb',
            border: '1px solid #bfdbfe',
            borderRadius: '6px',
            fontWeight: '600',
            cursor: 'pointer',
            fontSize: '13px'
          }}
          onClick={onViewDetails}
        >
          View Details & Requirements →
        </button>

        {/* Bookmark Button */}
        <button 
          style={{
            padding: '8px 16px',
            backgroundColor: isBookmarked ? '#fef3c7' : '#f3f4f6',
            color: isBookmarked ? '#d97706' : '#4b5563',
            border: isBookmarked ? '1px solid #fde68a' : '1px solid #e5e7eb',
            borderRadius: '6px',
            fontWeight: '600',
            cursor: 'pointer',
            fontSize: '13px'
          }}
          onClick={onToggleBookmark}
        >
          {isBookmarked ? '⭐ Bookmarked' : '🔖 Bookmark'}
        </button>
      </div>
    </div>
  );
}

export default JobCard;
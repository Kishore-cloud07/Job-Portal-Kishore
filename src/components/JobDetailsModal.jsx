import React from 'react';

function JobDetailsModal({ job, onClose }) {
  if (!job) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 2000,
      }}
      onClick={onClose}
    >
      <div 
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '12px',
          width: '90%',
          maxWidth: '550px',
          padding: '30px',
          position: 'relative',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.25)',
          textAlign: 'left',
          boxSizing: 'border-box'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button Button positioned elegantly on top right */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '15px',
            right: '20px',
            background: 'none',
            border: 'none',
            fontSize: '28px',
            fontWeight: '300',
            color: '#9ca3af',
            cursor: 'pointer',
            lineHeight: '1'
          }}
        >
          &times;
        </button>
        
        {/* Title Details */}
        <h2 style={{ margin: '0 0 6px 0', fontSize: '24px', color: '#1f2937' }}>
          {job.title}
        </h2>
        <p style={{ margin: '0 0 20px 0', color: '#2563eb', fontWeight: '600', fontSize: '16px' }}>
          {job.company}
        </p>
        
        {/* Metadata Badges Inline Layout */}
        <div style={{ display: 'flex', gap: '20px', fontSize: '14px', color: '#4b5563', marginBottom: '20px' }}>
          <span>📍 {job.location}</span>
          <span>💰 {job.salary}</span>
        </div>

        {/* Body Segment */}
        <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '15px', marginBottom: '20px' }}>
          <h4 style={{ margin: '0 0 8px 0', color: '#374151', fontSize: '16px' }}>About the Role</h4>
          <p style={{ color: '#4b5563', fontSize: '14px', lineHeight: '1.6', margin: 0 }}>
            {job.description}
          </p>
        </div>

        {/* Requirements Bulleting */}
        <h4 style={{ margin: '0 0 10px 0', color: '#374151', fontSize: '16px' }}>Requirements</h4>
        <ul style={{ paddingLeft: '20px', margin: 0, color: '#4b5563', fontSize: '14px', lineHeight: '1.7' }}>
          {job.requirements && job.requirements.map((req, index) => (
            <li key={index}>{req}</li>
          ))}
        </ul>
        
        {/* Submission Action Call Button */}
        <button 
          style={{
            marginTop: '30px',
            width: '100%',
            padding: '12px',
            backgroundColor: '#2563eb',
            color: '#ffffff',
            border: 'none',
            borderRadius: '8px',
            fontWeight: '600',
            fontSize: '15px',
            cursor: 'pointer',
            transition: 'background-color 0.2s'
          }}
          onClick={() => alert(`Redirecting application context for ${job.title} at ${job.company}!`)}
        >
          Apply Now
        </button>
      </div>
    </div>
  );
}

export default JobDetailsModal;
import React from 'react';

function Navbar() {
  return (
    <nav 
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '15px 30px',
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e5e7eb',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
      }}
    >
      {/* Brand Logo */}
      <div style={{ fontSize: '20px', fontWeight: '800', color: '#1e40af', letterSpacing: '0.5px' }}>
        PORTALX
      </div>

      {/* Navigation Links with Proper Flex Spacing */}
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <a 
          href="#dashboard" 
          style={{ 
            textDecoration: 'none', 
            color: '#2563eb', 
            fontWeight: '600',
            fontSize: '14px'
          }}
        >
          Dashboard
        </a>
        <a 
          href="#saved" 
          style={{ 
            textDecoration: 'none', 
            color: '#4b5563', 
            fontWeight: '500',
            fontSize: '14px',
            padding: '6px 12px',
            backgroundColor: '#f3f4f6',
            borderRadius: '6px'
          }}
        >
          Saved Jobs
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
import React from 'react';

export default function Tasks() {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <header style={{ 
        background: '#fff', 
        padding: '20px 30px',
        borderBottom: '1px solid #e5e7eb',
      }}>
        <h1 style={{ margin: 0, fontSize: 24, color: '#1f2937' }}>Tasks</h1>
        <p style={{ margin: '4px 0 0 0', color: '#6b7280', fontSize: 14 }}>Manage your tasks and to-do items</p>
      </header>

      <div style={{ padding: 30, flex: 1, overflow: 'auto' }}>
        <div style={{ 
          background: '#fff',
          borderRadius: 12,
          padding: 40,
          textAlign: 'center',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: 48, marginBottom: 20 }}>📋</div>
          <h2 style={{ color: '#1f2937', marginBottom: 10 }}>Tasks Feature</h2>
          <p style={{ color: '#6b7280' }}>Your task management interface will appear here</p>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';

export default function ActivityLogs() {
  // Mock activity data
  const [activities] = useState([
    { id: 1, user: 'John Doe', action: 'Created applicant', target: 'Sarah Johnson', timestamp: new Date(Date.now() - 3600000), type: 'create' },
    { id: 2, user: 'Jane Smith', action: 'Updated status', target: 'Michael Brown', timestamp: new Date(Date.now() - 7200000), type: 'update' },
    { id: 3, user: 'John Doe', action: 'Deleted applicant', target: 'Robert Wilson', timestamp: new Date(Date.now() - 10800000), type: 'delete' },
    { id: 4, user: 'Admin', action: 'Exported data', target: 'CSV Report', timestamp: new Date(Date.now() - 14400000), type: 'export' },
    { id: 5, user: 'Jane Smith', action: 'Added comment', target: 'Emily Davis', timestamp: new Date(Date.now() - 18000000), type: 'comment' },
    { id: 6, user: 'John Doe', action: 'Updated profile', target: 'Profile Settings', timestamp: new Date(Date.now() - 21600000), type: 'update' },
    { id: 7, user: 'System', action: 'Backup completed', target: 'Database', timestamp: new Date(Date.now() - 25200000), type: 'system' },
    { id: 8, user: 'Jane Smith', action: 'Scheduled interview', target: 'David Miller', timestamp: new Date(Date.now() - 28800000), type: 'create' },
  ]);

  const [filterType, setFilterType] = useState('all');

  const filteredActivities = filterType === 'all' 
    ? activities 
    : activities.filter(a => a.type === filterType);

  function getIcon(type) {
    const icons = {
      create: '➕',
      update: '✏️',
      delete: '🗑️',
      export: '📊',
      comment: '💬',
      system: '⚙️'
    };
    return icons[type] || '📝';
  }

  function getColor(type) {
    const colors = {
      create: '#10b981',
      update: '#3b82f6',
      delete: '#ef4444',
      export: '#f59e0b',
      comment: '#8b5cf6',
      system: '#6b7280'
    };
    return colors[type] || '#6b7280';
  }

  function formatTime(date) {
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: '#f8f9fa' }}>
      <header style={{ 
        background: '#fff', 
        padding: '24px 32px',
        borderBottom: '1px solid #e5e7eb',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 28, color: '#1f2937', fontWeight: 700 }}>Activity Logs</h1>
          <p style={{ margin: '6px 0 0 0', color: '#6b7280', fontSize: 14 }}>Track all system activities and changes</p>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            style={{
              padding: '12px 16px',
              border: '2px solid #e5e7eb',
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 600,
              color: '#1f2937',
              cursor: 'pointer',
              outline: 'none',
              background: '#fff'
            }}
          >
            <option value="all">All Activities</option>
            <option value="create">Create</option>
            <option value="update">Update</option>
            <option value="delete">Delete</option>
            <option value="export">Export</option>
            <option value="comment">Comment</option>
            <option value="system">System</option>
          </select>
        </div>
      </header>

      <div style={{ padding: 32, flex: 1, overflow: 'auto' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          {/* Timeline */}
          <div style={{ position: 'relative', paddingLeft: 40 }}>
            {/* Timeline line */}
            <div style={{
              position: 'absolute',
              left: 20,
              top: 0,
              bottom: 0,
              width: 2,
              background: '#e5e7eb'
            }}></div>

            {filteredActivities.map((activity, idx) => (
              <div key={activity.id} style={{ position: 'relative', marginBottom: 24 }}>
                {/* Timeline dot */}
                <div style={{
                  position: 'absolute',
                  left: -29,
                  top: 12,
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  background: getColor(activity.type),
                  border: '3px solid #fff',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 10
                }}>
                  {getIcon(activity.type)}
                </div>

                {/* Activity card */}
                <div style={{
                  background: '#fff',
                  borderRadius: 12,
                  padding: 20,
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateX(4px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateX(0)';
                  e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
                }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 8 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 15, fontWeight: 700, color: '#1f2937', marginBottom: 4 }}>
                        <span style={{ color: '#667eea' }}>{activity.user}</span> {activity.action}
                      </div>
                      <div style={{ fontSize: 14, color: '#6b7280' }}>
                        Target: <strong>{activity.target}</strong>
                      </div>
                    </div>
                    <div style={{ 
                      padding: '4px 12px',
                      borderRadius: 12,
                      background: `${getColor(activity.type)}20`,
                      color: getColor(activity.type),
                      fontSize: 12,
                      fontWeight: 700,
                      textTransform: 'capitalize'
                    }}>
                      {activity.type}
                    </div>
                  </div>
                  <div style={{ fontSize: 13, color: '#9ca3af', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span>🕐</span>
                    {formatTime(activity.timestamp)}
                    <span style={{ marginLeft: 8, color: '#cbd5e1' }}>•</span>
                    <span style={{ marginLeft: 8 }}>{activity.timestamp.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredActivities.length === 0 && (
            <div style={{
              background: '#fff',
              borderRadius: 12,
              padding: 60,
              textAlign: 'center',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
            }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>📋</div>
              <h3 style={{ color: '#1f2937', marginBottom: 8 }}>No activities found</h3>
              <p style={{ color: '#6b7280' }}>Try adjusting your filter to see more results</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';

export default function Profile() {
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'HR Manager',
    phone: '+1 234 567 8900',
    department: 'Human Resources',
    bio: 'Experienced HR professional with 5+ years in talent acquisition.',
    avatar: ''
  });
  
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);

  function handleSave() {
    setUser(editedUser);
    setIsEditing(false);
    // TODO: Save to backend
  }

  function handleCancel() {
    setEditedUser(user);
    setIsEditing(false);
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: '#f8f9fa' }}>
      <header style={{ 
        background: '#fff', 
        padding: '24px 32px',
        borderBottom: '1px solid #e5e7eb'
      }}>
        <h1 style={{ margin: 0, fontSize: 28, color: '#1f2937', fontWeight: 700 }}>User Profile</h1>
        <p style={{ margin: '6px 0 0 0', color: '#6b7280', fontSize: 14 }}>Manage your personal information</p>
      </header>

      <div style={{ padding: 32, flex: 1, overflow: 'auto' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          {/* Profile Card */}
          <div style={{ 
            background: '#fff',
            borderRadius: 12,
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            overflow: 'hidden',
            marginBottom: 24
          }}>
            {/* Header Section */}
            <div style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              padding: 40,
              position: 'relative'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                <div style={{ 
                  width: 120,
                  height: 120,
                  borderRadius: '50%',
                  background: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 48,
                  fontWeight: 700,
                  color: '#667eea',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.2)'
                }}>
                  {user.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div style={{ flex: 1, color: '#fff' }}>
                  <h2 style={{ margin: 0, fontSize: 32, fontWeight: 700 }}>{user.name}</h2>
                  <p style={{ margin: '8px 0 0 0', fontSize: 18, opacity: 0.95 }}>{user.role}</p>
                  <p style={{ margin: '4px 0 0 0', fontSize: 14, opacity: 0.9 }}>{user.email}</p>
                </div>
                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    style={{
                      padding: '12px 24px',
                      background: 'rgba(255,255,255,0.2)',
                      backdropFilter: 'blur(10px)',
                      border: '2px solid rgba(255,255,255,0.3)',
                      borderRadius: 10,
                      color: '#fff',
                      fontSize: 14,
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.3)'}
                    onMouseLeave={(e) => e.target.style.background = 'rgba(255,255,255,0.2)'}
                  >
                    ✏️ Edit Profile
                  </button>
                )}
              </div>
            </div>

            {/* Details Section */}
            <div style={{ padding: 32 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                <ProfileField
                  label="Full Name"
                  value={isEditing ? editedUser.name : user.name}
                  isEditing={isEditing}
                  onChange={(value) => setEditedUser({...editedUser, name: value})}
                  icon="👤"
                />
                <ProfileField
                  label="Email Address"
                  value={isEditing ? editedUser.email : user.email}
                  isEditing={isEditing}
                  onChange={(value) => setEditedUser({...editedUser, email: value})}
                  icon="📧"
                />
                <ProfileField
                  label="Phone Number"
                  value={isEditing ? editedUser.phone : user.phone}
                  isEditing={isEditing}
                  onChange={(value) => setEditedUser({...editedUser, phone: value})}
                  icon="📱"
                />
                <ProfileField
                  label="Department"
                  value={isEditing ? editedUser.department : user.department}
                  isEditing={isEditing}
                  onChange={(value) => setEditedUser({...editedUser, department: value})}
                  icon="🏢"
                />
              </div>

              <div style={{ marginTop: 24 }}>
                <label style={{ 
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: 14,
                  fontWeight: 600,
                  color: '#374151',
                  marginBottom: 8
                }}>
                  <span style={{ fontSize: 20 }}>📝</span>
                  Bio
                </label>
                {isEditing ? (
                  <textarea
                    value={editedUser.bio}
                    onChange={(e) => setEditedUser({...editedUser, bio: e.target.value})}
                    rows={4}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      border: '2px solid #e5e7eb',
                      borderRadius: 10,
                      fontSize: 14,
                      boxSizing: 'border-box',
                      resize: 'vertical',
                      fontFamily: 'inherit',
                      outline: 'none'
                    }}
                  />
                ) : (
                  <p style={{ 
                    margin: 0,
                    padding: '12px 16px',
                    background: '#f9fafb',
                    borderRadius: 10,
                    color: '#6b7280',
                    fontSize: 14,
                    lineHeight: 1.6
                  }}>
                    {user.bio}
                  </p>
                )}
              </div>

              {isEditing && (
                <div style={{ 
                  marginTop: 32,
                  display: 'flex',
                  gap: 12,
                  justifyContent: 'flex-end'
                }}>
                  <button
                    onClick={handleCancel}
                    style={{
                      padding: '12px 24px',
                      background: '#f3f4f6',
                      border: 'none',
                      borderRadius: 10,
                      fontSize: 14,
                      fontWeight: 600,
                      color: '#6b7280',
                      cursor: 'pointer',
                      transition: 'background 0.2s'
                    }}
                    onMouseEnter={(e) => e.target.style.background = '#e5e7eb'}
                    onMouseLeave={(e) => e.target.style.background = '#f3f4f6'}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    style={{
                      padding: '12px 24px',
                      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                      border: 'none',
                      borderRadius: 10,
                      fontSize: 14,
                      fontWeight: 600,
                      color: '#fff',
                      cursor: 'pointer',
                      boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)',
                      transition: 'transform 0.2s'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                    onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                  >
                    Save Changes
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Activity Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            <StatCard title="Applications Reviewed" value="156" icon="📊" color="#3b82f6" />
            <StatCard title="Interviews Scheduled" value="42" icon="📅" color="#10b981" />
            <StatCard title="Hires Completed" value="18" icon="✅" color="#8b5cf6" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ProfileField({ label, value, isEditing, onChange, icon }) {
  return (
    <div>
      <label style={{ 
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        fontSize: 14,
        fontWeight: 600,
        color: '#374151',
        marginBottom: 8
      }}>
        <span style={{ fontSize: 20 }}>{icon}</span>
        {label}
      </label>
      {isEditing ? (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{
            width: '100%',
            padding: '12px 16px',
            border: '2px solid #e5e7eb',
            borderRadius: 10,
            fontSize: 14,
            boxSizing: 'border-box',
            outline: 'none',
            transition: 'border 0.2s'
          }}
          onFocus={(e) => e.target.style.borderColor = '#667eea'}
          onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
        />
      ) : (
        <div style={{ 
          padding: '12px 16px',
          background: '#f9fafb',
          borderRadius: 10,
          color: '#1f2937',
          fontSize: 14,
          fontWeight: 500
        }}>
          {value}
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div style={{ 
      background: '#fff',
      borderRadius: 12,
      padding: 20,
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      textAlign: 'center'
    }}>
      <div style={{ fontSize: 40, marginBottom: 8 }}>{icon}</div>
      <div style={{ fontSize: 28, fontWeight: 700, color: color, marginBottom: 4 }}>{value}</div>
      <div style={{ fontSize: 13, color: '#6b7280', fontWeight: 600 }}>{title}</div>
    </div>
  );
}

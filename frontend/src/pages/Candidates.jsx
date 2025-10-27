import React, { useState, useEffect } from 'react';

export default function Candidates() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [showModal, setShowModal] = useState(false);
  
  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterJob, setFilterJob] = useState('all');
  const [viewMode, setViewMode] = useState('grid'); // grid or list
  
  // Bulk operations
  const [selectedCandidates, setSelectedCandidates] = useState([]);

  useEffect(() => {
    loadCandidates();
  }, []);

  async function loadCandidates() {
    setLoading(true);
    // Mock data
    setTimeout(() => {
      setCandidates([
        {
          _id: '1',
          name: 'Sarah Johnson',
          email: 'sarah.j@email.com',
          phone: '+1 234 567 8900',
          position: 'Senior Full Stack Developer',
          status: 'interview',
          experience: '6 years',
          skills: ['React', 'Node.js', 'TypeScript', 'AWS'],
          resume: 'sarah_johnson_resume.pdf',
          coverLetter: 'I am excited to apply...',
          appliedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
          rating: 4.5,
          stage: 'Technical Interview',
          notes: 'Strong technical skills, good communication',
          source: 'LinkedIn',
          location: 'San Francisco, CA'
        },
        {
          _id: '2',
          name: 'Michael Chen',
          email: 'michael.c@email.com',
          phone: '+1 234 567 8901',
          position: 'Product Manager',
          status: 'screening',
          experience: '4 years',
          skills: ['Product Strategy', 'Agile', 'Data Analysis', 'Jira'],
          resume: 'michael_chen_resume.pdf',
          coverLetter: 'With my experience in...',
          appliedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
          rating: 4.0,
          stage: 'Phone Screen',
          notes: 'Great product thinking',
          source: 'Company Website',
          location: 'Remote'
        },
        {
          _id: '3',
          name: 'Emily Rodriguez',
          email: 'emily.r@email.com',
          phone: '+1 234 567 8902',
          position: 'UX Designer',
          status: 'offer',
          experience: '3 years',
          skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
          resume: 'emily_rodriguez_resume.pdf',
          coverLetter: 'As a passionate UX designer...',
          appliedDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
          rating: 4.8,
          stage: 'Offer Extended',
          notes: 'Excellent portfolio, creative thinker',
          source: 'Referral',
          location: 'New York, NY'
        },
        {
          _id: '4',
          name: 'David Kim',
          email: 'david.k@email.com',
          phone: '+1 234 567 8903',
          position: 'Senior Full Stack Developer',
          status: 'rejected',
          experience: '2 years',
          skills: ['JavaScript', 'React', 'MongoDB'],
          resume: 'david_kim_resume.pdf',
          appliedDate: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
          rating: 2.5,
          stage: 'Not Selected',
          notes: 'Lacks required experience',
          source: 'Indeed',
          location: 'Austin, TX'
        }
      ]);
      setLoading(false);
    }, 500);
  }

  function updateCandidateStatus(id, newStatus) {
    setCandidates(candidates.map(c => c._id === id ? { ...c, status: newStatus } : c));
  }

  function toggleSelectCandidate(id) {
    setSelectedCandidates(prev =>
      prev.includes(id) ? prev.filter(cId => cId !== id) : [...prev, id]
    );
  }

  function bulkUpdateStatus(newStatus) {
    setCandidates(candidates.map(c =>
      selectedCandidates.includes(c._id) ? { ...c, status: newStatus } : c
    ));
    setSelectedCandidates([]);
  }

  function bulkDelete() {
    if (confirm(`Delete ${selectedCandidates.length} candidates?`)) {
      setCandidates(candidates.filter(c => !selectedCandidates.includes(c._id)));
      setSelectedCandidates([]);
    }
  }

  // Filtering
  const filteredCandidates = candidates.filter(candidate => {
    const matchesSearch = searchQuery === '' ||
      candidate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      candidate.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      candidate.position.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || candidate.status === filterStatus;
    const matchesJob = filterJob === 'all' || candidate.position === filterJob;
    return matchesSearch && matchesStatus && matchesJob;
  });

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: '#f8f9fa' }}>
      {/* Header */}
      <header style={{
        background: '#fff',
        padding: '24px 32px',
        borderBottom: '1px solid #e5e7eb'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 28, color: '#1f2937', fontWeight: 700 }}>Candidates</h1>
            <p style={{ margin: '6px 0 0 0', color: '#6b7280', fontSize: 14 }}>
              {filteredCandidates.length} candidates • {selectedCandidates.length} selected
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button
              onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
              style={{
                padding: '10px 18px',
                background: '#f3f4f6',
                border: 'none',
                borderRadius: 8,
                cursor: 'pointer',
                fontWeight: 600
              }}
            >
              {viewMode === 'grid' ? '📋 List' : '🔲 Grid'}
            </button>
            <button
              style={{
                padding: '10px 18px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: '#fff',
                border: 'none',
                borderRadius: 8,
                cursor: 'pointer',
                fontWeight: 600
              }}
            >
              ➕ Add Candidate
            </button>
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedCandidates.length > 0 && (
          <div style={{
            padding: '12px 16px',
            background: '#eff6ff',
            borderRadius: 10,
            display: 'flex',
            gap: 12,
            alignItems: 'center'
          }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: '#1e40af' }}>
              {selectedCandidates.length} selected
            </span>
            <button onClick={() => bulkUpdateStatus('interview')} style={bulkButtonStyle}>Move to Interview</button>
            <button onClick={() => bulkUpdateStatus('offer')} style={bulkButtonStyle}>Move to Offer</button>
            <button onClick={() => bulkUpdateStatus('rejected')} style={bulkButtonStyle}>Reject</button>
            <button onClick={bulkDelete} style={{ ...bulkButtonStyle, background: '#fee2e2', color: '#991b1b' }}>Delete</button>
            <button onClick={() => setSelectedCandidates([])} style={bulkButtonStyle}>Clear</button>
          </div>
        )}
      </header>

      <div style={{ padding: 32, flex: 1, overflow: 'auto' }}>
        {/* Filters */}
        <div style={{
          background: '#fff',
          borderRadius: 12,
          padding: '20px 24px',
          marginBottom: 24,
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          display: 'flex',
          gap: 16,
          alignItems: 'center',
          flexWrap: 'wrap'
        }}>
          <div style={{ flex: 1, minWidth: 250 }}>
            <input
              type="text"
              placeholder="Search candidates by name, email, or position..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '2px solid #e5e7eb',
                borderRadius: 10,
                fontSize: 14,
                outline: 'none'
              }}
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            style={selectStyle}
          >
            <option value="all">All Status</option>
            <option value="applied">Applied</option>
            <option value="screening">Screening</option>
            <option value="interview">Interview</option>
            <option value="offer">Offer</option>
            <option value="hired">Hired</option>
            <option value="rejected">Rejected</option>
          </select>
          <select
            value={filterJob}
            onChange={(e) => setFilterJob(e.target.value)}
            style={selectStyle}
          >
            <option value="all">All Positions</option>
            <option value="Senior Full Stack Developer">Senior Full Stack Developer</option>
            <option value="Product Manager">Product Manager</option>
            <option value="UX Designer">UX Designer</option>
          </select>
        </div>

        {/* Candidates Display */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: 60, color: '#6b7280' }}>Loading candidates...</div>
        ) : filteredCandidates.length === 0 ? (
          <div style={{
            background: '#fff',
            borderRadius: 12,
            padding: 60,
            textAlign: 'center',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>👤</div>
            <h3 style={{ color: '#1f2937', marginBottom: 8 }}>No candidates found</h3>
            <p style={{ color: '#6b7280' }}>Try adjusting your filters</p>
          </div>
        ) : viewMode === 'grid' ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20 }}>
            {filteredCandidates.map(candidate => (
              <CandidateCard
                key={candidate._id}
                candidate={candidate}
                isSelected={selectedCandidates.includes(candidate._id)}
                onSelect={toggleSelectCandidate}
                onView={setSelectedCandidate}
                onUpdateStatus={updateCandidateStatus}
              />
            ))}
          </div>
        ) : (
          <CandidateList
            candidates={filteredCandidates}
            selectedCandidates={selectedCandidates}
            onSelect={toggleSelectCandidate}
            onView={setSelectedCandidate}
            onUpdateStatus={updateCandidateStatus}
          />
        )}
      </div>

      {/* Candidate Profile Modal */}
      {selectedCandidate && (
        <Modal onClose={() => setSelectedCandidate(null)} large>
          <CandidateProfile 
            candidate={selectedCandidate} 
            onClose={() => setSelectedCandidate(null)}
            onUpdateStatus={updateCandidateStatus}
          />
        </Modal>
      )}
    </div>
  );
}

function CandidateCard({ candidate, isSelected, onSelect, onView, onUpdateStatus }) {
  const statusConfig = {
    applied: { bg: '#e0e7ff', text: '#3730a3', label: 'Applied' },
    screening: { bg: '#fef3c7', text: '#92400e', label: 'Screening' },
    interview: { bg: '#dbeafe', text: '#1e40af', label: 'Interview' },
    offer: { bg: '#d1fae5', text: '#065f46', label: 'Offer' },
    hired: { bg: '#dcfce7', text: '#166534', label: 'Hired' },
    rejected: { bg: '#fee2e2', text: '#991b1b', label: 'Rejected' }
  };

  const config = statusConfig[candidate.status] || statusConfig.applied;

  return (
    <div style={{
      background: '#fff',
      borderRadius: 12,
      padding: 20,
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      transition: 'all 0.2s',
      border: `2px solid ${isSelected ? '#667eea' : 'transparent'}`,
      cursor: 'pointer'
    }}
    onClick={() => onView(candidate)}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 12 }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flex: 1 }}>
          <input
            type="checkbox"
            checked={isSelected}
            onChange={(e) => { e.stopPropagation(); onSelect(candidate._id); }}
            style={{ width: 18, height: 18, cursor: 'pointer' }}
          />
          <div style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontSize: 20,
            fontWeight: 700
          }}>
            {candidate.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <h4 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: '#1f2937' }}>{candidate.name}</h4>
            <p style={{ margin: '2px 0 0 0', fontSize: 13, color: '#6b7280' }}>{candidate.position}</p>
          </div>
        </div>
        <span style={{
          padding: '4px 12px',
          borderRadius: 12,
          fontSize: 11,
          fontWeight: 700,
          background: config.bg,
          color: config.text
        }}>
          {config.label}
        </span>
      </div>

      <div style={{ fontSize: 13, color: '#6b7280', marginBottom: 12 }}>
        <div style={{ marginBottom: 4 }}>📧 {candidate.email}</div>
        <div style={{ marginBottom: 4 }}>📍 {candidate.location}</div>
        <div>⭐ Rating: {candidate.rating}/5</div>
      </div>

      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
        {candidate.skills.slice(0, 3).map(skill => (
          <span key={skill} style={{
            padding: '4px 10px',
            background: '#f3f4f6',
            borderRadius: 6,
            fontSize: 11,
            fontWeight: 600,
            color: '#4b5563'
          }}>{skill}</span>
        ))}
        {candidate.skills.length > 3 && (
          <span style={{ fontSize: 11, color: '#9ca3af', fontWeight: 600 }}>+{candidate.skills.length - 3} more</span>
        )}
      </div>

      <div style={{ fontSize: 12, color: '#9ca3af', paddingTop: 12, borderTop: '1px solid #f3f4f6' }}>
        Applied {Math.floor((Date.now() - candidate.appliedDate) / (24 * 60 * 60 * 1000))} days ago
      </div>
    </div>
  );
}

function CandidateList({ candidates, selectedCandidates, onSelect, onView, onUpdateStatus }) {
  return (
    <div style={{ background: '#fff', borderRadius: 12, boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
            <th style={tableHeaderStyle}><input type="checkbox" onChange={(e) => {
              if (e.target.checked) {
                candidates.forEach(c => !selectedCandidates.includes(c._id) && onSelect(c._id));
              } else {
                candidates.forEach(c => selectedCandidates.includes(c._id) && onSelect(c._id));
              }
            }} /></th>
            <th style={tableHeaderStyle}>Candidate</th>
            <th style={tableHeaderStyle}>Position</th>
            <th style={tableHeaderStyle}>Status</th>
            <th style={tableHeaderStyle}>Rating</th>
            <th style={tableHeaderStyle}>Applied</th>
            <th style={tableHeaderStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {candidates.map(candidate => (
            <tr key={candidate._id} style={{ borderBottom: '1px solid #f3f4f6', cursor: 'pointer' }} onClick={() => onView(candidate)}>
              <td style={tableCellStyle} onClick={(e) => e.stopPropagation()}>
                <input
                  type="checkbox"
                  checked={selectedCandidates.includes(candidate._id)}
                  onChange={() => onSelect(candidate._id)}
                />
              </td>
              <td style={tableCellStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontSize: 14,
                    fontWeight: 700
                  }}>
                    {candidate.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: '#1f2937' }}>{candidate.name}</div>
                    <div style={{ fontSize: 13, color: '#6b7280' }}>{candidate.email}</div>
                  </div>
                </div>
              </td>
              <td style={tableCellStyle}>{candidate.position}</td>
              <td style={tableCellStyle}>
                <span style={{
                  padding: '4px 12px',
                  borderRadius: 12,
                  fontSize: 12,
                  fontWeight: 600,
                  background: '#e0e7ff',
                  color: '#3730a3'
                }}>
                  {candidate.status}
                </span>
              </td>
              <td style={tableCellStyle}>⭐ {candidate.rating}</td>
              <td style={tableCellStyle}>
                {Math.floor((Date.now() - candidate.appliedDate) / (24 * 60 * 60 * 1000))} days ago
              </td>
              <td style={tableCellStyle} onClick={(e) => e.stopPropagation()}>
                <button style={{ padding: '6px 12px', background: '#eff6ff', color: '#0284c7', border: 'none', borderRadius: 6, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CandidateProfile({ candidate, onClose, onUpdateStatus }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          <div style={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontSize: 32,
            fontWeight: 700
          }}>
            {candidate.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: 28, fontWeight: 700 }}>{candidate.name}</h2>
            <p style={{ margin: '4px 0 8px 0', color: '#6b7280', fontSize: 16 }}>{candidate.position}</p>
            <div style={{ display: 'flex', gap: 8 }}>
              {['Applied', 'Screening', 'Interview', 'Offer'].map(stage => (
                <div key={stage} style={{
                  padding: '4px 10px',
                  borderRadius: 6,
                  fontSize: 11,
                  fontWeight: 600,
                  background: candidate.stage === stage ? '#667eea' : '#f3f4f6',
                  color: candidate.stage === stage ? '#fff' : '#6b7280'
                }}>{stage}</div>
              ))}
            </div>
          </div>
        </div>
        <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 28, cursor: 'pointer', color: '#6b7280' }}>×</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 32 }}>
        <InfoBox icon="📧" label="Email" value={candidate.email} />
        <InfoBox icon="📱" label="Phone" value={candidate.phone} />
        <InfoBox icon="💼" label="Experience" value={candidate.experience} />
        <InfoBox icon="📍" label="Location" value={candidate.location} />
        <InfoBox icon="⭐" label="Rating" value={`${candidate.rating}/5.0`} />
        <InfoBox icon="📅" label="Applied" value={new Date(candidate.appliedDate).toLocaleDateString()} />
      </div>

      <Section title="Skills">
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {candidate.skills.map(skill => (
            <span key={skill} style={{
              padding: '8px 16px',
              background: '#eff6ff',
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 600,
              color: '#1e40af'
            }}>{skill}</span>
          ))}
        </div>
      </Section>

      <Section title="Resume">
        <button style={{
          padding: '12px 20px',
          background: '#f3f4f6',
          border: 'none',
          borderRadius: 8,
          fontWeight: 600,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: 8
        }}>
          📄 Download Resume - {candidate.resume}
        </button>
      </Section>

      {candidate.notes && (
        <Section title="Notes">
          <p style={{ color: '#4b5563', lineHeight: 1.6, background: '#f9fafb', padding: 16, borderRadius: 10 }}>
            {candidate.notes}
          </p>
        </Section>
      )}

      <div style={{ display: 'flex', gap: 12, marginTop: 32 }}>
        <select
          value={candidate.status}
          onChange={(e) => onUpdateStatus(candidate._id, e.target.value)}
          style={{
            flex: 1,
            padding: '14px',
            border: '2px solid #e5e7eb',
            borderRadius: 10,
            fontSize: 15,
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          <option value="applied">Applied</option>
          <option value="screening">Screening</option>
          <option value="interview">Interview</option>
          <option value="offer">Offer</option>
          <option value="hired">Hired</option>
          <option value="rejected">Rejected</option>
        </select>
        <button style={{
          padding: '14px 24px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: '#fff',
          border: 'none',
          borderRadius: 10,
          fontWeight: 600,
          cursor: 'pointer'
        }}>
          Schedule Interview
        </button>
        <button style={{
          padding: '14px 24px',
          background: '#f3f4f6',
          border: 'none',
          borderRadius: 10,
          fontWeight: 600,
          cursor: 'pointer'
        }}>
          Send Email
        </button>
      </div>
    </div>
  );
}

function InfoBox({ icon, label, value }) {
  return (
    <div style={{ padding: 16, background: '#f9fafb', borderRadius: 10 }}>
      <div style={{ fontSize: 13, color: '#6b7280', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
        <span>{icon}</span> {label}
      </div>
      <div style={{ fontSize: 15, fontWeight: 600, color: '#1f2937' }}>{value}</div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h3 style={{ margin: '0 0 12px 0', fontSize: 18, fontWeight: 700 }}>{title}</h3>
      {children}
    </div>
  );
}

function Modal({ children, onClose, large }) {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: 20
    }} onClick={onClose}>
      <div style={{
        background: '#fff',
        borderRadius: 16,
        padding: 32,
        maxWidth: large ? 900 : 600,
        width: '100%',
        maxHeight: '90vh',
        overflow: 'auto',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }} onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}

const selectStyle = {
  padding: '12px 16px',
  border: '2px solid #e5e7eb',
  borderRadius: 10,
  fontSize: 14,
  fontWeight: 600,
  cursor: 'pointer',
  outline: 'none'
};

const bulkButtonStyle = {
  padding: '8px 16px',
  background: '#fff',
  border: '1px solid #d1d5db',
  borderRadius: 6,
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
  color: '#374151'
};

const tableHeaderStyle = {
  textAlign: 'left',
  padding: '14px 16px',
  fontSize: 12,
  fontWeight: 700,
  color: '#6b7280',
  textTransform: 'uppercase',
  letterSpacing: '0.5px'
};

const tableCellStyle = {
  padding: '16px',
  fontSize: 14,
  color: '#374151'
};

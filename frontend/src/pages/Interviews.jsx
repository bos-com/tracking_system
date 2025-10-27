import React, { useState, useEffect } from 'react';

export default function Interviews() {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [viewMode, setViewMode] = useState('calendar'); // calendar or list
  
  // Form states
  const [candidate, setCandidate] = useState('');
  const [position, setPosition] = useState('');
  const [interviewType, setInterviewType] = useState('technical');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [duration, setDuration] = useState('60');
  const [interviewer, setInterviewer] = useState('');
  const [location, setLocation] = useState('');
  const [meetingLink, setMeetingLink] = useState('');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState('scheduled');
  
  // Filters
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    loadInterviews();
  }, []);

  async function loadInterviews() {
    setLoading(true);
    // Mock data
    setTimeout(() => {
      setInterviews([
        {
          _id: '1',
          candidate: 'Sarah Johnson',
          position: 'Senior Full Stack Developer',
          interviewType: 'technical',
          date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
          time: '10:00 AM',
          duration: '90',
          interviewer: 'John Doe',
          location: 'Zoom',
          meetingLink: 'https://zoom.us/j/123456789',
          notes: 'Technical assessment focused on React and Node.js',
          status: 'scheduled',
          candidateEmail: 'sarah.j@email.com',
          interviewerEmail: 'john.d@company.com'
        },
        {
          _id: '2',
          candidate: 'Michael Chen',
          position: 'Product Manager',
          interviewType: 'behavioral',
          date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
          time: '2:00 PM',
          duration: '60',
          interviewer: 'Jane Smith',
          location: 'Office - Room 301',
          meetingLink: '',
          notes: 'Behavioral interview, focus on leadership',
          status: 'scheduled',
          candidateEmail: 'michael.c@email.com',
          interviewerEmail: 'jane.s@company.com'
        },
        {
          _id: '3',
          candidate: 'Emily Rodriguez',
          position: 'UX Designer',
          interviewType: 'portfolio',
          date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
          time: '11:00 AM',
          duration: '120',
          interviewer: 'Alex Kim',
          location: 'Google Meet',
          meetingLink: 'https://meet.google.com/abc-defg-hij',
          notes: 'Portfolio review and design thinking',
          status: 'completed',
          candidateEmail: 'emily.r@email.com',
          interviewerEmail: 'alex.k@company.com',
          feedback: 'Excellent portfolio, strong design thinking skills'
        },
        {
          _id: '4',
          candidate: 'David Kim',
          position: 'Senior Full Stack Developer',
          interviewType: 'phone-screen',
          date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
          time: '9:00 AM',
          duration: '30',
          interviewer: 'HR Team',
          location: 'Phone',
          meetingLink: '',
          notes: 'Initial screening call',
          status: 'cancelled',
          candidateEmail: 'david.k@email.com',
          interviewerEmail: 'hr@company.com'
        }
      ]);
      setLoading(false);
    }, 500);
  }

  function resetForm() {
    setCandidate('');
    setPosition('');
    setInterviewType('technical');
    setDate('');
    setTime('');
    setDuration('60');
    setInterviewer('');
    setLocation('');
    setMeetingLink('');
    setNotes('');
    setStatus('scheduled');
    setEditingId(null);
  }

  function openCreateModal() {
    resetForm();
    setShowModal(true);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const interviewData = {
      candidate, position, interviewType,
      date: new Date(date),
      time, duration, interviewer, location, meetingLink, notes, status
    };

    if (editingId) {
      setInterviews(interviews.map(i => i._id === editingId ? { ...i, ...interviewData } : i));
    } else {
      setInterviews([{ _id: Date.now().toString(), ...interviewData, candidateEmail: 'candidate@email.com', interviewerEmail: 'interviewer@company.com' }, ...interviews]);
    }
    setShowModal(false);
    resetForm();
  }

  function deleteInterview(id) {
    if (confirm('Cancel this interview?')) {
      setInterviews(interviews.filter(i => i._id !== id));
    }
  }

  function updateStatus(id, newStatus) {
    setInterviews(interviews.map(i => i._id === id ? { ...i, status: newStatus } : i));
  }

  // Filtering
  const filteredInterviews = interviews.filter(interview => {
    const matchesStatus = filterStatus === 'all' || interview.status === filterStatus;
    const matchesType = filterType === 'all' || interview.interviewType === filterType;
    return matchesStatus && matchesType;
  });

  // Group by date for calendar view
  const groupedByDate = {};
  filteredInterviews.forEach(interview => {
    const dateKey = interview.date.toDateString();
    if (!groupedByDate[dateKey]) {
      groupedByDate[dateKey] = [];
    }
    groupedByDate[dateKey].push(interview);
  });

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: '#f8f9fa' }}>
      {/* Header */}
      <header style={{
        background: '#fff',
        padding: '24px 32px',
        borderBottom: '1px solid #e5e7eb',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 28, color: '#1f2937', fontWeight: 700 }}>Interview Schedule</h1>
          <p style={{ margin: '6px 0 0 0', color: '#6b7280', fontSize: 14 }}>
            {filteredInterviews.length} interviews scheduled
          </p>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button
            onClick={() => setViewMode(viewMode === 'calendar' ? 'list' : 'calendar')}
            style={{
              padding: '10px 18px',
              background: '#f3f4f6',
              border: 'none',
              borderRadius: 8,
              cursor: 'pointer',
              fontWeight: 600
            }}
          >
            {viewMode === 'calendar' ? '📋 List View' : '📅 Calendar View'}
          </button>
          <button
            onClick={openCreateModal}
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
            ➕ Schedule Interview
          </button>
        </div>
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
          alignItems: 'center'
        }}>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            style={selectStyle}
          >
            <option value="all">All Status</option>
            <option value="scheduled">Scheduled</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
            <option value="rescheduled">Rescheduled</option>
          </select>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            style={selectStyle}
          >
            <option value="all">All Types</option>
            <option value="phone-screen">Phone Screen</option>
            <option value="technical">Technical</option>
            <option value="behavioral">Behavioral</option>
            <option value="portfolio">Portfolio Review</option>
            <option value="final">Final Round</option>
          </select>

          {/* Quick Stats */}
          <div style={{ flex: 1, display: 'flex', gap: 24, justifyContent: 'flex-end' }}>
            <Stat label="Today" value={filteredInterviews.filter(i => i.date.toDateString() === new Date().toDateString()).length} color="#667eea" />
            <Stat label="This Week" value={filteredInterviews.filter(i => {
              const weekFromNow = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
              return i.date >= new Date() && i.date <= weekFromNow;
            }).length} color="#10b981" />
            <Stat label="Completed" value={filteredInterviews.filter(i => i.status === 'completed').length} color="#8b5cf6" />
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: 60, color: '#6b7280' }}>Loading interviews...</div>
        ) : viewMode === 'calendar' ? (
          <CalendarView groupedByDate={groupedByDate} onDelete={deleteInterview} onUpdateStatus={updateStatus} />
        ) : (
          <ListView interviews={filteredInterviews} onDelete={deleteInterview} onUpdateStatus={updateStatus} />
        )}
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <Modal onClose={() => { setShowModal(false); resetForm(); }}>
          <h2 style={{ margin: '0 0 24px 0', fontSize: 24, fontWeight: 700 }}>
            {editingId ? 'Edit Interview' : 'Schedule New Interview'}
          </h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={labelStyle}>Candidate Name *</label>
                <input value={candidate} onChange={(e) => setCandidate(e.target.value)} required placeholder="Enter candidate name" style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Position *</label>
                <input value={position} onChange={(e) => setPosition(e.target.value)} required placeholder="e.g., Senior Developer" style={inputStyle} />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={labelStyle}>Interview Type *</label>
                <select value={interviewType} onChange={(e) => setInterviewType(e.target.value)} style={inputStyle}>
                  <option value="phone-screen">Phone Screen</option>
                  <option value="technical">Technical</option>
                  <option value="behavioral">Behavioral</option>
                  <option value="portfolio">Portfolio Review</option>
                  <option value="final">Final Round</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>Interviewer *</label>
                <input value={interviewer} onChange={(e) => setInterviewer(e.target.value)} required placeholder="Interviewer name" style={inputStyle} />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
              <div>
                <label style={labelStyle}>Date *</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Time *</label>
                <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Duration (minutes) *</label>
                <select value={duration} onChange={(e) => setDuration(e.target.value)} style={inputStyle}>
                  <option value="30">30 min</option>
                  <option value="45">45 min</option>
                  <option value="60">1 hour</option>
                  <option value="90">1.5 hours</option>
                  <option value="120">2 hours</option>
                </select>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={labelStyle}>Location *</label>
                <input value={location} onChange={(e) => setLocation(e.target.value)} required placeholder="e.g., Zoom, Office" style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Meeting Link</label>
                <input value={meetingLink} onChange={(e) => setMeetingLink(e.target.value)} placeholder="https://..." style={inputStyle} />
              </div>
            </div>
            <div>
              <label style={labelStyle}>Notes</label>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} placeholder="Add any notes or preparation details..." style={inputStyle} />
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
              <button type="submit" style={{ flex: 1, padding: '12px', background: '#667eea', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, cursor: 'pointer' }}>
                {editingId ? 'Update Interview' : 'Schedule Interview'}
              </button>
              <button type="button" onClick={() => { setShowModal(false); resetForm(); }} style={{ flex: 1, padding: '12px', background: '#e5e7eb', color: '#4b5563', border: 'none', borderRadius: 8, fontWeight: 600, cursor: 'pointer' }}>
                Cancel
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

function CalendarView({ groupedByDate, onDelete, onUpdateStatus }) {
  const sortedDates = Object.keys(groupedByDate).sort((a, b) => new Date(a) - new Date(b));

  if (sortedDates.length === 0) {
    return (
      <div style={{
        background: '#fff',
        borderRadius: 12,
        padding: 60,
        textAlign: 'center',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>📅</div>
        <h3 style={{ color: '#1f2937', marginBottom: 8 }}>No interviews scheduled</h3>
        <p style={{ color: '#6b7280' }}>Click "Schedule Interview" to add one</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {sortedDates.map(dateKey => (
        <div key={dateKey}>
          <h3 style={{ margin: '0 0 16px 0', fontSize: 18, fontWeight: 700, color: '#1f2937' }}>
            {new Date(dateKey).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {groupedByDate[dateKey].map(interview => (
              <InterviewCard key={interview._id} interview={interview} onDelete={onDelete} onUpdateStatus={onUpdateStatus} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ListView({ interviews, onDelete, onUpdateStatus }) {
  if (interviews.length === 0) {
    return (
      <div style={{
        background: '#fff',
        borderRadius: 12,
        padding: 60,
        textAlign: 'center',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>📅</div>
        <h3 style={{ color: '#1f2937', marginBottom: 8 }}>No interviews found</h3>
        <p style={{ color: '#6b7280' }}>Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {interviews.map(interview => (
        <InterviewCard key={interview._id} interview={interview} onDelete={onDelete} onUpdateStatus={onUpdateStatus} />
      ))}
    </div>
  );
}

function InterviewCard({ interview, onDelete, onUpdateStatus }) {
  const statusConfig = {
    scheduled: { bg: '#dbeafe', text: '#1e40af', label: 'Scheduled' },
    completed: { bg: '#d1fae5', text: '#065f46', label: 'Completed' },
    cancelled: { bg: '#fee2e2', text: '#991b1b', label: 'Cancelled' },
    rescheduled: { bg: '#fef3c7', text: '#92400e', label: 'Rescheduled' }
  };

  const typeConfig = {
    'phone-screen': { icon: '📞', label: 'Phone Screen' },
    'technical': { icon: '💻', label: 'Technical' },
    'behavioral': { icon: '💬', label: 'Behavioral' },
    'portfolio': { icon: '🎨', label: 'Portfolio' },
    'final': { icon: '⭐', label: 'Final Round' }
  };

  const config = statusConfig[interview.status] || statusConfig.scheduled;
  const typeInfo = typeConfig[interview.interviewType] || typeConfig.technical;

  return (
    <div style={{
      background: '#fff',
      borderRadius: 12,
      padding: 20,
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      display: 'flex',
      gap: 20,
      alignItems: 'center'
    }}>
      <div style={{
        width: 70,
        height: 70,
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: 12,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        flexShrink: 0
      }}>
        <div style={{ fontSize: 20, fontWeight: 700 }}>{new Date(interview.date).getDate()}</div>
        <div style={{ fontSize: 11, textTransform: 'uppercase' }}>{new Date(interview.date).toLocaleDateString('en-US', { month: 'short' })}</div>
      </div>
      
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <h4 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: '#1f2937' }}>{interview.candidate}</h4>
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
        <div style={{ fontSize: 14, color: '#6b7280', marginBottom: 8 }}>
          <span style={{ fontWeight: 600 }}>{interview.position}</span> • {interview.interviewer}
        </div>
        <div style={{ display: 'flex', gap: 16, fontSize: 13, color: '#6b7280' }}>
          <span>{typeInfo.icon} {typeInfo.label}</span>
          <span>🕐 {interview.time} ({interview.duration} min)</span>
          <span>📍 {interview.location}</span>
        </div>
        {interview.meetingLink && (
          <a href={interview.meetingLink} target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            marginTop: 8,
            padding: '6px 12px',
            background: '#eff6ff',
            borderRadius: 6,
            fontSize: 13,
            color: '#0284c7',
            textDecoration: 'none',
            fontWeight: 600
          }}>
            🔗 Join Meeting
          </a>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {interview.status === 'scheduled' && (
          <>
            <button
              onClick={() => onUpdateStatus(interview._id, 'completed')}
              style={{
                padding: '8px 16px',
                background: '#d1fae5',
                color: '#065f46',
                border: 'none',
                borderRadius: 6,
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >✓ Mark Complete</button>
            <button
              onClick={() => onUpdateStatus(interview._id, 'cancelled')}
              style={{
                padding: '8px 16px',
                background: '#fee2e2',
                color: '#991b1b',
                border: 'none',
                borderRadius: 6,
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >Cancel</button>
          </>
        )}
        {interview.status === 'completed' && interview.feedback && (
          <div style={{
            padding: '8px 12px',
            background: '#f9fafb',
            borderRadius: 6,
            fontSize: 12,
            color: '#4b5563',
            maxWidth: 200
          }}>
            {interview.feedback}
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value, color }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: 24, fontWeight: 700, color }}>{value}</div>
      <div style={{ fontSize: 12, color: '#6b7280', fontWeight: 600 }}>{label}</div>
    </div>
  );
}

function Modal({ children, onClose }) {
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
        maxWidth: 700,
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

const inputStyle = {
  width: '100%',
  padding: '12px 16px',
  border: '2px solid #e5e7eb',
  borderRadius: 10,
  fontSize: 14,
  boxSizing: 'border-box',
  outline: 'none',
  fontFamily: 'inherit'
};

const labelStyle = {
  display: 'block',
  marginBottom: 8,
  fontWeight: 600,
  fontSize: 14,
  color: '#374151'
};

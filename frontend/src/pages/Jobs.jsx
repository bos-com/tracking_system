import React, { useState, useEffect } from 'react';

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  
  // Form states
  const [title, setTitle] = useState('');
  const [department, setDepartment] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState('full-time');
  const [experience, setExperience] = useState('');
  const [salary, setSalary] = useState('');
  const [description, setDescription] = useState('');
  const [requirements, setRequirements] = useState('');
  const [responsibilities, setResponsibilities] = useState('');
  const [status, setStatus] = useState('active');
  
  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterDepartment, setFilterDepartment] = useState('all');

  useEffect(() => {
    loadJobs();
  }, []);

  async function loadJobs() {
    // TODO: Replace with actual API call
    setLoading(true);
    // Mock data
    setTimeout(() => {
      setJobs([
        {
          _id: '1',
          title: 'Senior Full Stack Developer',
          department: 'Engineering',
          location: 'San Francisco, CA',
          type: 'full-time',
          experience: '5+ years',
          salary: '$120k - $180k',
          description: 'We are looking for an experienced Full Stack Developer...',
          requirements: 'Bachelor\'s degree in Computer Science, 5+ years experience with React and Node.js',
          responsibilities: 'Develop and maintain web applications, mentor junior developers',
          status: 'active',
          applicants: 23,
          createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
          postedBy: 'HR Team'
        },
        {
          _id: '2',
          title: 'Product Manager',
          department: 'Product',
          location: 'Remote',
          type: 'full-time',
          experience: '3-5 years',
          salary: '$100k - $150k',
          description: 'Join our product team to drive innovation...',
          requirements: 'MBA or equivalent, product management experience',
          responsibilities: 'Define product roadmap, work with engineering and design teams',
          status: 'active',
          applicants: 45,
          createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
          postedBy: 'Product Team'
        },
        {
          _id: '3',
          title: 'UX Designer',
          department: 'Design',
          location: 'New York, NY',
          type: 'contract',
          experience: '2-4 years',
          salary: '$80k - $120k',
          description: 'Create exceptional user experiences...',
          requirements: 'Portfolio showcasing UX work, proficiency in Figma',
          responsibilities: 'Design user interfaces, conduct user research, create prototypes',
          status: 'closed',
          applicants: 67,
          createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
          postedBy: 'Design Team'
        }
      ]);
      setLoading(false);
    }, 500);
  }

  function resetForm() {
    setTitle('');
    setDepartment('');
    setLocation('');
    setType('full-time');
    setExperience('');
    setSalary('');
    setDescription('');
    setRequirements('');
    setResponsibilities('');
    setStatus('active');
    setEditingId(null);
  }

  function openCreateModal() {
    resetForm();
    setShowModal(true);
  }

  function openEditModal(job) {
    setTitle(job.title);
    setDepartment(job.department);
    setLocation(job.location);
    setType(job.type);
    setExperience(job.experience);
    setSalary(job.salary);
    setDescription(job.description);
    setRequirements(job.requirements);
    setResponsibilities(job.responsibilities);
    setStatus(job.status);
    setEditingId(job._id);
    setShowModal(true);
  }

  function viewJobDetails(job) {
    setSelectedJob(job);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (editingId) {
      // Update job
      setJobs(jobs.map(j => j._id === editingId ? {
        ...j, title, department, location, type, experience, salary,
        description, requirements, responsibilities, status
      } : j));
    } else {
      // Create new job
      const newJob = {
        _id: Date.now().toString(),
        title, department, location, type, experience, salary,
        description, requirements, responsibilities, status,
        applicants: 0,
        createdAt: new Date(),
        postedBy: 'Current User'
      };
      setJobs([newJob, ...jobs]);
    }
    setShowModal(false);
    resetForm();
  }

  function deleteJob(id) {
    if (confirm('Are you sure you want to delete this job posting?')) {
      setJobs(jobs.filter(j => j._id !== id));
    }
  }

  // Filtering
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = searchQuery === '' ||
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || job.status === filterStatus;
    const matchesDepartment = filterDepartment === 'all' || job.department === filterDepartment;
    return matchesSearch && matchesStatus && matchesDepartment;
  });

  const departments = ['Engineering', 'Product', 'Design', 'Marketing', 'Sales', 'HR'];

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
          <h1 style={{ margin: 0, fontSize: 28, color: '#1f2937', fontWeight: 700 }}>Job Postings</h1>
          <p style={{ margin: '6px 0 0 0', color: '#6b7280', fontSize: 14 }}>
            Manage and track all job openings ({filteredJobs.length} active)
          </p>
        </div>
        <button
          onClick={openCreateModal}
          style={{
            padding: '12px 24px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            borderRadius: 10,
            fontSize: 14,
            fontWeight: 600,
            color: '#fff',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
            transition: 'transform 0.2s'
          }}
          onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
          onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
        >
          ➕ Post New Job
        </button>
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
              placeholder="Search jobs by title, department, or location..."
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
            style={{
              padding: '12px 16px',
              border: '2px solid #e5e7eb',
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="closed">Closed</option>
            <option value="draft">Draft</option>
          </select>
          <select
            value={filterDepartment}
            onChange={(e) => setFilterDepartment(e.target.value)}
            style={{
              padding: '12px 16px',
              border: '2px solid #e5e7eb',
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            <option value="all">All Departments</option>
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>

        {/* Jobs Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: 60, color: '#6b7280' }}>Loading jobs...</div>
        ) : filteredJobs.length === 0 ? (
          <div style={{
            background: '#fff',
            borderRadius: 12,
            padding: 60,
            textAlign: 'center',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>💼</div>
            <h3 style={{ color: '#1f2937', marginBottom: 8 }}>No jobs found</h3>
            <p style={{ color: '#6b7280' }}>Try adjusting your filters or create a new job posting</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: 20 }}>
            {filteredJobs.map(job => (
              <JobCard
                key={job._id}
                job={job}
                onView={viewJobDetails}
                onEdit={openEditModal}
                onDelete={deleteJob}
              />
            ))}
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <Modal onClose={() => { setShowModal(false); resetForm(); }}>
          <h2 style={{ margin: '0 0 24px 0', fontSize: 24, fontWeight: 700, color: '#1f2937' }}>
            {editingId ? 'Edit Job Posting' : 'Create New Job Posting'}
          </h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Job Title *</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                placeholder="e.g., Senior Software Engineer"
                style={inputStyle}
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Department *</label>
                <select value={department} onChange={(e) => setDepartment(e.target.value)} required style={inputStyle}>
                  <option value="">Select Department</option>
                  {departments.map(dept => <option key={dept} value={dept}>{dept}</option>)}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Job Type *</label>
                <select value={type} onChange={(e) => setType(e.target.value)} style={inputStyle}>
                  <option value="full-time">Full Time</option>
                  <option value="part-time">Part Time</option>
                  <option value="contract">Contract</option>
                  <option value="internship">Internship</option>
                </select>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Location *</label>
                <input value={location} onChange={(e) => setLocation(e.target.value)} required placeholder="e.g., San Francisco, CA" style={inputStyle} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Experience</label>
                <input value={experience} onChange={(e) => setExperience(e.target.value)} placeholder="e.g., 3-5 years" style={inputStyle} />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Salary Range</label>
                <input value={salary} onChange={(e) => setSalary(e.target.value)} placeholder="e.g., $100k - $150k" style={inputStyle} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Status</label>
                <select value={status} onChange={(e) => setStatus(e.target.value)} style={inputStyle}>
                  <option value="active">Active</option>
                  <option value="closed">Closed</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Description *</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} required rows={4} placeholder="Describe the role..." style={inputStyle} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Requirements</label>
              <textarea value={requirements} onChange={(e) => setRequirements(e.target.value)} rows={3} placeholder="List the requirements..." style={inputStyle} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, fontSize: 14 }}>Responsibilities</label>
              <textarea value={responsibilities} onChange={(e) => setResponsibilities(e.target.value)} rows={3} placeholder="List the responsibilities..." style={inputStyle} />
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
              <button type="submit" style={{ flex: 1, padding: '12px', background: '#667eea', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, cursor: 'pointer' }}>
                {editingId ? 'Update Job' : 'Post Job'}
              </button>
              <button type="button" onClick={() => { setShowModal(false); resetForm(); }} style={{ flex: 1, padding: '12px', background: '#e5e7eb', color: '#4b5563', border: 'none', borderRadius: 8, fontWeight: 600, cursor: 'pointer' }}>
                Cancel
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Job Details Modal */}
      {selectedJob && (
        <Modal onClose={() => setSelectedJob(null)} large>
          <JobDetails job={selectedJob} onClose={() => setSelectedJob(null)} />
        </Modal>
      )}
    </div>
  );
}

function JobCard({ job, onView, onEdit, onDelete }) {
  const statusColors = {
    active: { bg: '#d1fae5', text: '#065f46' },
    closed: { bg: '#fee2e2', text: '#991b1b' },
    draft: { bg: '#fef3c7', text: '#92400e' }
  };

  return (
    <div style={{
      background: '#fff',
      borderRadius: 12,
      padding: 24,
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      transition: 'all 0.2s',
      cursor: 'pointer',
      border: '2px solid transparent'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.borderColor = '#667eea';
      e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.borderColor = 'transparent';
      e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
    }}
    onClick={() => onView(job)}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 12 }}>
        <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: '#1f2937' }}>{job.title}</h3>
        <span style={{
          padding: '4px 12px',
          borderRadius: 12,
          fontSize: 12,
          fontWeight: 700,
          background: statusColors[job.status].bg,
          color: statusColors[job.status].text,
          textTransform: 'capitalize'
        }}>
          {job.status}
        </span>
      </div>
      <div style={{ fontSize: 14, color: '#6b7280', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <span>🏢</span> {job.department} • {job.type}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <span>📍</span> {job.location}
        </div>
        {job.salary && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span>💰</span> {job.salary}
          </div>
        )}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 16, borderTop: '1px solid #f3f4f6' }}>
        <div style={{ fontSize: 13, color: '#9ca3af' }}>
          <strong style={{ color: '#667eea' }}>{job.applicants}</strong> applicants
        </div>
        <div style={{ display: 'flex', gap: 8 }} onClick={(e) => e.stopPropagation()}>
          <button
            onClick={(e) => { e.stopPropagation(); onEdit(job); }}
            style={{
              padding: '6px 12px',
              background: '#eff6ff',
              color: '#0284c7',
              border: 'none',
              borderRadius: 6,
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >Edit</button>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(job._id); }}
            style={{
              padding: '6px 12px',
              background: '#fef2f2',
              color: '#dc2626',
              border: 'none',
              borderRadius: 6,
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >Delete</button>
        </div>
      </div>
    </div>
  );
}

function JobDetails({ job, onClose }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 24 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 28, fontWeight: 700, color: '#1f2937', marginBottom: 8 }}>{job.title}</h2>
          <div style={{ display: 'flex', gap: 16, fontSize: 14, color: '#6b7280' }}>
            <span>🏢 {job.department}</span>
            <span>📍 {job.location}</span>
            <span>💼 {job.type}</span>
          </div>
        </div>
        <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 24, cursor: 'pointer', color: '#6b7280' }}>×</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 32 }}>
        <InfoBox label="Experience" value={job.experience || 'Not specified'} />
        <InfoBox label="Salary" value={job.salary || 'Competitive'} />
        <InfoBox label="Posted" value={new Date(job.createdAt).toLocaleDateString()} />
        <InfoBox label="Applicants" value={`${job.applicants} candidates`} />
      </div>

      <Section title="Description">
        <p style={{ color: '#4b5563', lineHeight: 1.6 }}>{job.description}</p>
      </Section>

      {job.requirements && (
        <Section title="Requirements">
          <p style={{ color: '#4b5563', lineHeight: 1.6 }}>{job.requirements}</p>
        </Section>
      )}

      {job.responsibilities && (
        <Section title="Responsibilities">
          <p style={{ color: '#4b5563', lineHeight: 1.6 }}>{job.responsibilities}</p>
        </Section>
      )}

      <div style={{ display: 'flex', gap: 12, marginTop: 32 }}>
        <button style={{
          flex: 1,
          padding: '14px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: '#fff',
          border: 'none',
          borderRadius: 10,
          fontWeight: 600,
          cursor: 'pointer',
          fontSize: 15
        }}>
          View Applicants ({job.applicants})
        </button>
        <button style={{
          padding: '14px 24px',
          background: '#f3f4f6',
          color: '#4b5563',
          border: 'none',
          borderRadius: 10,
          fontWeight: 600,
          cursor: 'pointer',
          fontSize: 15
        }}>
          Share Job
        </button>
      </div>
    </div>
  );
}

function InfoBox({ label, value }) {
  return (
    <div style={{ padding: 16, background: '#f9fafb', borderRadius: 10 }}>
      <div style={{ fontSize: 13, color: '#6b7280', marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 16, fontWeight: 600, color: '#1f2937' }}>{value}</div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h3 style={{ margin: '0 0 12px 0', fontSize: 18, fontWeight: 700, color: '#1f2937' }}>{title}</h3>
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
        maxWidth: large ? 800 : 600,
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

const inputStyle = {
  width: '100%',
  padding: '12px 16px',
  border: '2px solid #e5e7eb',
  borderRadius: 10,
  fontSize: 14,
  boxSizing: 'border-box',
  outline: 'none',
  fontFamily: 'inherit',
  resize: 'vertical'
};

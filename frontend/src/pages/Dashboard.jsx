import React, { useEffect, useState } from 'react';
import { getTracks, createTrack, updateTrack, deleteTrack } from '../api/tracking';

export default function Dashboard(){
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [status, setStatus] = useState('pending');
  const [notes, setNotes] = useState('');
  const [attachments, setAttachments] = useState([]);
  
  // Search and Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  async function load(){
    setLoading(true);
    setError('');
    try {
      const res = await getTracks();
      if(res.message){
        setError(res.message);
        setTracks([]);
      } else {
        setTracks(Array.isArray(res) ? res : []);
      }
    } catch(err){
      setError('Failed to load tracks');
      setTracks([]);
    }
    setLoading(false);
  }

  useEffect(()=>{ load(); }, []);

  async function add(e){
    e.preventDefault();
    if(!title.trim()) return;
    setError('');
    try {
      const res = await createTrack({ title, description, location, status });
      if(res.message){
        setError(res.message);
      } else {
        resetForm();
        setShowModal(false);
        await load();
      }
    } catch(err){
      setError('Failed to create track');
    }
  }

  function startEdit(track){
    setEditingId(track._id);
    setTitle(track.title);
    setDescription(track.description || '');
    setLocation(track.location || '');
    setStatus(track.status || 'pending');
    setShowModal(true);
  }

  function resetForm(){
    setEditingId(null);
    setTitle('');
    setDescription('');
    setLocation('');
    setStatus('pending');
    setNotes('');
    setAttachments([]);
  }

  function handleFileChange(e) {
    const files = Array.from(e.target.files);
    const fileNames = files.map(f => f.name);
    setAttachments(prev => [...prev, ...fileNames]);
  }

  function removeAttachment(index) {
    setAttachments(prev => prev.filter((_, i) => i !== index));
  }

  async function saveEdit(id){
    if(!title.trim()) return;
    setError('');
    try {
      const res = await updateTrack(id, { title, description, location, status });
      if(res.message && !res._id){
        setError(res.message);
      } else {
        resetForm();
        setShowModal(false);
        await load();
      }
    } catch(err){
      setError('Failed to update track');
    }
  }

  async function remove(id){
    if(!confirm('Delete this track?')) return;
    setError('');
    try {
      await deleteTrack(id);
      await load();
    } catch(err){
      setError('Failed to delete track');
    }
  }

  function exportToCSV(data) {
    const headers = ['Name', 'Description', 'Status', 'Location', 'Applied Date'];
    const csvData = data.map(track => [
      track.title,
      track.description || '',
      track.status,
      track.location || '',
      new Date(track.createdAt).toLocaleDateString()
    ]);
    
    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `applicants_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function exportToPDF(data) {
    // Simple HTML to PDF conversion
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Applicants Report</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 40px; }
          h1 { color: #667eea; margin-bottom: 10px; }
          .date { color: #6b7280; margin-bottom: 30px; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th { background: #667eea; color: white; padding: 12px; text-align: left; }
          td { padding: 10px; border-bottom: 1px solid #e5e7eb; }
          tr:hover { background: #f9fafb; }
          .status { padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 600; }
          .pending { background: #fef3c7; color: #92400e; }
          .in-progress { background: #dbeafe; color: #1e40af; }
          .completed { background: #d1fae5; color: #065f46; }
        </style>
      </head>
      <body>
        <h1>Applicants Report</h1>
        <div class="date">Generated on ${new Date().toLocaleDateString()}</div>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Status</th>
              <th>Location</th>
              <th>Applied Date</th>
            </tr>
          </thead>
          <tbody>
            ${data.map(track => `
              <tr>
                <td><strong>${track.title}</strong></td>
                <td>${track.description || '-'}</td>
                <td><span class="status ${track.status}">${track.status}</span></td>
                <td>${track.location || '-'}</td>
                <td>${new Date(track.createdAt).toLocaleDateString()}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </body>
      </html>
    `;
    
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const printWindow = window.open(url, '_blank');
    
    printWindow.onload = function() {
      printWindow.print();
    };
  }

  // Filter and search logic
  const filteredTracks = tracks.filter(track => {
    // Search filter
    const matchesSearch = searchQuery === '' || 
      track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (track.description && track.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (track.location && track.location.toLowerCase().includes(searchQuery.toLowerCase()));
    
    // Status filter
    const matchesStatus = filterStatus === 'all' || track.status === filterStatus;
    
    // Date range filter
    const trackDate = new Date(track.createdAt);
    const matchesDateFrom = !dateFrom || trackDate >= new Date(dateFrom);
    const matchesDateTo = !dateTo || trackDate <= new Date(dateTo + 'T23:59:59');
    
    return matchesSearch && matchesStatus && matchesDateFrom && matchesDateTo;
  }).sort((a, b) => {
    if (sortBy === 'date') {
      return new Date(b.createdAt) - new Date(a.createdAt);
    } else if (sortBy === 'name') {
      return a.title.localeCompare(b.title);
    } else if (sortBy === 'status') {
      return a.status.localeCompare(b.status);
    }
    return 0;
  });

  const stats = {
    total: tracks.length,
    pending: tracks.filter(t => t.status === 'pending').length,
    inProgress: tracks.filter(t => t.status === 'in-progress').length,
    completed: tracks.filter(t => t.status === 'completed').length,
    thisWeek: tracks.filter(t => {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return new Date(t.createdAt) > weekAgo;
    }).length,
    thisMonth: tracks.filter(t => {
      const monthAgo = new Date();
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      return new Date(t.createdAt) > monthAgo;
    }).length
  };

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
          <h1 style={{ margin: 0, fontSize: 28, color: '#1f2937', fontWeight: 700 }}>Applicant Tracking Dashboard</h1>
          <p style={{ margin: '6px 0 0 0', color: '#6b7280', fontSize: 14 }}>Monitor and manage all applicants in one place</p>
        </div>
        <button 
          onClick={() => { resetForm(); setShowModal(true); }}
          style={{ 
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            color: '#fff',
            border: 'none',
            padding: '12px 24px',
            borderRadius: 10,
            cursor: 'pointer',
            fontSize: 15,
            fontWeight: 600,
            boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)',
            transition: 'transform 0.2s'
          }}
          onMouseEnter={e => e.target.style.transform = 'translateY(-2px)'}
          onMouseLeave={e => e.target.style.transform = 'translateY(0)'}
        >+ Add New Applicant</button>
      </header>

      <div style={{ padding: 32, flex: 1, overflow: 'auto' }}>
        {/* Search and Filter Bar */}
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
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: 18 }}>🔍</span>
              <input
                type="text"
                placeholder="Search by name, description, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 12px 12px 42px',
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
            </div>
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
              color: '#1f2937',
              cursor: 'pointer',
              outline: 'none',
              background: '#fff'
            }}
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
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
            <option value="date">Sort by Date</option>
            <option value="name">Sort by Name</option>
            <option value="status">Sort by Status</option>
          </select>

          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: '#6b7280' }}>From:</span>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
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
            />
          </div>

          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: '#6b7280' }}>To:</span>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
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
            />
          </div>
          
          <button
            onClick={() => {
              setSearchQuery('');
              setFilterStatus('all');
              setSortBy('date');
              setDateFrom('');
              setDateTo('');
            }}
            style={{
              padding: '12px 20px',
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
            Clear Filters
          </button>
          
          <button
            onClick={() => exportToCSV(filteredTracks)}
            style={{
              padding: '12px 20px',
              background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
              border: 'none',
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 600,
              color: '#fff',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)',
              transition: 'transform 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
          >
            📊 Export CSV
          </button>

          <button
            onClick={() => exportToPDF(filteredTracks)}
            style={{
              padding: '12px 20px',
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100())',
              border: 'none',
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 600,
              color: '#fff',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)',
              transition: 'transform 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
          >
            📄 Export PDF
          </button>
        </div>
        
        {/* Statistics Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20, marginBottom: 28 }}>
          <StatsCard 
            title="Total Applicants" 
            value={stats.total} 
            change="+12%" 
            icon="👥" 
            color="#3b82f6"
            bgColor="#eff6ff"
          />
          <StatsCard 
            title="Pending Review" 
            value={stats.pending} 
            change="+5" 
            icon="⏳" 
            color="#f59e0b"
            bgColor="#fef3c7"
          />
          <StatsCard 
            title="In Progress" 
            value={stats.inProgress} 
            change="-2" 
            icon="🔄" 
            color="#8b5cf6"
            bgColor="#f3e8ff"
          />
          <StatsCard 
            title="Completed" 
            value={stats.completed} 
            change="+18%" 
            icon="✅" 
            color="#10b981"
            bgColor="#d1fae5"
          />
        </div>

        {/* Charts and Data Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24, marginBottom: 24 }}>
          {/* Main Data Table */}
          <div style={{ 
            background: '#fff',
            borderRadius: 12,
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            overflow: 'hidden'
          }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #e5e7eb' }}>
              <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: '#1f2937' }}>Recent Applicants</h3>
            </div>

            {loading && <div style={{ padding: 40, textAlign: 'center', color: '#6b7280' }}>Loading...</div>}
            {!loading && tracks.length === 0 && <div style={{ padding: 40, textAlign: 'center', color: '#9ca3af' }}>No applicants yet. Click "Add New Applicant" to get started.</div>}
            {!loading && tracks.length > 0 && filteredTracks.length === 0 && (
              <div style={{ padding: 40, textAlign: 'center', color: '#9ca3af' }}>
                No results found. Try adjusting your search or filters.
              </div>
            )}
            
            {!loading && filteredTracks.length > 0 && (
              <div>
                <div style={{ 
                  display: 'grid',
                  gridTemplateColumns: '50px 2fr 1fr 1fr 1fr 100px',
                  padding: '14px 24px',
                  background: '#f9fafb',
                  fontSize: 11,
                  fontWeight: 700,
                  color: '#6b7280',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  <div></div>
                  <div>Name</div>
                  <div>Status</div>
                  <div>Position</div>
                  <div>Applied</div>
                  <div>Actions</div>
                </div>
                {filteredTracks.slice(0, 6).map((t, idx) => (
                  <div 
                    key={t._id}
                    style={{ 
                      display: 'grid',
                      gridTemplateColumns: '50px 2fr 1fr 1fr 1fr 100px',
                      padding: '18px 24px',
                      borderBottom: '1px solid #f3f4f6',
                      alignItems: 'center',
                      transition: 'background 0.2s'
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = '#f9fafb'}
                    onMouseLeave={e => e.currentTarget.style.background = '#fff'}
                  >
                    <div style={{ 
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      background: `linear-gradient(135deg, ${['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#06b6d4'][idx % 6]} 0%, ${['#2563eb', '#059669', '#d97706', '#7c3aed', '#dc2626', '#0891b2'][idx % 6]} 100%)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 18,
                      color: '#fff',
                      fontWeight: 700
                    }}>{t.title.charAt(0).toUpperCase()}</div>
                    <div>
                      <div style={{ fontWeight: 600, color: '#1f2937', marginBottom: 3, fontSize: 15 }}>{t.title}</div>
                      {t.description && <div style={{ fontSize: 13, color: '#6b7280' }}>{t.description.slice(0, 40)}{t.description.length > 40 ? '...' : ''}</div>}
                    </div>
                    <div>
                      <ApplicantStatusBadge status={t.status} />
                    </div>
                    <div style={{ fontSize: 14, color: '#6b7280', fontWeight: 500 }}>{t.location || 'Remote'}</div>
                    <div style={{ fontSize: 13, color: '#9ca3af' }}>
                      {new Date(t.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button 
                        onClick={() => startEdit(t)}
                        style={{ 
                          background: '#f0f9ff',
                          color: '#0284c7',
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: 13,
                          padding: '6px 12px',
                          borderRadius: 6,
                          fontWeight: 600
                        }}
                        title="Edit"
                      >Edit</button>
                      <button 
                        onClick={() => remove(t._id)}
                        style={{ 
                          background: '#fef2f2',
                          color: '#dc2626',
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: 13,
                          padding: '6px 12px',
                          borderRadius: 6,
                          fontWeight: 600
                        }}
                        title="Delete"
                      >Del</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Status Distribution Chart */}
          <div style={{ 
            background: '#fff',
            borderRadius: 12,
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            padding: 24
          }}>
            <h3 style={{ margin: '0 0 20px 0', fontSize: 18, fontWeight: 700, color: '#1f2937' }}>Status Distribution</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <ProgressBar label="Pending" value={stats.pending} total={stats.total} color="#f59e0b" />
              <ProgressBar label="In Progress" value={stats.inProgress} total={stats.total} color="#8b5cf6" />
              <ProgressBar label="Completed" value={stats.completed} total={stats.total} color="#10b981" />
            </div>
            <div style={{ marginTop: 24, padding: 20, background: '#f0f9ff', borderRadius: 10 }}>
              <div style={{ fontSize: 13, color: '#0369a1', fontWeight: 600, marginBottom: 4 }}>This Week</div>
              <div style={{ fontSize: 28, color: '#0c4a6e', fontWeight: 700 }}>{stats.thisWeek}</div>
              <div style={{ fontSize: 12, color: '#075985', marginTop: 2 }}>New applicants</div>
            </div>
          </div>
        </div>

        {/* Activity Overview */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div style={{ 
            background: '#fff',
            borderRadius: 12,
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            padding: 24
          }}>
            <h3 style={{ margin: '0 0 20px 0', fontSize: 18, fontWeight: 700, color: '#1f2937' }}>Quick Stats</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <QuickStat icon="📊" label="Total Applications" value={stats.total} change="+12%" />
              <QuickStat icon="📅" label="This Month" value={stats.thisMonth} change="+8%" />
              <QuickStat icon="⏰" label="This Week" value={stats.thisWeek} change="+5%" />
            </div>
          </div>

          <div style={{ 
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            borderRadius: 12,
            padding: 24,
            color: '#fff',
            boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
          }}>
            <h3 style={{ margin: '0 0 16px 0', fontSize: 18, fontWeight: 700 }}>Performance</h3>
            <div style={{ fontSize: 42, fontWeight: 700, marginBottom: 8 }}>
              {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
            </div>
            <div style={{ fontSize: 14, opacity: 0.95, marginBottom: 24 }}>Completion Rate</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <MiniStat label="Pending" value={stats.pending} />
              <MiniStat label="In Progress" value={stats.inProgress} />
              <MiniStat label="Completed" value={stats.completed} />
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <Modal onClose={() => { setShowModal(false); resetForm(); }}>
          <h2 style={{ marginTop: 0 }}>{editingId ? 'Edit Track' : 'Create New Track'}</h2>
          {error && <div style={{ padding: 10, marginBottom: 10, background: '#fee', color: '#c00', borderRadius: 6 }}>{error}</div>}
          <form onSubmit={editingId ? (e) => { e.preventDefault(); saveEdit(editingId); } : add}>
            <FormField label="Title" required>
              <input 
                placeholder="Enter title" 
                value={title} 
                onChange={e=>setTitle(e.target.value)} 
                required
                style={inputStyle}
              />
            </FormField>
            <FormField label="Description">
              <textarea 
                placeholder="Enter description" 
                value={description} 
                onChange={e=>setDescription(e.target.value)}
                rows={3}
                style={inputStyle}
              />
            </FormField>
            <FormField label="Location">
              <input 
                placeholder="Enter location" 
                value={location} 
                onChange={e=>setLocation(e.target.value)}
                style={inputStyle}
              />
            </FormField>
            <FormField label="Status">
              <select value={status} onChange={e=>setStatus(e.target.value)} style={inputStyle}>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </FormField>
            <FormField label="Notes">
              <textarea 
                placeholder="Add notes or comments..." 
                value={notes} 
                onChange={e=>setNotes(e.target.value)}
                rows={3}
                style={inputStyle}
              />
            </FormField>
            <FormField label="Attachments">
              <div>
                <input
                  type="file"
                  multiple
                  onChange={handleFileChange}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '2px dashed #d1d5db',
                    borderRadius: 8,
                    fontSize: 14,
                    boxSizing: 'border-box',
                    cursor: 'pointer',
                    background: '#f9fafb'
                  }}
                />
                {attachments.length > 0 && (
                  <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {attachments.map((file, idx) => (
                      <div key={idx} style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '8px 12px',
                        background: '#eff6ff',
                        borderRadius: 6,
                        fontSize: 13
                      }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span>📎</span>
                          {file}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeAttachment(idx)}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: '#dc2626',
                            cursor: 'pointer',
                            fontSize: 16,
                            padding: 4
                          }}
                        >×</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </FormField>
            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              <button type="submit" style={{ 
                flex: 1,
                background: '#667eea',
                color: '#fff',
                border: 'none',
                padding: '12px',
                borderRadius: 8,
                cursor: 'pointer',
                fontSize: 14,
                fontWeight: 600
              }}>
                {editingId ? 'Save Changes' : 'Create Track'}
              </button>
              <button type="button" onClick={() => { setShowModal(false); resetForm(); }} style={{ 
                flex: 1,
                background: '#e5e7eb',
                color: '#4b5563',
                border: 'none',
                padding: '12px',
                borderRadius: 8,
                cursor: 'pointer',
                fontSize: 14,
                fontWeight: 600
              }}>
                Cancel
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

function StatsCard({ title, value, change, icon, color, bgColor }) {
  return (
    <div style={{ 
      background: '#fff',
      borderRadius: 12,
      padding: 20,
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{ 
        position: 'absolute',
        top: -10,
        right: -10,
        width: 80,
        height: 80,
        background: bgColor,
        borderRadius: '50%',
        opacity: 0.5
      }}></div>
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
          <div style={{ 
            fontSize: 32,
            width: 56,
            height: 56,
            background: bgColor,
            borderRadius: 12,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>{icon}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, color: '#6b7280', fontWeight: 600, marginBottom: 4 }}>{title}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: '#1f2937' }}>{value}</div>
          </div>
        </div>
        <div style={{ 
          fontSize: 13,
          color: change.startsWith('+') ? '#10b981' : '#6b7280',
          fontWeight: 600
        }}>{change} from last month</div>
      </div>
    </div>
  );
}

function ProgressBar({ label, value, total, color }) {
  const percentage = total > 0 ? (value / total) * 100 : 0;
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <span style={{ fontSize: 13, color: '#6b7280', fontWeight: 600 }}>{label}</span>
        <span style={{ fontSize: 13, color: '#1f2937', fontWeight: 700 }}>{value}</span>
      </div>
      <div style={{ 
        width: '100%',
        height: 10,
        background: '#f3f4f6',
        borderRadius: 10,
        overflow: 'hidden'
      }}>
        <div style={{ 
          width: `${percentage}%`,
          height: '100%',
          background: color,
          borderRadius: 10,
          transition: 'width 0.3s'
        }}></div>
      </div>
    </div>
  );
}

function QuickStat({ icon, label, value, change }) {
  return (
    <div style={{ 
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: 12,
      background: '#f9fafb',
      borderRadius: 8
    }}>
      <div style={{ fontSize: 24 }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 2 }}>{label}</div>
        <div style={{ fontSize: 20, fontWeight: 700, color: '#1f2937' }}>{value}</div>
      </div>
      <div style={{ fontSize: 12, color: '#10b981', fontWeight: 600 }}>{change}</div>
    </div>
  );
}

function MiniStat({ label, value }) {
  return (
    <div style={{ 
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '8px 12px',
      background: 'rgba(255,255,255,0.2)',
      borderRadius: 8
    }}>
      <span style={{ fontSize: 14 }}>{label}</span>
      <span style={{ fontSize: 18, fontWeight: 700 }}>{value}</span>
    </div>
  );
}

function ApplicantStatusBadge({ status }){
  const colors = {
    'pending': { bg: '#fef3c7', text: '#92400e', label: 'Pending' },
    'in-progress': { bg: '#dbeafe', text: '#1e40af', label: 'Interviewing' },
    'completed': { bg: '#d1fae5', text: '#065f46', label: 'Hired' },
    'cancelled': { bg: '#fee2e2', text: '#991b1b', label: 'Rejected' }
  };
  const c = colors[status] || colors.pending;
  return (
    <span style={{ 
      padding: '6px 14px',
      borderRadius: 20,
      background: c.bg,
      color: c.text,
      fontSize: 12,
      fontWeight: 700,
      textTransform: 'capitalize'
    }}>
      {c.label}
    </span>
  );
}


function Modal({ children, onClose }){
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
      zIndex: 1000
    }} onClick={onClose}>
      <div style={{ 
        background: '#fff',
        borderRadius: 12,
        padding: 30,
        maxWidth: 500,
        width: '90%',
        maxHeight: '90vh',
        overflow: 'auto'
      }} onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}

function FormField({ label, required, children }){
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: 'block', marginBottom: 6, fontSize: 14, fontWeight: 600, color: '#374151' }}>
        {label} {required && <span style={{ color: '#ef4444' }}>*</span>}
      </label>
      {children}
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  border: '1px solid #d1d5db',
  borderRadius: 8,
  fontSize: 14,
  boxSizing: 'border-box',
  fontFamily: 'inherit'
};

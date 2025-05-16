    import React, { useState } from 'react';

// Advanced statistics dummy data
     const advancedStats = {
  reportsPerCycle: [
    { cycle: '2023', accepted: 120, rejected: 15, flagged: 8 },
    { cycle: '2024', accepted: 98, rejected: 22, flagged: 12 }
  ],
  averageReviewTime: '3.2 days',
  mostUsedCourses: [
    { name: 'Web Development', count: 54 },
    { name: 'Data Structures', count: 47 },
    { name: 'Software Engineering', count: 39 }
  ],
  topRatedCompanies: [
    { name: 'TechCorp', rating: 4.8 },
    { name: 'Orange Egypt', rating: 4.6 },
    { name: 'Siemens', rating: 4.5 }
  ],
  topCompaniesByInternships: [
    { name: 'TechCorp', count: 32 },
    { name: 'Siemens', count: 28 },
    { name: 'Orange Egypt', count: 25 }
  ]
};

// Add state for appointments (dummy data)
const [appointments, setAppointments] = useState([
  { id: 1, student: 'Ziad Khaled', date: '2024-07-01', time: '14:00', reason: 'Career guidance', status: 'pending', online: false },
  { id: 2, student: 'Lina Farouk', date: '2024-07-02', time: '11:00', reason: 'Report clarification', status: 'pending', online: false }
]);

// Add state for notification
const [notification, setNotification] = useState('');

const handleDownloadStatsPDF = () => {
  setNotification('Statistics report downloaded as PDF (simulated)!');
};

const handleAcceptAppointment = (id) => {
  setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'accepted' } : a));
  setNotification('Appointment accepted!');
};
const handleRejectAppointment = (id) => {
  setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'rejected' } : a));
  setNotification('Appointment rejected.');
};
const handleToggleOnline = (id) => {
  setAppointments(prev => prev.map(a => a.id === id ? { ...a, online: !a.online } : a));
};

// In the statistics tab, show advanced statistics
{tab === 'statistics' && (
  <>
    <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', marginBottom: 18 }}>Advanced Real-Time Statistics</div>
    <div style={{ marginBottom: 18 }}>
      <b>Reports per Cycle:</b>
      <ul style={{ margin: 0, paddingLeft: 18 }}>
        {advancedStats.reportsPerCycle.map(cycle => (
          <li key={cycle.cycle}>
            <b>{cycle.cycle}:</b> Accepted: {cycle.accepted}, Rejected: {cycle.rejected}, Flagged: {cycle.flagged}
          </li>
        ))}
      </ul>
    </div>
    <div style={{ marginBottom: 18 }}><b>Average Review Time:</b> {advancedStats.averageReviewTime}</div>
    <div style={{ marginBottom: 18 }}>
      <b>Most Frequently Used Courses in Internships:</b>
      <ul style={{ margin: 0, paddingLeft: 18 }}>
        {advancedStats.mostUsedCourses.map(c => (
          <li key={c.name}>{c.name} ({c.count} internships)</li>
        ))}
      </ul>
    </div>
    <div style={{ marginBottom: 18 }}>
      <b>Top Rated Companies (by student evaluations):</b>
      <ul style={{ margin: 0, paddingLeft: 18 }}>
        {advancedStats.topRatedCompanies.map(c => (
          <li key={c.name}>{c.name} (Rating: {c.rating})</li>
        ))}
      </ul>
    </div>
    <div style={{ marginBottom: 18 }}>
      <b>Top Companies by Internship Count:</b>
      <ul style={{ margin: 0, paddingLeft: 18 }}>
        {advancedStats.topCompaniesByInternships.map(c => (
          <li key={c.name}>{c.name} ({c.count} internships)</li>
        ))}
      </ul>
    </div>
    <div style={{ marginTop: 24 }}>
      <button style={{ background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 28px', fontWeight: 700, fontSize: 16, cursor: 'pointer' }} onClick={handleDownloadStatsPDF}>
        Download Statistics Report as PDF
      </button>
    </div>
    {notification && (
      <div style={{ marginTop: 18, background: '#bbf7d0', color: '#059669', borderRadius: 8, padding: '14px 28px', fontWeight: 700, fontSize: 16, boxShadow: '0 2px 8px #05966922' }}>{notification}</div>
    )}
  </>
)}

// Add Appointments tab button
<button className={`scad-tab-btn${tab === 'appointments' ? ' active' : ''}`} onClick={() => setTab('appointments')}>📅 Appointments</button>

// Add Appointments tab content
{tab === 'appointments' && (
  <>
    <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', marginBottom: 18 }}>Appointments with PRO Students</div>
    <ul className="scad-card-list">
      {appointments.length === 0 && <li className="scad-card-item">No appointments yet.</li>}
      {appointments.map(a => (
        <li key={a.id} className="scad-card-item">
          <div><b>Student:</b> {a.student}</div>
          <div><b>Date:</b> {a.date} <b>Time:</b> {a.time}</div>
          <div><b>Reason:</b> {a.reason}</div>
          <div><b>Status:</b> <span style={{ color: a.status === 'accepted' ? '#059669' : a.status === 'rejected' ? '#dc2626' : '#fbbf24', fontWeight: 600 }}>{a.status}</span></div>
          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            {a.status === 'pending' && <button className="scad-tab-btn" style={{ background: '#059669', color: '#fff' }} onClick={() => handleAcceptAppointment(a.id)}>Accept</button>}
            {a.status === 'pending' && <button className="scad-tab-btn" style={{ background: '#dc2626', color: '#fff' }} onClick={() => handleRejectAppointment(a.id)}>Reject</button>}
            {a.status === 'accepted' && <button className="scad-tab-btn" style={{ background: a.online ? '#059669' : '#64748b', color: '#fff' }} onClick={() => handleToggleOnline(a.id)}>{a.online ? 'You are Online' : 'Go Online for Call'}</button>}
          </div>
        </li>
      ))}
    </ul>
    {notification && (
      <div style={{ marginTop: 18, background: '#bbf7d0', color: '#059669', borderRadius: 8, padding: '14px 28px', fontWeight: 700, fontSize: 16, boxShadow: '0 2px 8px #05966922' }}>{notification}</div>
    )}
  </>
)} 
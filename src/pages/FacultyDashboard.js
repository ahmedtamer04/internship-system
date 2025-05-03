import React, { useState } from 'react';

function FacultyDashboard() {
  // Dummy data for reports
  const [reports, setReports] = useState([
    {
      id: 1,
      student: 'Ziad Khaled',
      major: 'Media Engineering',
      title: 'AI Internship Experience',
      status: 'Pending',
      feedback: '',
      details: 'Worked on AI models at TechCorp.',
      clarification: '',
    },
    {
      id: 2,
      student: 'Lina Farouk',
      major: 'Computer Science',
      title: 'Web Dev Internship',
      status: 'Flagged',
      feedback: 'Please clarify your project scope.',
      details: 'Frontend development at Orange Egypt.',
      clarification: '',
    },
    {
      id: 3,
      student: 'Mariam Samir',
      major: 'Media Engineering',
      title: 'Research Internship',
      status: 'Accepted',
      feedback: 'Excellent work!',
      details: 'Research at GUC Labs.',
      clarification: '',
    },
  ]);
  const [statusFilter, setStatusFilter] = useState('');
  const [majorFilter, setMajorFilter] = useState('');
  const [selectedReport, setSelectedReport] = useState(null);
  const [clarificationDraft, setClarificationDraft] = useState('');
  const [statistics, setStatistics] = useState({
    accepted: 1,
    flagged: 1,
    rejected: 0,
    total: 3,
    topMajors: ['Media Engineering', 'Computer Science'],
  });

  // Filtered reports
  const filteredReports = reports.filter(r =>
    (statusFilter === '' || r.status === statusFilter) &&
    (majorFilter === '' || r.major === majorFilter)
  );

  // Set report status
  const handleSetStatus = (id, status) => {
    setReports(reports.map(r => r.id === id ? { ...r, status } : r));
  };

  // Set feedback
  const handleSetFeedback = (id, feedback) => {
    setReports(reports.map(r => r.id === id ? { ...r, feedback } : r));
  };

  // Submit clarification
  const handleClarification = (id) => {
    setReports(reports.map(r => r.id === id ? { ...r, clarification: clarificationDraft } : r));
    setClarificationDraft('');
    alert('Clarification submitted!');
  };

  // Generate statistics (dummy)
  const handleGenerateStats = () => {
    alert('📊 Statistics downloaded (simulated)!');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Faculty Member Dashboard</h2>

      {/* --- FILTER SECTION --- */}
      <h3>Filter Reports</h3>
      <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
        <option value=''>All Statuses</option>
        <option value='Pending'>Pending</option>
        <option value='Accepted'>Accepted</option>
        <option value='Rejected'>Rejected</option>
        <option value='Flagged'>Flagged</option>
      </select>
      <select value={majorFilter} onChange={e => setMajorFilter(e.target.value)} style={{ marginLeft: '10px' }}>
        <option value=''>All Majors</option>
        <option value='Media Engineering'>Media Engineering</option>
        <option value='Computer Science'>Computer Science</option>
      </select>

      {/* --- REPORTS LIST --- */}
      <h3 style={{ marginTop: '20px' }}>Submitted Reports</h3>
      <ul>
        {filteredReports.map(r => (
          <li key={r.id} style={{ marginBottom: '10px' }}>
            <strong>{r.title}</strong> by {r.student} ({r.major}) - Status: <b>{r.status}</b>
            <button style={{ marginLeft: '10px' }} onClick={() => setSelectedReport(r)}>View Details</button>
          </li>
        ))}
      </ul>

      {/* --- REPORT DETAILS & ACTIONS --- */}
      {selectedReport && (
        <div style={{ border: '1px solid #ccc', padding: 15, borderRadius: 8, marginTop: 20 }}>
          <h3>Report Details</h3>
          <p><strong>Student:</strong> {selectedReport.student}</p>
          <p><strong>Major:</strong> {selectedReport.major}</p>
          <p><strong>Title:</strong> {selectedReport.title}</p>
          <p><strong>Status:</strong> {selectedReport.status}</p>
          <p><strong>Details:</strong> {selectedReport.details}</p>
          <p><strong>Feedback:</strong> {selectedReport.feedback}</p>
          <p><strong>Clarification:</strong> {selectedReport.clarification || 'None'}</p>

          <div style={{ marginTop: 10 }}>
            <label>Set Status: </label>
            <select value={selectedReport.status} onChange={e => handleSetStatus(selectedReport.id, e.target.value)}>
              <option value='Pending'>Pending</option>
              <option value='Accepted'>Accepted</option>
              <option value='Rejected'>Rejected</option>
              <option value='Flagged'>Flagged</option>
            </select>
          </div>

          <div style={{ marginTop: 10 }}>
            <label>Feedback: </label>
            <input
              value={selectedReport.feedback}
              onChange={e => handleSetFeedback(selectedReport.id, e.target.value)}
              placeholder='Write feedback...'
            />
          </div>

          {(selectedReport.status === 'Flagged' || selectedReport.status === 'Rejected') && (
            <div style={{ marginTop: 10 }}>
              <label>Submit Clarification: </label>
              <input
                value={clarificationDraft}
                onChange={e => setClarificationDraft(e.target.value)}
                placeholder='Clarification message...'
              />
              <button onClick={() => handleClarification(selectedReport.id)}>Submit</button>
            </div>
          )}

          <button style={{ marginTop: 15 }} onClick={() => setSelectedReport(null)}>Close</button>
        </div>
      )}

      {/* --- STATISTICS SECTION --- */}
      <hr />
      <h3>Real-Time Statistics</h3>
      <p><strong>Total Reports:</strong> {statistics.total}</p>
      <p><strong>Accepted:</strong> {statistics.accepted}</p>
      <p><strong>Flagged:</strong> {statistics.flagged}</p>
      <p><strong>Rejected:</strong> {statistics.rejected}</p>
      <p><strong>Top Majors:</strong> {statistics.topMajors.join(', ')}</p>
      <button onClick={handleGenerateStats}>Download Statistics</button>
    </div>
  );
}

export default FacultyDashboard; 
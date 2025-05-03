import React, { useState } from 'react';

function SCADDashboard() {
  // Tabs
  const [tab, setTab] = useState('companies');

  // Dummy data
  const [companies, setCompanies] = useState([
    { id: 1, name: 'TechCorp', industry: 'Software', status: 'Pending', logo: '🖥️', size: 'Medium' },
    { id: 2, name: 'Orange Egypt', industry: 'Telecom', status: 'Pending', logo: '📱', size: 'Large' },
    { id: 3, name: 'Siemens', industry: 'Engineering', status: 'Approved', logo: '⚙️', size: 'Large' },
  ]);
  const [students, setStudents] = useState([
    { id: 1, name: 'Ziad Khaled', major: 'Media Engineering', semester: 6, status: 'Active', email: 'ziad@guc.com' },
    { id: 2, name: 'Lina Farouk', major: 'Computer Science', semester: 8, status: 'Active', email: 'lina@guc.com' },
    { id: 3, name: 'Mariam Samir', major: 'Media Engineering', semester: 7, status: 'Graduated', email: 'mariam@guc.com' },
  ]);
  const [reports, setReports] = useState([
    { id: 1, student: 'Ziad Khaled', major: 'Media Engineering', title: 'AI Internship Experience', status: 'Pending', details: 'Worked on AI models at TechCorp.', clarification: '' },
    { id: 2, student: 'Lina Farouk', major: 'Computer Science', title: 'Web Dev Internship', status: 'Flagged', details: 'Frontend development at Orange Egypt.', clarification: '' },
    { id: 3, student: 'Mariam Samir', major: 'Media Engineering', title: 'Research Internship', status: 'Accepted', details: 'Research at GUC Labs.', clarification: '' },
  ]);
  const [cycleStart, setCycleStart] = useState('');
  const [cycleEnd, setCycleEnd] = useState('');
  const [cycleSet, setCycleSet] = useState(false);
  const [notification, setNotification] = useState('');
  const [companySearch, setCompanySearch] = useState('');
  const [companyIndustry, setCompanyIndustry] = useState('');
  const [studentSearch, setStudentSearch] = useState('');
  const [studentMajor, setStudentMajor] = useState('');
  const [reportStatus, setReportStatus] = useState('');
  const [reportMajor, setReportMajor] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedReport, setSelectedReport] = useState(null);
  const [clarificationDraft, setClarificationDraft] = useState('');
  const [statistics] = useState({
    totalCompanies: 3,
    totalStudents: 3,
    totalReports: 3,
    accepted: 1,
    flagged: 1,
    rejected: 0,
    topMajors: ['Media Engineering', 'Computer Science'],
  });

  // Company actions
  const handleCompanyDecision = (id, decision) => {
    setCompanies(companies.map(c => c.id === id ? { ...c, status: decision } : c));
    setNotification(`Company ${decision === 'Approved' ? 'approved' : 'rejected'}!`);
  };

  // Student profile
  const handleViewStudent = (student) => setSelectedStudent(student);

  // Report clarification
  const handleClarification = (id) => {
    setReports(reports.map(r => r.id === id ? { ...r, clarification: clarificationDraft } : r));
    setClarificationDraft('');
    setNotification('Clarification submitted!');
  };

  // Download statistics
  const handleDownloadStats = () => {
    setNotification('📊 Statistics downloaded (simulated)!');
  };

  // Filtered data
  const filteredCompanies = companies.filter(c =>
    c.name.toLowerCase().includes(companySearch.toLowerCase()) &&
    (companyIndustry === '' || c.industry === companyIndustry)
  );
  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(studentSearch.toLowerCase()) &&
    (studentMajor === '' || s.major === studentMajor)
  );
  const filteredReports = reports.filter(r =>
    (reportStatus === '' || r.status === reportStatus) &&
    (reportMajor === '' || r.major === reportMajor)
  );

  return (
    <div style={{ padding: '20px' }}>
      <h2>SCAD Office Dashboard</h2>
      {/* Tabs */}
      <div style={{ marginBottom: 20 }}>
        <button onClick={() => setTab('companies')}>Companies</button>
        <button onClick={() => setTab('students')} style={{ marginLeft: 10 }}>Students</button>
        <button onClick={() => setTab('reports')} style={{ marginLeft: 10 }}>Reports</button>
        <button onClick={() => setTab('cycle')} style={{ marginLeft: 10 }}>Cycle</button>
        <button onClick={() => setTab('statistics')} style={{ marginLeft: 10 }}>Statistics</button>
      </div>
      {notification && <div style={{ background: '#e0ffe0', padding: 10, marginBottom: 10 }}>{notification}</div>}

      {/* Companies Tab */}
      {tab === 'companies' && (
        <div>
          <h3>Companies Applying to Join</h3>
          <input placeholder="Search by name" value={companySearch} onChange={e => setCompanySearch(e.target.value)} style={{ marginRight: 10 }} />
          <select value={companyIndustry} onChange={e => setCompanyIndustry(e.target.value)}>
            <option value=''>All Industries</option>
            <option value='Software'>Software</option>
            <option value='Telecom'>Telecom</option>
            <option value='Engineering'>Engineering</option>
          </select>
          <ul>
            {filteredCompanies.map(c => (
              <li key={c.id} style={{ marginBottom: 10 }}>
                {c.logo} <strong>{c.name}</strong> ({c.industry}, {c.size}) - Status: <b>{c.status}</b>
                <button style={{ marginLeft: 10 }} onClick={() => handleCompanyDecision(c.id, 'Approved')}>Approve</button>
                <button style={{ marginLeft: 5 }} onClick={() => handleCompanyDecision(c.id, 'Rejected')}>Reject</button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Students Tab */}
      {tab === 'students' && (
        <div>
          <h3>All Students</h3>
          <input placeholder="Search by name" value={studentSearch} onChange={e => setStudentSearch(e.target.value)} style={{ marginRight: 10 }} />
          <select value={studentMajor} onChange={e => setStudentMajor(e.target.value)}>
            <option value=''>All Majors</option>
            <option value='Media Engineering'>Media Engineering</option>
            <option value='Computer Science'>Computer Science</option>
          </select>
          <ul>
            {filteredStudents.map(s => (
              <li key={s.id} style={{ marginBottom: 10 }}>
                <strong>{s.name}</strong> ({s.major}, Semester {s.semester}) - Status: {s.status}
                <button style={{ marginLeft: 10 }} onClick={() => handleViewStudent(s)}>View Profile</button>
              </li>
            ))}
          </ul>
          {selectedStudent && (
            <div style={{ border: '1px solid #ccc', padding: 15, borderRadius: 8, marginTop: 20 }}>
              <h3>Student Profile</h3>
              <p><strong>Name:</strong> {selectedStudent.name}</p>
              <p><strong>Email:</strong> {selectedStudent.email}</p>
              <p><strong>Major:</strong> {selectedStudent.major}</p>
              <p><strong>Semester:</strong> {selectedStudent.semester}</p>
              <p><strong>Status:</strong> {selectedStudent.status}</p>
              <button style={{ marginTop: 10 }} onClick={() => setSelectedStudent(null)}>Close</button>
            </div>
          )}
        </div>
      )}

      {/* Reports Tab */}
      {tab === 'reports' && (
        <div>
          <h3>All Submitted Reports</h3>
          <select value={reportStatus} onChange={e => setReportStatus(e.target.value)} style={{ marginRight: 10 }}>
            <option value=''>All Statuses</option>
            <option value='Pending'>Pending</option>
            <option value='Accepted'>Accepted</option>
            <option value='Rejected'>Rejected</option>
            <option value='Flagged'>Flagged</option>
          </select>
          <select value={reportMajor} onChange={e => setReportMajor(e.target.value)}>
            <option value=''>All Majors</option>
            <option value='Media Engineering'>Media Engineering</option>
            <option value='Computer Science'>Computer Science</option>
          </select>
          <ul>
            {filteredReports.map(r => (
              <li key={r.id} style={{ marginBottom: 10 }}>
                <strong>{r.title}</strong> by {r.student} ({r.major}) - Status: <b>{r.status}</b>
                <button style={{ marginLeft: 10 }} onClick={() => setSelectedReport(r)}>View Details</button>
              </li>
            ))}
          </ul>
          {selectedReport && (
            <div style={{ border: '1px solid #ccc', padding: 15, borderRadius: 8, marginTop: 20 }}>
              <h3>Report Details</h3>
              <p><strong>Student:</strong> {selectedReport.student}</p>
              <p><strong>Major:</strong> {selectedReport.major}</p>
              <p><strong>Title:</strong> {selectedReport.title}</p>
              <p><strong>Status:</strong> {selectedReport.status}</p>
              <p><strong>Details:</strong> {selectedReport.details}</p>
              <p><strong>Clarification:</strong> {selectedReport.clarification || 'None'}</p>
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
              <button style={{ marginTop: 10 }} onClick={() => setSelectedReport(null)}>Close</button>
            </div>
          )}
        </div>
      )}

      {/* Cycle Tab */}
      {tab === 'cycle' && (
        <div>
          <h3>Set Internship Cycle Dates</h3>
          <label>Start Date: </label>
          <input type="date" value={cycleStart} onChange={e => setCycleStart(e.target.value)} /><br />
          <label>End Date: </label>
          <input type="date" value={cycleEnd} onChange={e => setCycleEnd(e.target.value)} /><br />
          <button
            onClick={() => {
              setCycleSet(true);
              setNotification(`📢 Internship cycle set! Start: ${cycleStart} End: ${cycleEnd}`);
            }}
            style={{ marginTop: '5px' }}
          >
            Set Cycle
          </button>
          {cycleSet && (
            <p style={{ color: 'green' }}>
              ✅ Internship cycle set from <strong>{cycleStart}</strong> to <strong>{cycleEnd}</strong>
            </p>
          )}
        </div>
      )}

      {/* Statistics Tab */}
      {tab === 'statistics' && (
        <div>
          <h3>Real-Time Statistics</h3>
          <p><strong>Total Companies:</strong> {statistics.totalCompanies}</p>
          <p><strong>Total Students:</strong> {statistics.totalStudents}</p>
          <p><strong>Total Reports:</strong> {statistics.totalReports}</p>
          <p><strong>Accepted Reports:</strong> {statistics.accepted}</p>
          <p><strong>Flagged Reports:</strong> {statistics.flagged}</p>
          <p><strong>Rejected Reports:</strong> {statistics.rejected}</p>
          <p><strong>Top Majors:</strong> {statistics.topMajors.join(', ')}</p>
          <button onClick={handleDownloadStats}>Download Statistics</button>
        </div>
      )}
    </div>
  );
}

export default SCADDashboard;

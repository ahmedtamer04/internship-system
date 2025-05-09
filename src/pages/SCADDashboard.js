import React, { useState } from 'react';
import { FaBuilding, FaUserGraduate, FaFileAlt, FaCalendarAlt, FaChartBar, FaCheckCircle, FaTimesCircle, FaIndustry, FaUsers, FaEnvelope, FaDownload, FaInfoCircle } from 'react-icons/fa';
import scadLogo from '../assets/scad logo.png';

function SCADDashboard() {
  // Tabs
  const [tab, setTab] = useState('companies');

  // Dummy data
  const [companies, setCompanies] = useState([
    { id: 1, name: 'TechCorp', industry: 'Software', status: 'Pending', logo: '🖥️', size: 'Medium' },
    { id: 2, name: 'Orange Egypt', industry: 'Telecom', status: 'Pending', logo: '📱', size: 'Large' },
    { id: 3, name: 'Siemens', industry: 'Engineering', status: 'Approved', logo: '⚙️', size: 'Large' },
  ]);
  const [students] = useState([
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
  const [showCompanyDetails, setShowCompanyDetails] = useState(null);
  const [internships] = useState([
    { id: 1, company: 'TechCorp', title: 'Frontend Developer', duration: '3 months' },
    { id: 2, company: 'Orange Egypt', title: 'DevOps Intern', duration: '2 months' },
    { id: 3, company: 'Siemens', title: 'Embedded Systems Intern', duration: '4 months' }
  ]);
  const [studentStatus, setStudentStatus] = useState('');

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
    <>
      <style>{`
        @media (max-width: 900px) {
          .scad-split-root { flex-direction: column !important; }
          .scad-split-left, .scad-split-right { min-width: 0 !important; width: 100% !important; max-width: 100vw !important; min-height: unset !important; height: auto !important; justify-content: flex-start !important; padding: 32px 0 !important; }
          .scad-split-left { align-items: center !important; padding-bottom: 0 !important; }
          .scad-card { margin-top: 0 !important; }
        }
        .scad-split-left, .scad-split-right { animation: fadeInSplit 1.2s cubic-bezier(.39,.575,.56,1.000) 1; }
        @keyframes fadeInSplit { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: none; } }
        .scad-card input:focus, .scad-card select:focus { outline: 2px solid #2563eb; box-shadow: 0 0 0 2px #c7d2fe; }
        .scad-about-box { box-shadow: 0 4px 32px #1e3a8a33; transition: box-shadow 0.3s; }
        .scad-tabs { display: flex; gap: 10px; margin-bottom: 24px; }
        .scad-tab-btn { background: #f1f5f9; color: #2563eb; border: none; border-radius: 999px; padding: 10px 22px; font-weight: 700; font-size: 15px; cursor: pointer; transition: background 0.2s, color 0.2s; }
        .scad-tab-btn.active, .scad-tab-btn:focus { background: #2563eb; color: #fff; outline: none; }
        .scad-section { width: 100%; min-height: 320px; }
        .scad-card-list { display: flex; flex-direction: column; gap: 18px; margin: 0; padding: 0; list-style: none; }
        .scad-card-item { background: #f9fafb; border-radius: 16px; box-shadow: 0 2px 16px #c7d2fe22; padding: 22px 28px; border: 1.5px solid #e0e7ff; display: flex; flex-direction: column; gap: 8px; }
        .scad-card-item .actions { margin-top: 8px; display: flex; gap: 10px; }
        .scad-status-badge { display: inline-block; border-radius: 8px; padding: 2px 10px; font-size: 13px; font-weight: 600; margin-left: 8px; }
        .scad-status-badge.Pending { background: #fef9c3; color: #b45309; }
        .scad-status-badge.Approved, .scad-status-badge.Accepted { background: #bbf7d0; color: #059669; }
        .scad-status-badge.Flagged { background: #fee2e2; color: #dc2626; }
        .scad-status-badge.Rejected { background: #fca5a5; color: #dc2626; }
        .scad-modal-bg { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.18); z-index: 9999; display: flex; align-items: center; justify-content: center; }
        .scad-modal { background: #fff; border-radius: 16px; padding: 2rem 2.5rem; min-width: 320px; box-shadow: 0 8px 32px #0005; font-size: 17px; font-weight: 500; outline: 3px solid #2563eb; color: #1e293b; }
        .scad-toast { position: fixed; top: 32px; right: 32px; background: #bbf7d0; color: #059669; border-radius: 8px; padding: 14px 28px; font-weight: 700; font-size: 16px; box-shadow: 0 2px 8px #05966922; z-index: 9999; display: flex; align-items: center; gap: 10px; }
      `}</style>
      <div className="scad-split-root" style={{ minHeight: '100vh', width: '100vw', display: 'flex', flexDirection: 'row', background: 'linear-gradient(120deg, #1e3a8a 0%, #2563eb 50%, #7c3aed 100%)', fontFamily: 'Segoe UI, Arial, sans-serif' }}>
        {/* Left Side: Branding & Info */}
        <div className="scad-split-left" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', background: 'none', minWidth: 0, position: 'relative', overflow: 'hidden', padding: '0 0 0 0' }}>
          <img src={scadLogo} alt="SCAD GUC Logo" style={{ width: 220, marginBottom: 32, borderRadius: 14, boxShadow: '0 4px 24px #0002' }} />
          <span style={{ fontWeight: 800, fontSize: 38, letterSpacing: 1.2, textShadow: '0 2px 8px #7c3aed55', marginBottom: 14 }}>SCAD Office Dashboard</span>
          <span style={{ fontSize: 19, fontWeight: 600, color: '#e0e7ff', textShadow: '0 2px 8px #1e3a8a55', marginBottom: 22 }}>
            Manage companies, students, reports, and internships with ease.
          </span>
          <div className="scad-about-box" style={{ maxWidth: 370, color: '#e0e7ff', fontSize: 16, textAlign: 'center', lineHeight: 1.7, background: 'rgba(30,58,138,0.18)', borderRadius: 12, padding: '20px 22px', marginBottom: 0 }}>
            Oversee the entire internship process, approve companies, review student progress, and ensure a smooth experience for all stakeholders.
          </div>
          <div style={{ marginTop: 32, color: '#e0e7ff', fontSize: 15, fontStyle: 'italic', textAlign: 'center', maxWidth: 340 }}>
            &quot;Leadership is not a position or a title, it is action and example.&quot;
          </div>
        </div>
        {/* Right Side: Dashboard Card */}
        <div className="scad-split-right" style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.04)', padding: '0 0 0 0' }}>
          <section className="scad-card" aria-label="SCAD Office Dashboard Card" style={{ background: '#fff', borderRadius: 20, boxShadow: '0 8px 32px 0 rgba(30,58,138,0.13)', padding: '3.2rem 2.5rem', minWidth: 340, maxWidth: 650, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#1e293b', position: 'relative', zIndex: 2, marginTop: 0 }}>
            {/* Tabs */}
            <div className="scad-tabs">
              <button className={`scad-tab-btn${tab === 'companies' ? ' active' : ''}`} onClick={() => setTab('companies')}><FaBuilding style={{ marginRight: 6 }} /> Companies</button>
              <button className={`scad-tab-btn${tab === 'students' ? ' active' : ''}`} onClick={() => setTab('students')}><FaUserGraduate style={{ marginRight: 6 }} /> Students</button>
              <button className={`scad-tab-btn${tab === 'reports' ? ' active' : ''}`} onClick={() => setTab('reports')}><FaFileAlt style={{ marginRight: 6 }} /> Reports</button>
              <button className={`scad-tab-btn${tab === 'internships' ? ' active' : ''}`} onClick={() => setTab('internships')}><FaCalendarAlt style={{ marginRight: 6 }} /> Internships</button>
              <button className={`scad-tab-btn${tab === 'cycle' ? ' active' : ''}`} onClick={() => setTab('cycle')}><FaCalendarAlt style={{ marginRight: 6 }} /> Cycle</button>
              <button className={`scad-tab-btn${tab === 'statistics' ? ' active' : ''}`} onClick={() => setTab('statistics')}><FaChartBar style={{ marginRight: 6 }} /> Statistics</button>
            </div>
            <div className="scad-section">
              {/* Companies Tab */}
              {tab === 'companies' && (
                <>
                  <div style={{ marginBottom: 18, display: 'flex', gap: 10 }}>
                    <input className="explore-pill" placeholder="Search by name" value={companySearch} onChange={e => setCompanySearch(e.target.value)} />
                    <select className="explore-pill" value={companyIndustry} onChange={e => setCompanyIndustry(e.target.value)}>
                      <option value=''>All Industries</option>
                      <option value='Software'>Software</option>
                      <option value='Telecom'>Telecom</option>
                      <option value='Engineering'>Engineering</option>
                    </select>
                  </div>
                  <ul className="scad-card-list">
                    {filteredCompanies.map(c => (
                      <li key={c.id} className="scad-card-item">
                        <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', display: 'flex', alignItems: 'center', gap: 8 }}>{c.logo} {c.name} <span className={`scad-status-badge ${c.status}`}>{c.status}</span></div>
                        <div><FaIndustry style={{ marginRight: 6 }} /> {c.industry} &nbsp; <FaUsers style={{ marginLeft: 12, marginRight: 6 }} /> {c.size}</div>
                        <div className="actions">
                          <button className="scad-tab-btn" style={{ background: '#059669', color: '#fff' }} onClick={() => handleCompanyDecision(c.id, 'Approved')}>Approve</button>
                          <button className="scad-tab-btn" style={{ background: '#dc2626', color: '#fff' }} onClick={() => handleCompanyDecision(c.id, 'Rejected')}>Reject</button>
                          <button className="scad-tab-btn" onClick={() => setShowCompanyDetails(c)}>View Details</button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  {showCompanyDetails && (
                    <div className="scad-modal-bg" onClick={() => setShowCompanyDetails(null)}>
                      <div className="scad-modal" onClick={e => e.stopPropagation()}>
                        <h4>Company Details</h4>
                        <p><strong>Name:</strong> {showCompanyDetails.name}</p>
                        <p><strong>Industry:</strong> {showCompanyDetails.industry}</p>
                        <p><strong>Size:</strong> {showCompanyDetails.size}</p>
                        <p><strong>Status:</strong> {showCompanyDetails.status}</p>
                        <p><strong>Logo:</strong> {showCompanyDetails.logo}</p>
                        <button className="scad-tab-btn" style={{ marginTop: 10 }} onClick={() => setShowCompanyDetails(null)}>Close</button>
                      </div>
                    </div>
                  )}
                </>
              )}
              {/* Students Tab */}
              {tab === 'students' && (
                <>
                  <div style={{ marginBottom: 18, display: 'flex', gap: 10 }}>
                    <input className="explore-pill" placeholder="Search by name" value={studentSearch} onChange={e => setStudentSearch(e.target.value)} />
                    <select className="explore-pill" value={studentMajor} onChange={e => setStudentMajor(e.target.value)}>
                      <option value=''>All Majors</option>
                      <option value='Media Engineering'>Media Engineering</option>
                      <option value='Computer Science'>Computer Science</option>
                    </select>
                    <select className="explore-pill" value={studentStatus} onChange={e => setStudentStatus(e.target.value)}>
                      <option value=''>All Statuses</option>
                      <option value='Active'>Active</option>
                      <option value='Graduated'>Graduated</option>
                      <option value='Completed Internship'>Completed Internship</option>
                    </select>
                  </div>
                  <ul className="scad-card-list">
                    {filteredStudents.filter(s => studentStatus === '' || s.status === studentStatus).map(s => (
                      <li key={s.id} className="scad-card-item">
                        <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb' }}>{s.name} <span className="scad-status-badge" style={{ background: '#f1f5f9', color: '#2563eb' }}>{s.status}</span></div>
                        <div><FaUserGraduate style={{ marginRight: 6 }} /> {s.major}, Semester {s.semester}</div>
                        <div><FaEnvelope style={{ marginRight: 6 }} /> {s.email}</div>
                        <div className="actions">
                          <button className="scad-tab-btn" onClick={() => handleViewStudent(s)}>View Profile</button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  {selectedStudent && (
                    <div className="scad-modal-bg" onClick={() => setSelectedStudent(null)}>
                      <div className="scad-modal" onClick={e => e.stopPropagation()}>
                        <h3>Student Profile</h3>
                        <p><strong>Name:</strong> {selectedStudent.name}</p>
                        <p><strong>Email:</strong> {selectedStudent.email}</p>
                        <p><strong>Major:</strong> {selectedStudent.major}</p>
                        <p><strong>Semester:</strong> {selectedStudent.semester}</p>
                        <p><strong>Status:</strong> {selectedStudent.status}</p>
                        <button className="scad-tab-btn" style={{ marginTop: 10 }} onClick={() => setSelectedStudent(null)}>Close</button>
                      </div>
                    </div>
                  )}
                </>
              )}
              {/* Reports Tab */}
              {tab === 'reports' && (
                <>
                  <div style={{ marginBottom: 18, display: 'flex', gap: 10 }}>
                    <select className="explore-pill" value={reportStatus} onChange={e => setReportStatus(e.target.value)}>
                      <option value=''>All Statuses</option>
                      <option value='Pending'>Pending</option>
                      <option value='Accepted'>Accepted</option>
                      <option value='Rejected'>Rejected</option>
                      <option value='Flagged'>Flagged</option>
                    </select>
                    <select className="explore-pill" value={reportMajor} onChange={e => setReportMajor(e.target.value)}>
                      <option value=''>All Majors</option>
                      <option value='Media Engineering'>Media Engineering</option>
                      <option value='Computer Science'>Computer Science</option>
                    </select>
                  </div>
                  <ul className="scad-card-list">
                    {filteredReports.map(r => (
                      <li key={r.id} className="scad-card-item">
                        <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb' }}>{r.title} <span className={`scad-status-badge ${r.status}`}>{r.status}</span></div>
                        <div><FaUserGraduate style={{ marginRight: 6 }} /> {r.student} ({r.major})</div>
                        <div><b>Details:</b> {r.details}</div>
                        <div><b>Clarification:</b> {r.clarification || 'None'}</div>
                        <div className="actions">
                          <button className="scad-tab-btn" onClick={() => setSelectedReport(r)}>View Details</button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  {selectedReport && (
                    <div className="scad-modal-bg" onClick={() => setSelectedReport(null)}>
                      <div className="scad-modal" onClick={e => e.stopPropagation()}>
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
                            <input className="explore-pill" value={clarificationDraft} onChange={e => setClarificationDraft(e.target.value)} placeholder='Clarification message...' />
                            <button className="scad-tab-btn" onClick={() => handleClarification(selectedReport.id)}>Submit</button>
                          </div>
                        )}
                        <button className="scad-tab-btn" style={{ marginTop: 10 }} onClick={() => setSelectedReport(null)}>Close</button>
                      </div>
                    </div>
                  )}
                </>
              )}
              {/* Internships Tab */}
              {tab === 'internships' && (
                <>
                  <ul className="scad-card-list">
                    {internships.map(i => (
                      <li key={i.id} className="scad-card-item">
                        <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb' }}>{i.title}</div>
                        <div><FaBuilding style={{ marginRight: 6 }} /> {i.company}</div>
                        <div><FaCalendarAlt style={{ marginRight: 6 }} /> Duration: {i.duration}</div>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {/* Cycle Tab */}
              {tab === 'cycle' && (
                <>
                  <div style={{ marginBottom: 18 }}>
                    <label style={{ fontWeight: 600, marginRight: 8 }}>Start Date:</label>
                    <input className="explore-pill" type="date" value={cycleStart} onChange={e => setCycleStart(e.target.value)} />
                    <label style={{ fontWeight: 600, margin: '0 8px 0 18px' }}>End Date:</label>
                    <input className="explore-pill" type="date" value={cycleEnd} onChange={e => setCycleEnd(e.target.value)} />
                    <button className="scad-tab-btn" style={{ marginLeft: 14 }} onClick={() => { setCycleSet(true); setNotification(`📢 Internship cycle set! Start: ${cycleStart} End: ${cycleEnd}`); }}>Set Cycle</button>
                  </div>
                  {cycleSet && (
                    <div style={{ color: '#059669', fontWeight: 600, marginTop: 10 }}>
                      <FaCheckCircle style={{ marginRight: 6 }} /> Internship cycle set from <strong>{cycleStart}</strong> to <strong>{cycleEnd}</strong>
                    </div>
                  )}
                </>
              )}
              {/* Statistics Tab */}
              {tab === 'statistics' && (
                <>
                  <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', marginBottom: 18 }}>Real-Time Statistics</div>
                  <div style={{ marginBottom: 10 }}><FaBuilding style={{ marginRight: 6 }} /> <strong>Total Companies:</strong> {statistics.totalCompanies}</div>
                  <div style={{ marginBottom: 10 }}><FaUserGraduate style={{ marginRight: 6 }} /> <strong>Total Students:</strong> {statistics.totalStudents}</div>
                  <div style={{ marginBottom: 10 }}><FaFileAlt style={{ marginRight: 6 }} /> <strong>Total Reports:</strong> {statistics.totalReports}</div>
                  <div style={{ marginBottom: 10 }}><FaCheckCircle style={{ marginRight: 6, color: '#059669' }} /> <strong>Accepted Reports:</strong> {statistics.accepted}</div>
                  <div style={{ marginBottom: 10 }}><FaTimesCircle style={{ marginRight: 6, color: '#dc2626' }} /> <strong>Flagged Reports:</strong> {statistics.flagged}</div>
                  <div style={{ marginBottom: 10 }}><FaTimesCircle style={{ marginRight: 6, color: '#dc2626' }} /> <strong>Rejected Reports:</strong> {statistics.rejected}</div>
                  <div style={{ marginBottom: 10 }}><FaIndustry style={{ marginRight: 6 }} /> <strong>Top Majors:</strong> {statistics.topMajors.join(', ')}</div>
                  <button className="scad-tab-btn" style={{ background: '#2563eb', color: '#fff', marginTop: 18 }} onClick={handleDownloadStats}><FaDownload style={{ marginRight: 8 }} />Download Statistics</button>
                </>
              )}
            </div>
          </section>
        </div>
    </div>
      {/* Toast for notifications */}
      {notification && (
        <div className="scad-toast"><FaInfoCircle /> {notification}</div>
      )}
      {/* Modals for details, clarifications, etc. (use .scad-modal-bg and .scad-modal) */}
    </>
  );
}

export default SCADDashboard;

import React, { useState } from 'react';
import { FaUserTie, FaUserGraduate, FaFileAlt, FaCalendarAlt, FaChartBar, FaCheckCircle, FaTimesCircle, FaEnvelope, FaDownload, FaInfoCircle, FaPlus, FaClock, FaBuilding, FaSearch, FaBookmark, FaHistory, FaUsers, FaGraduationCap, FaClipboardCheck, FaBriefcase } from 'react-icons/fa';
import scadLogo from '../assets/scad logo.png';
import slimProfile from '../assets/Slim.jpeg';

function FacultyDashboard() {
  // Tabs
  const [tab, setTab] = useState('students');

  // Dummy data
  const [facultyInfo] = useState({
    name: 'Dr. Slim Abdennadher',
    department: 'Media Engineering',
    title: 'Professor',
    email: 'slim.abdennadher@guc.edu.eg',
    avatar: slimProfile,
    status: 'Active',
    specialization: 'Computer Science & Programming'
  });

  const [students, setStudents] = useState([
    { id: 1, name: 'Ziad Khaled', major: 'Media Engineering', semester: 6, status: 'Active', internship: 'TechCorp', company: 'TechCorp', startDate: '2024-06-01', endDate: '2024-08-31', supervisor: 'Dr. Ahmed Hassan' },
    { id: 2, name: 'Lina Farouk', major: 'Computer Science', semester: 8, status: 'Active', internship: 'Orange Egypt', company: 'Orange Egypt', startDate: '2024-06-01', endDate: '2024-07-31', supervisor: 'Dr. Ahmed Hassan' },
    { id: 3, name: 'Mariam Samir', major: 'Media Engineering', semester: 7, status: 'Completed', internship: 'Siemens', company: 'Siemens', startDate: '2024-01-01', endDate: '2024-02-28', supervisor: 'Dr. Ahmed Hassan' }
  ]);

  const [reports, setReports] = useState([
    { 
      id: 1, 
      student: 'Mariam Samir', 
      major: 'Media Engineering',
      company: 'Siemens', 
      title: 'Embedded Systems Project', 
      status: 'Pending', 
      submissionDate: '2024-02-25', 
      details: 'Developed RTOS-based control system for industrial automation.', 
      evaluation: 'Pending', 
      comment: '',
      supervisor: 'Dr. Mohamed Ali',
      startDate: '2024-01-01',
      endDate: '2024-02-28'
    },
    { 
      id: 2, 
      student: 'Ziad Khaled', 
      major: 'Computer Science',
      company: 'TechCorp', 
      title: 'Frontend Development Report', 
      status: 'Accepted', 
      submissionDate: '2024-03-15', 
      details: 'Building responsive UI components with React and TypeScript.', 
      evaluation: 'Completed', 
      comment: '',
      supervisor: 'Eng. Sarah Ahmed',
      startDate: '2024-03-01',
      endDate: '2024-04-30'
    }
  ]);

  const [companies, setCompanies] = useState([
    { id: 1, name: 'TechCorp', industry: 'Software', status: 'Active', totalInterns: 5, currentInterns: 3, rating: 4.5 },
    { id: 2, name: 'Orange Egypt', industry: 'Telecommunications', status: 'Active', totalInterns: 3, currentInterns: 2, rating: 4.2 },
    { id: 3, name: 'Siemens', industry: 'Industrial Automation', status: 'Active', totalInterns: 4, currentInterns: 1, rating: 4.8 }
  ]);

  const [statistics] = useState({
    totalStudents: 12,
    activeStudents: 8,
    completedInternships: 4,
    pendingReports: 3,
    submittedReports: 5,
    activeCompanies: 5,
    averageRating: 4.5
  });

  // State for modals and notifications
  const [showStudentDetails, setShowStudentDetails] = useState(null);
  const [showReportDetails, setShowReportDetails] = useState(null);
  const [showCompanyDetails, setShowCompanyDetails] = useState(null);
  const [notification, setNotification] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [majorFilter, setMajorFilter] = useState('');

  // Add state for comment modal
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [commentReport, setCommentReport] = useState(null);
  const [comment, setComment] = useState('');

  // Advanced statistics calculations
  // 1. Reports per cycle (assuming 'cycle' is year of submissionDate)
  const reportCycles = {};
  reports.forEach(r => {
    const year = r.submissionDate ? new Date(r.submissionDate).getFullYear() : 'Unknown';
    if (!reportCycles[year]) reportCycles[year] = { accepted: 0, rejected: 0, flagged: 0 };
    if (r.status === 'Accepted') reportCycles[year].accepted++;
    if (r.status === 'Rejected') reportCycles[year].rejected++;
    if (r.status === 'Flagged') reportCycles[year].flagged++;
  });
  const reportsPerCycle = Object.entries(reportCycles).map(([cycle, stats]) => ({ cycle, ...stats }));

  // 2. Average review time (dummy, since no review time in data)
  const averageReviewTime = 'N/A (add review time to data for real value)';

  // 3. Most frequently used courses in internships (dummy, since no course data in reports)
  const mostUsedCourses = [
    { name: 'Web Development', count: 2 },
    { name: 'Data Structures', count: 1 }
  ];

  // 4. Top rated companies (by rating in companies array)
  const topRatedCompanies = [...companies].sort((a, b) => b.rating - a.rating).slice(0, 3);

  // 5. Top companies by internship count
  const topCompaniesByInternships = [...companies].sort((a, b) => b.totalInterns - a.totalInterns).slice(0, 3);

  // Handlers
  const handleEvaluateReport = (reportId, evaluation) => {
    setReports(reports.map(r => r.id === reportId ? { ...r, evaluation } : r));
    setNotification(`Report evaluation submitted: ${evaluation}`);
  };

  const handleApproveReport = (reportId) => {
    setReports(reports.map(r => r.id === reportId ? { ...r, status: 'Accepted', evaluation: 'Accepted' } : r));
    setNotification('Report accepted successfully!');
  };

  const handleRejectReport = (reportId) => {
    setCommentReport({ id: reportId, action: 'reject' });
    setComment('');
    setShowCommentModal(true);
  };

  const handleFlagReport = (reportId) => {
    setCommentReport({ id: reportId, action: 'flag' });
    setComment('');
    setShowCommentModal(true);
  };

  const handleCommentSubmit = () => {
    if (!comment.trim()) {
      setNotification('Please provide a reason before proceeding.');
      return;
    }

    setReports(reports.map(r => {
      if (r.id === commentReport.id) {
        return {
          ...r,
          status: commentReport.action === 'reject' ? 'Rejected' : 'Flagged',
          evaluation: commentReport.action === 'reject' ? 'Rejected' : 'Flagged',
          comment: comment
        };
      }
      return r;
    }));

    setNotification(`Report ${commentReport.action === 'reject' ? 'rejected' : 'flagged'} with reason.`);
    setShowCommentModal(false);
    setCommentReport(null);
    setComment('');
  };

  // Add download handler
  const handleDownloadReport = (report) => {
    // Create a formatted report content
    const reportContent = `
      Internship Report
      ================
      
      Title: ${report.title}
      Student: ${report.student}
      Major: ${report.major}
      Company: ${report.company}
      Status: ${report.status}
      Submission Date: ${report.submissionDate || 'Not submitted yet'}
      
      Internship Details
      -----------------
      Start Date: ${report.startDate}
      End Date: ${report.endDate}
      Company Supervisor: ${report.supervisor}
      
      Project Details
      --------------
      ${report.details}
      
      Evaluation: ${report.evaluation}
      ${report.comment ? `\nComment: ${report.comment}` : ''}
    `;

    // Create a blob and download link
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `internship-report-${report.id}.txt`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  // Handler to generate and download statistics report
  const handleDownloadStatisticsReport = () => {
    let content = 'Faculty Dashboard - Real-Time Statistics Report\n';
    content += '============================================\n\n';

    content += 'Reports per Cycle:\n';
    reportsPerCycle.forEach(cycle => {
      content += `  ${cycle.cycle}: Accepted: ${cycle.accepted}, Rejected: ${cycle.rejected}, Flagged: ${cycle.flagged}\n`;
    });
    content += '\n';

    content += `Average Review Time: ${averageReviewTime}\n\n`;

    content += 'Most Frequently Used Courses in Internships:\n';
    mostUsedCourses.forEach(c => {
      content += `  ${c.name}: ${c.count} internships\n`;
    });
    content += '\n';

    content += 'Top Rated Companies (by student evaluations):\n';
    topRatedCompanies.forEach(c => {
      content += `  ${c.name}: Rating ${c.rating}\n`;
    });
    content += '\n';

    content += 'Top Companies by Internship Count:\n';
    topCompaniesByInternships.forEach(c => {
      content += `  ${c.name}: ${c.totalInterns} internships\n`;
    });

    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'faculty-dashboard-statistics.txt';
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);

    setNotification('📊 Statistics report downloaded!');
  };

  // Filtered data
  const filteredStudents = students.filter(s =>
    (s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.company.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (statusFilter === '' || s.status === statusFilter) &&
    (majorFilter === '' || s.major.trim().toLowerCase() === majorFilter.trim().toLowerCase())
  );

  // Debugging logs
  console.log('majorFilter:', majorFilter);
  console.log('students:', students.map(s => s.major));
  console.log('filteredStudents:', filteredStudents);

  const filteredReports = reports.filter(r =>
    (r.student.toLowerCase().includes(searchTerm.toLowerCase()) || r.company.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (statusFilter === '' || r.status === statusFilter) &&
    (majorFilter === '' || r.major.trim().toLowerCase() === majorFilter.trim().toLowerCase())
  );

  const filteredCompanies = companies.filter(c =>
    (c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.industry.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (statusFilter === '' || c.status === statusFilter)
  );

  return (
    <>
      <style>{`
        @media (max-width: 900px) {
          .faculty-split-root { flex-direction: column !important; }
          .faculty-split-left, .faculty-split-right { min-width: 0 !important; width: 100% !important; max-width: 100vw !important; min-height: unset !important; height: auto !important; justify-content: flex-start !important; padding: 32px 0 !important; }
          .faculty-split-left { align-items: center !important; padding-bottom: 0 !important; }
          .faculty-card { margin-top: 0 !important; }
        }
        .faculty-split-left, .faculty-split-right { animation: fadeInSplit 1.2s cubic-bezier(.39,.575,.56,1.000) 1; }
        @keyframes fadeInSplit { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: none; } }
        .faculty-card input:focus, .faculty-card select:focus { outline: 2px solid #2563eb; box-shadow: 0 0 0 2px #c7d2fe; }
        .faculty-about-box { box-shadow: 0 4px 32px #1e3a8a33; transition: box-shadow 0.3s; }
        .faculty-tabs { display: flex; gap: 10px; margin-bottom: 24px; }
        .faculty-tab-btn { background: #f1f5f9; color: #2563eb; border: none; border-radius: 999px; padding: 10px 22px; font-weight: 700; font-size: 15px; cursor: pointer; transition: background 0.2s, color 0.2s; }
        .faculty-tab-btn.active, .faculty-tab-btn:focus { background: #2563eb; color: #fff; outline: none; }
        .faculty-section { width: 100%; min-height: 320px; }
        .faculty-card-list { display: flex; flex-direction: column; gap: 18px; margin: 0; padding: 0; list-style: none; }
        .faculty-card-item { background: #f9fafb; border-radius: 16px; box-shadow: 0 2px 16px #c7d2fe22; padding: 22px 28px; border: 1.5px solid #e0e7ff; display: flex; flex-direction: column; gap: 8px; }
        .faculty-card-item .actions { margin-top: 8px; display: flex; gap: 10px; }
        .faculty-status-badge { display: inline-block; border-radius: 8px; padding: 2px 10px; font-size: 13px; font-weight: 600; margin-left: 8px; }
        .faculty-status-badge.Active { background: #bbf7d0; color: #059669; }
        .faculty-status-badge.Completed { background: #e0e7ff; color: #2563eb; }
        .faculty-status-badge.Submitted { background: #fef9c3; color: #b45309; }
        .faculty-status-badge.Approved { background: #bbf7d0; color: #059669; }
        .faculty-status-badge.Rejected { background: #fee2e2; color: #dc2626; }
        .faculty-status-badge.Draft { background: #fef9c3; color: #b45309; }
        .faculty-modal-bg { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.18); z-index: 9999; display: flex; align-items: center; justify-content: center; }
        .faculty-modal { background: #fff; border-radius: 16px; padding: 2rem 2.5rem; min-width: 320px; box-shadow: 0 8px 32px #0005; font-size: 17px; font-weight: 500; outline: 3px solid #2563eb; color: #1e293b; }
        .faculty-toast { position: fixed; top: 32px; right: 32px; background: #bbf7d0; color: #059669; border-radius: 8px; padding: 14px 28px; font-weight: 700; font-size: 16px; box-shadow: 0 2px 8px #05966922; z-index: 9999; display: flex; align-items: center; gap: 10px; }
      `}</style>
      <div className="faculty-split-root" style={{ minHeight: '100vh', width: '100vw', display: 'flex', flexDirection: 'row', background: 'linear-gradient(120deg, #1e3a8a 0%, #2563eb 50%, #7c3aed 100%)', fontFamily: 'Segoe UI, Arial, sans-serif' }}>
        {/* Left Side: Faculty Info */}
        <div className="faculty-split-left" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', background: 'none', minWidth: 0, position: 'relative', overflow: 'hidden', padding: '0 0 0 0' }}>
          <img src={facultyInfo.avatar} alt={facultyInfo.name} style={{ width: 150, height: 150, borderRadius: '50%', marginBottom: 32, objectFit: 'cover', border: '4px solid #fff' }} />
          <span style={{ fontWeight: 800, fontSize: 38, letterSpacing: 1.2, textShadow: '0 2px 8px #7c3aed55', marginBottom: 14 }}>{facultyInfo.name}</span>
          <span style={{ fontSize: 19, fontWeight: 600, color: '#e0e7ff', textShadow: '0 2px 8px #1e3a8a55', marginBottom: 22 }}>
            {facultyInfo.title} • {facultyInfo.department}
          </span>
          <div className="faculty-about-box" style={{ maxWidth: 370, color: '#e0e7ff', fontSize: 16, textAlign: 'center', lineHeight: 1.7, background: 'rgba(30,58,138,0.18)', borderRadius: 12, padding: '20px 22px', marginBottom: 0 }}>
            Specializing in {facultyInfo.specialization}. Dedicated to guiding students through their internship journey and ensuring academic excellence.
          </div>
          <div style={{ marginTop: 32, color: '#e0e7ff', fontSize: 15, fontStyle: 'italic', textAlign: 'center', maxWidth: 340 }}>
            "Education is not the filling of a pail, but the lighting of a fire."
          </div>
        </div>
        {/* Right Side: Dashboard Card */}
        <div className="faculty-split-right" style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.04)', padding: '0 0 0 0' }}>
          <section className="faculty-card" aria-label="Faculty Dashboard Card" style={{ background: '#fff', borderRadius: 20, boxShadow: '0 8px 32px 0 rgba(30,58,138,0.13)', padding: '3.2rem 2.5rem', minWidth: 340, maxWidth: 650, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#1e293b', position: 'relative', zIndex: 2, marginTop: 0 }}>
            {/* Tabs */}
            <div className="faculty-tabs">
              <button className={`faculty-tab-btn${tab === 'students' ? ' active' : ''}`} onClick={() => setTab('students')}><FaUserGraduate style={{ marginRight: 6 }} /> My Students</button>
              <button className={`faculty-tab-btn${tab === 'reports' ? ' active' : ''}`} onClick={() => setTab('reports')}><FaFileAlt style={{ marginRight: 6 }} /> Reports</button>
              <button className={`faculty-tab-btn${tab === 'companies' ? ' active' : ''}`} onClick={() => setTab('companies')}><FaBuilding style={{ marginRight: 6 }} /> Companies</button>
              <button className={`faculty-tab-btn${tab === 'statistics' ? ' active' : ''}`} onClick={() => setTab('statistics')}><FaChartBar style={{ marginRight: 6 }} /> Statistics</button>
            </div>
            <div className="faculty-section">
              {/* Students Tab */}
              {tab === 'students' && (
                <>
                  <div style={{ marginBottom: 18, display: 'flex', gap: 10 }}>
                    <input className="explore-pill" placeholder="Search students" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                    <select className="explore-pill" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                      <option value=''>All Statuses</option>
                      <option value='Active'>Active</option>
                      <option value='Completed'>Completed</option>
                    </select>
                    <select className="explore-pill" value={majorFilter} onChange={e => setMajorFilter(e.target.value)}>
                      <option value=''>All Majors</option>
                      <option value='Media Engineering'>Media Engineering</option>
                      <option value='Computer Science'>Computer Science</option>
                    </select>
                  </div>
                  <ul className="faculty-card-list">
                    {filteredStudents.map(s => (
                      <li key={s.id} className="faculty-card-item">
                        <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb' }}>{s.name} <span className={`faculty-status-badge ${s.status}`}>{s.status}</span></div>
                        <div><FaGraduationCap style={{ marginRight: 6 }} /> {s.major}, Semester {s.semester}</div>
                        <div><FaBuilding style={{ marginRight: 6 }} /> {s.company}</div>
                        <div><FaBriefcase style={{ marginRight: 6 }} /> {s.internship}</div>
                        <div><FaCalendarAlt style={{ marginRight: 6 }} /> {s.startDate} to {s.endDate}</div>
                        <div className="actions">
                          <button className="faculty-tab-btn" onClick={() => setShowStudentDetails(s)}>View Details</button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  {showStudentDetails && (
                    <div className="faculty-modal-bg" onClick={() => setShowStudentDetails(null)}>
                      <div className="faculty-modal" onClick={e => e.stopPropagation()}>
                        <h3>Student Details</h3>
                        <p><strong>Name:</strong> {showStudentDetails.name}</p>
                        <p><strong>Major:</strong> {showStudentDetails.major}</p>
                        <p><strong>Semester:</strong> {showStudentDetails.semester}</p>
                        <p><strong>Status:</strong> {showStudentDetails.status}</p>
                        <p><strong>Company:</strong> {showStudentDetails.company}</p>
                        <p><strong>Internship:</strong> {showStudentDetails.internship}</p>
                        <p><strong>Duration:</strong> {showStudentDetails.startDate} to {showStudentDetails.endDate}</p>
                        <p><strong>Supervisor:</strong> {showStudentDetails.supervisor}</p>
                        <button className="faculty-tab-btn" style={{ marginTop: 10 }} onClick={() => setShowStudentDetails(null)}>Close</button>
                      </div>
                    </div>
                  )}
                </>
              )}
              {/* Reports Tab */}
              {tab === 'reports' && (
                <>
                  <div style={{ marginBottom: 18, display: 'flex', gap: 10 }}>
                    <input className="explore-pill" placeholder="Search reports" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                    <select className="explore-pill" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                      <option value=''>All Statuses</option>
                      <option value='Pending'>Pending</option>
                      <option value='Flagged'>Flagged</option>
                      <option value='Rejected'>Rejected</option>
                      <option value='Accepted'>Accepted</option>
                    </select>
                    <select className="explore-pill" value={majorFilter} onChange={e => setMajorFilter(e.target.value)}>
                      <option value=''>All Majors</option>
                      <option value='Media Engineering'>Media Engineering</option>
                      <option value='Computer Science'>Computer Science</option>
                    </select>
                  </div>
                  <ul className="faculty-card-list">
                    {filteredReports.map(r => (
                      <li key={r.id} className="faculty-card-item">
                        <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb' }}>{r.title} <span className={`faculty-status-badge ${r.status}`}>{r.status}</span></div>
                        <div><FaUserGraduate style={{ marginRight: 6 }} /> {r.student} ({r.major})</div>
                        <div><FaBuilding style={{ marginRight: 6 }} /> {r.company}</div>
                        <div><FaUserTie style={{ marginRight: 6 }} /> Supervisor: {r.supervisor}</div>
                        <div><FaCalendarAlt style={{ marginRight: 6 }} /> {r.startDate} to {r.endDate}</div>
                        <div><FaCalendarAlt style={{ marginRight: 6 }} /> {r.submissionDate ? `Submitted: ${r.submissionDate}` : 'Not submitted yet'}</div>
                        <div><b>Details:</b> {r.details}</div>
                        <div><b>Evaluation:</b> {r.evaluation}</div>
                        {r.comment && (
                          <div style={{ 
                            marginTop: '12px', 
                            padding: '12px', 
                            background: r.status === 'Rejected' ? '#fee2e2' : '#fef3c7', 
                            borderRadius: '8px',
                            border: `1px solid ${r.status === 'Rejected' ? '#fecaca' : '#fde68a'}`
                          }}>
                            <strong style={{ color: r.status === 'Rejected' ? '#dc2626' : '#b45309' }}>
                              {r.status === 'Rejected' ? 'Rejection Reason:' : 'Flag Reason:'}
                            </strong>
                            <p style={{ marginTop: '4px', color: r.status === 'Rejected' ? '#991b1b' : '#92400e' }}>
                              {r.comment}
                            </p>
                          </div>
                        )}
                        <div className="actions">
                          {r.status === 'Pending' && (
                            <>
                              <button className="faculty-tab-btn" style={{ background: '#059669', color: '#fff' }} onClick={() => handleApproveReport(r.id)}>Accept</button>
                              <button className="faculty-tab-btn" style={{ background: '#fbbf24', color: '#fff' }} onClick={() => handleFlagReport(r.id)}>Flag</button>
                              <button className="faculty-tab-btn" style={{ background: '#dc2626', color: '#fff' }} onClick={() => handleRejectReport(r.id)}>Reject</button>
                            </>
                          )}
                          {r.status === 'Flagged' && (
                            <>
                              <button className="faculty-tab-btn" style={{ background: '#059669', color: '#fff' }} onClick={() => handleApproveReport(r.id)}>Accept</button>
                              <button className="faculty-tab-btn" style={{ background: '#dc2626', color: '#fff' }} onClick={() => handleRejectReport(r.id)}>Reject</button>
                            </>
                          )}
                          {(r.status === 'Accepted' || r.status === 'Rejected') && (
                            <button className="faculty-tab-btn" style={{ background: '#6366f1', color: '#fff' }} onClick={() => {
                              setReports(reports.map(report => 
                                report.id === r.id ? { ...report, status: 'Pending', evaluation: 'Pending', comment: '' } : report
                              ));
                              setNotification('Report status reset to Pending');
                            }}>Review Again</button>
                          )}
                          <button className="faculty-tab-btn" onClick={() => setShowReportDetails(r)}>View Details</button>
                          <button className="faculty-tab-btn" style={{ background: '#2563eb', color: '#fff' }} onClick={() => handleDownloadReport(r)}>
                            <FaDownload style={{ marginRight: 6 }} /> Download
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  {showReportDetails && (
                    <div className="faculty-modal-bg" onClick={() => setShowReportDetails(null)}>
                      <div className="faculty-modal" onClick={e => e.stopPropagation()}>
                        <h3>Report Details</h3>
                        <p><strong>Title:</strong> {showReportDetails.title}</p>
                        <p><strong>Student:</strong> {showReportDetails.student}</p>
                        <p><strong>Major:</strong> {showReportDetails.major}</p>
                        <p><strong>Company:</strong> {showReportDetails.company}</p>
                        <p><strong>Company Supervisor:</strong> {showReportDetails.supervisor}</p>
                        <p><strong>Internship Period:</strong> {showReportDetails.startDate} to {showReportDetails.endDate}</p>
                        <p><strong>Status:</strong> {showReportDetails.status}</p>
                        <p><strong>Submission Date:</strong> {showReportDetails.submissionDate || 'Not submitted yet'}</p>
                        <p><strong>Details:</strong> {showReportDetails.details}</p>
                        <p><strong>Evaluation:</strong> {showReportDetails.evaluation}</p>
                        {showReportDetails.comment && (
                          <p><strong>Comment:</strong> {showReportDetails.comment}</p>
                        )}
                        <div style={{ marginTop: 10, display: 'flex', gap: '10px' }}>
                          {showReportDetails.status === 'Pending' && (
                            <>
                              <button className="faculty-tab-btn" style={{ background: '#059669', color: '#fff' }} onClick={() => handleApproveReport(showReportDetails.id)}>Accept</button>
                              <button className="faculty-tab-btn" style={{ background: '#fbbf24', color: '#fff' }} onClick={() => handleFlagReport(showReportDetails.id)}>Flag</button>
                              <button className="faculty-tab-btn" style={{ background: '#dc2626', color: '#fff' }} onClick={() => handleRejectReport(showReportDetails.id)}>Reject</button>
                            </>
                          )}
                          {showReportDetails.status === 'Flagged' && (
                            <>
                              <button className="faculty-tab-btn" style={{ background: '#059669', color: '#fff' }} onClick={() => handleApproveReport(showReportDetails.id)}>Accept</button>
                              <button className="faculty-tab-btn" style={{ background: '#dc2626', color: '#fff' }} onClick={() => handleRejectReport(showReportDetails.id)}>Reject</button>
                            </>
                          )}
                          {(showReportDetails.status === 'Accepted' || showReportDetails.status === 'Rejected') && (
                            <button className="faculty-tab-btn" style={{ background: '#6366f1', color: '#fff' }} onClick={() => {
                              setReports(reports.map(report => 
                                report.id === showReportDetails.id ? { ...report, status: 'Pending', evaluation: 'Pending', comment: '' } : report
                              ));
                              setNotification('Report status reset to Pending');
                              setShowReportDetails(null);
                            }}>Review Again</button>
                          )}
                          <button className="faculty-tab-btn" style={{ background: '#2563eb', color: '#fff' }} onClick={() => handleDownloadReport(showReportDetails)}>
                            <FaDownload style={{ marginRight: 6 }} /> Download
                          </button>
                          <button className="faculty-tab-btn" onClick={() => setShowReportDetails(null)}>Close</button>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
              {/* Companies Tab */}
              {tab === 'companies' && (
                <>
                  <div style={{ marginBottom: 18, display: 'flex', gap: 10 }}>
                    <input className="explore-pill" placeholder="Search companies" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                    <select className="explore-pill" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                      <option value=''>All Statuses</option>
                      <option value='Active'>Active</option>
                      <option value='Inactive'>Inactive</option>
                    </select>
                  </div>
                  <ul className="faculty-card-list">
                    {filteredCompanies.map(c => (
                      <li key={c.id} className="faculty-card-item">
                        <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb' }}>{c.name} <span className={`faculty-status-badge ${c.status}`}>{c.status}</span></div>
                        <div><FaBuilding style={{ marginRight: 6 }} /> {c.industry}</div>
                        <div><FaUsers style={{ marginRight: 6 }} /> Total Interns: {c.totalInterns}</div>
                        <div><FaUserGraduate style={{ marginRight: 6 }} /> Current Interns: {c.currentInterns}</div>
                        <div><FaChartBar style={{ marginRight: 6 }} /> Rating: {c.rating}/5.0</div>
                        <div className="actions">
                          <button className="faculty-tab-btn" onClick={() => setShowCompanyDetails(c)}>View Details</button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  {showCompanyDetails && (
                    <div className="faculty-modal-bg" onClick={() => setShowCompanyDetails(null)}>
                      <div className="faculty-modal" onClick={e => e.stopPropagation()}>
                        <h3>Company Details</h3>
                        <p><strong>Name:</strong> {showCompanyDetails.name}</p>
                        <p><strong>Industry:</strong> {showCompanyDetails.industry}</p>
                        <p><strong>Status:</strong> {showCompanyDetails.status}</p>
                        <p><strong>Total Interns:</strong> {showCompanyDetails.totalInterns}</p>
                        <p><strong>Current Interns:</strong> {showCompanyDetails.currentInterns}</p>
                        <p><strong>Rating:</strong> {showCompanyDetails.rating}/5.0</p>
                        <button className="faculty-tab-btn" style={{ marginTop: 10 }} onClick={() => setShowCompanyDetails(null)}>Close</button>
                      </div>
                    </div>
                  )}
                </>
              )}
              {/* Statistics Tab */}
              {tab === 'statistics' && (
                <>
                  <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', marginBottom: 18 }}>Advanced Real-Time Statistics</div>
                  <div style={{ marginBottom: 18 }}>
                    <b>Reports per Cycle:</b>
                    <ul style={{ margin: 0, paddingLeft: 18 }}>
                      {reportsPerCycle.map(cycle => (
                        <li key={cycle.cycle}>
                          <b>{cycle.cycle}:</b> Accepted: {cycle.accepted}, Rejected: {cycle.rejected}, Flagged: {cycle.flagged}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div style={{ marginBottom: 18 }}><b>Average Review Time:</b> {averageReviewTime}</div>
                  <div style={{ marginBottom: 18 }}>
                    <b>Most Frequently Used Courses in Internships:</b>
                    <ul style={{ margin: 0, paddingLeft: 18 }}>
                      {mostUsedCourses.map(c => (
                        <li key={c.name}>{c.name} ({c.count} internships)</li>
                      ))}
                    </ul>
                  </div>
                  <div style={{ marginBottom: 18 }}>
                    <b>Top Rated Companies (by student evaluations):</b>
                    <ul style={{ margin: 0, paddingLeft: 18 }}>
                      {topRatedCompanies.map(c => (
                        <li key={c.name}>{c.name} (Rating: {c.rating})</li>
                      ))}
                    </ul>
                  </div>
                  <div style={{ marginBottom: 18 }}>
                    <b>Top Companies by Internship Count:</b>
                    <ul style={{ margin: 0, paddingLeft: 18 }}>
                      {topCompaniesByInternships.map(c => (
                        <li key={c.name}>{c.name} ({c.totalInterns} internships)</li>
                      ))}
                    </ul>
                  </div>
                  <div style={{ marginTop: 24 }}>
                    <button className="faculty-tab-btn" style={{ background: '#2563eb', color: '#fff' }} onClick={handleDownloadStatisticsReport}>
                      Download Statistics Report as TXT
                    </button>
                  </div>
                </>
              )}
            </div>
          </section>
        </div>
      </div>
      {/* Toast for notifications */}
      {notification && (
        <div className="faculty-toast"><FaInfoCircle /> {notification}</div>
      )}

      {/* Add the comment modal */}
      {showCommentModal && (
        <div className="faculty-modal-bg" onClick={() => setShowCommentModal(false)}>
          <div className="faculty-modal" onClick={e => e.stopPropagation()}>
            <h3>{commentReport.action === 'reject' ? 'Reject' : 'Flag'} Report</h3>
            <p style={{ color: '#dc2626', marginBottom: '10px' }}>
              Please provide a clear reason for {commentReport.action === 'reject' ? 'rejecting' : 'flagging'} this report:
            </p>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={`Enter your reason for ${commentReport.action === 'reject' ? 'rejecting' : 'flagging'} this report...`}
              style={{
                width: '100%',
                minHeight: '120px',
                padding: '12px',
                marginTop: '10px',
                marginBottom: '20px',
                borderRadius: '8px',
                border: '2px solid #e2e8f0',
                fontSize: '15px',
                lineHeight: '1.5'
              }}
            />
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button 
                className="faculty-tab-btn" 
                onClick={() => setShowCommentModal(false)}
              >
                Cancel
              </button>
              <button 
                className="faculty-tab-btn" 
                style={{ 
                  background: commentReport.action === 'reject' ? '#dc2626' : '#fbbf24',
                  color: '#fff',
                  opacity: !comment.trim() ? '0.5' : '1',
                  cursor: !comment.trim() ? 'not-allowed' : 'pointer'
                }}
                onClick={handleCommentSubmit}
                disabled={!comment.trim()}
              >
                Submit {commentReport.action === 'reject' ? 'Rejection' : 'Flag'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default FacultyDashboard; 
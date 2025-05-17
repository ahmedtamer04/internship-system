import React, { useState } from 'react';
import { FaUserTie, FaUserGraduate, FaFileAlt, FaCalendarAlt, FaChartBar, FaCheckCircle, FaTimesCircle, FaEnvelope, FaDownload, FaInfoCircle, FaPlus, FaClock, FaBuilding, FaSearch, FaBookmark, FaHistory, FaUsers, FaGraduationCap, FaClipboardCheck, FaBriefcase, FaChartLine } from 'react-icons/fa';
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
    },
    { 
      id: 3, 
      student: 'Lina Farouk', 
      major: 'Computer Science',
      company: 'Orange Egypt', 
      title: 'Cloud Infrastructure Report', 
      status: 'Flagged', 
      submissionDate: '2024-04-10', 
      details: 'Worked on cloud deployment and monitoring tools.', 
      evaluation: 'Flagged', 
      comment: 'Please clarify your contribution to the cloud migration.',
      supervisor: 'Dr. Ahmed Hassan',
      startDate: '2024-04-01',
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
  const [notifications, setNotifications] = useState([]);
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
  const averageReviewTime = '3 days';

  // 3. Most frequently used courses in internships (dummy, since no course data in reports)
  const mostUsedCourses = [
    { name: 'Web Development', count: 2 },
    { name: 'Data Structures', count: 1 },
    { name: 'Cloud Computing', count: 1 }
  ];

  // 4. Top rated companies (by rating in companies array)
  const topRatedCompanies = [
    { id: 3, name: 'Siemens', rating: 4.8 },
    { id: 1, name: 'TechCorp', rating: 4.5 },
    { id: 2, name: 'Orange Egypt', rating: 4.2 }
  ];

  // 5. Top companies by internship count
  const topCompaniesByInternships = [
    { id: 1, name: 'TechCorp', totalInterns: 5 },
    { id: 3, name: 'Siemens', totalInterns: 4 },
    { id: 2, name: 'Orange Egypt', totalInterns: 3 }
  ];

  // Handlers
  const handleEvaluateReport = (reportId, evaluation) => {
    setReports(reports.map(r => r.id === reportId ? { ...r, evaluation } : r));
    handleNotification(`Report evaluation submitted: ${evaluation}`, 'success');
  };

  const handleApproveReport = (reportId) => {
    setReports(reports.map(r => r.id === reportId ? { ...r, status: 'Accepted', evaluation: 'Accepted' } : r));
    handleNotification('Report accepted successfully!', 'success');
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
      handleNotification('Please provide a reason before proceeding.', 'error');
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

    handleNotification(`Report ${commentReport.action === 'reject' ? 'rejected' : 'flagged'} with reason.`, 'success');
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

    handleNotification('📊 Statistics report downloaded!', 'success');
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

  // Add new styles at the beginning of the component
  const styles = {
    root: {
      minHeight: '100vh',
      width: '100vw',
      display: 'flex',
      flexDirection: 'row',
      fontFamily: 'Segoe UI, Arial, sans-serif',
      background: 'linear-gradient(120deg, #1e40af 0%, #2563eb 50%, #1e40af 100%)',
      position: 'relative',
      overflow: 'hidden'
    },
    leftPanel: {
      flex: '0 0 30%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      background: 'none',
      position: 'relative',
      overflow: 'hidden',
      padding: '40px 20px',
      '@media (max-width: 900px)': {
        flex: '0 0 100%',
        minHeight: 'auto',
        padding: '32px 20px'
      }
    },
    rightPanel: {
      flex: '0 0 70%',
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'center',
      background: 'rgba(255,255,255,0.04)',
      padding: '40px 20px',
      minHeight: '100vh',
      '@media (max-width: 900px)': {
        flex: '0 0 100%',
        padding: '20px'
      }
    },
    card: {
      background: '#fff',
      borderRadius: '24px',
      boxShadow: '0 8px 32px 0 rgba(30,58,138,0.13)',
      padding: '2.5rem',
      minWidth: 340,
      maxWidth: 1200,
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'stretch',
      color: '#1e293b',
      position: 'relative',
      zIndex: 2,
      marginTop: 0,
      transition: 'all 0.3s ease'
    },
    tabs: {
      display: 'flex',
      gap: '12px',
      marginBottom: '32px',
      width: '100%',
      borderBottom: '2px solid #e2e8f0',
      paddingBottom: '12px',
      position: 'relative',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      '@media (max-width: 600px)': {
        flexDirection: 'column',
        gap: '8px'
      }
    },
    tabButton: {
      flex: 1,
      padding: '12px 24px',
      border: 'none',
      borderRadius: '12px',
      background: 'transparent',
      color: '#64748b',
      fontWeight: 600,
      fontSize: '15px',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      position: 'relative',
      outline: 'none',
      minWidth: 0,
      '&:hover': {
        background: '#f1f5f9',
        color: '#1e293b'
      },
      '&:focus': {
        boxShadow: '0 0 0 2px #2563eb',
        outline: 'none'
      }
    },
    tabButtonActive: {
      color: '#2563eb',
      background: '#eff6ff',
      '&::after': {
        content: '""',
        position: 'absolute',
        bottom: '-14px',
        left: 0,
        width: '100%',
        height: '3px',
        background: '#2563eb',
        borderRadius: '3px'
      }
    },
    section: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    },
    searchSection: {
      display: 'flex',
      gap: '16px',
      flexWrap: 'wrap',
      marginBottom: '24px',
      '@media (max-width: 600px)': {
        flexDirection: 'column'
      }
    },
    searchInput: {
      flex: 1,
      minWidth: '300px',
      padding: '12px 16px',
      border: '1px solid #e2e8f0',
      borderRadius: '8px',
      fontSize: '14px',
      color: '#1e293b',
      background: '#f8fafc',
      transition: 'all 0.2s ease',
      '&:focus': {
        outline: 'none',
        borderColor: '#2563eb',
        boxShadow: '0 0 0 2px #eff6ff'
      }
    },
    filterSelect: {
      minWidth: '160px',
      padding: '12px 16px',
      border: '1px solid #e2e8f0',
      borderRadius: '8px',
      fontSize: '14px',
      color: '#1e293b',
      background: '#f8fafc',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      '&:focus': {
        outline: 'none',
        borderColor: '#2563eb',
        boxShadow: '0 0 0 2px #eff6ff'
      }
    },
    listContainer: {
      display: 'grid',
      gap: '16px',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      '@media (max-width: 600px)': {
        gridTemplateColumns: '1fr'
      }
    },
    listItem: {
      background: '#fff',
      borderRadius: '12px',
      padding: '20px',
      border: '1px solid #e2e8f0',
      transition: 'all 0.2s ease',
      cursor: 'pointer',
      '&:hover': {
        transform: 'translateY(-2px)',
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
      }
    },
    listItemHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '16px'
    },
    listItemContent: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    avatar: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      background: '#f1f5f9',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#64748b'
    },
    listItemInfo: {
      display: 'flex',
      flexDirection: 'column',
      gap: '4px'
    },
    listItemTitle: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#1e293b'
    },
    listItemSubtitle: {
      fontSize: '14px',
      color: '#64748b'
    },
    statusBadge: {
      padding: '4px 8px',
      borderRadius: '6px',
      fontSize: '12px',
      fontWeight: '600',
      display: 'flex',
      alignItems: 'center',
      gap: '4px'
    },
    statusActive: {
      background: '#dcfce7',
      color: '#059669'
    },
    statusCompleted: {
      background: '#e0e7ff',
      color: '#2563eb'
    },
    statusPending: {
      background: '#fef3c7',
      color: '#b45309'
    },
    emptyState: {
      textAlign: 'center',
      padding: '48px 24px',
      background: '#f8fafc',
      borderRadius: '12px',
      border: '1px dashed #cbd5e1'
    },
    emptyStateIcon: {
      fontSize: '48px',
      color: '#94a3b8',
      marginBottom: '16px'
    },
    emptyStateText: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#1e293b',
      marginBottom: '8px'
    },
    emptyStateSubtext: {
      fontSize: '14px',
      color: '#64748b'
    },
    toast: {
      position: 'fixed',
      top: '32px',
      right: '32px',
      background: '#bbf7d0',
      color: '#059669',
      borderRadius: '8px',
      padding: '14px 28px',
      fontWeight: '700',
      fontSize: '16px',
      boxShadow: '0 2px 8px #05966922',
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      animation: 'slideIn 0.3s ease'
    },
    modalBackground: {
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
      backdropFilter: 'blur(4px)',
      animation: 'fadeIn 0.2s ease'
    },
    modal: {
      background: '#fff',
      borderRadius: '16px',
      padding: '24px',
      minWidth: '320px',
      maxWidth: '600px',
      width: '90%',
      boxShadow: '0 8px 32px #0005',
      animation: 'slideUp 0.3s ease'
    }
  };

  // Add keyframe animations
  const keyframes = `
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes slideUp {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }

    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }

    @keyframes pulse {
      0% { transform: scale(1); }
      50% { transform: scale(1.05); }
      100% { transform: scale(1); }
    }
  `;

  const handleCloseReportDetails = () => {
    setShowReportDetails(null);
  };

  const renderReportDetailsModal = () => {
    if (!showReportDetails) return null;

    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
      }}>
        <div style={{
          background: '#fff',
          borderRadius: '12px',
          padding: '24px',
          width: '90%',
          maxWidth: '800px',
          maxHeight: '90vh',
          overflowY: 'auto'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '20px'
          }}>
            <h2 style={{ margin: 0, color: '#1e40af' }}>Report Details</h2>
            <button
              onClick={handleCloseReportDetails}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '20px',
                cursor: 'pointer',
                color: '#64748b'
              }}
            >
              ×
            </button>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ color: '#1e40af', marginBottom: '8px' }}>{showReportDetails.title}</h3>
            <div style={{ color: '#64748b', marginBottom: '16px' }}>
              Submitted by {showReportDetails.student} ({showReportDetails.major})
            </div>
            <div style={{
              padding: '12px',
              background: '#f8fafc',
              borderRadius: '8px',
              marginBottom: '16px'
            }}>
              <div style={{ marginBottom: '8px' }}>
                <strong>Company:</strong> {showReportDetails.company}
              </div>
              <div style={{ marginBottom: '8px' }}>
                <strong>Company Supervisor:</strong> {showReportDetails.supervisor}
              </div>
              <div style={{ marginBottom: '8px' }}>
                <strong>Internship Period:</strong> {showReportDetails.startDate} - {showReportDetails.endDate}
              </div>
              <div style={{ marginBottom: '8px' }}>
                <strong>Submission Date:</strong> {showReportDetails.submissionDate}
              </div>
              <div>
                <strong>Status:</strong> {showReportDetails.status}
              </div>
            </div>
            {showReportDetails.comment && (
              <div style={{
                padding: '12px',
                background: showReportDetails.status === 'Rejected' ? '#fee2e2' : '#fef3c7',
                borderRadius: '8px',
                marginBottom: '16px'
              }}>
                <h4 style={{ color: showReportDetails.status === 'Rejected' ? '#dc2626' : '#d97706', marginBottom: '8px' }}>
                  {showReportDetails.status === 'Rejected' ? 'Rejection Reason' : 'Flag Comment'}
                </h4>
                <p style={{ color: showReportDetails.status === 'Rejected' ? '#991b1b' : '#92400e' }}>
                  {showReportDetails.comment}
                </p>
              </div>
            )}
          </div>

          <div style={{
            display: 'flex',
            gap: '12px',
            justifyContent: 'flex-end'
          }}>
            <button
              onClick={handleCloseReportDetails}
              style={{
                padding: '10px 20px',
                background: '#f1f5f9',
                color: '#475569',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              Close
            </button>
            <button
              onClick={() => handleDownloadReport(showReportDetails)}
              style={{
                padding: '10px 20px',
                background: '#2563eb',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <FaDownload style={{ fontSize: '14px' }} />
              Download Report
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderCommentModal = () => {
    if (!showCommentModal || !commentReport) return null;

    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
      }}>
        <div style={{
          background: '#fff',
          borderRadius: '12px',
          padding: '24px',
          width: '90%',
          maxWidth: '500px'
        }}>
          <h3 style={{ margin: '0 0 20px 0', color: '#1e40af' }}>
            {commentReport.action === 'reject' ? 'Reject Report' : 'Flag Report'}
          </h3>
          <p style={{ 
            color: '#64748b', 
            marginBottom: '16px',
            fontSize: '14px'
          }}>
            Please provide a reason for {commentReport.action === 'reject' ? 'rejecting' : 'flagging'} this report.
          </p>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={`Enter reason for ${commentReport.action === 'reject' ? 'rejection' : 'flagging'}...`}
            style={{
              width: '100%',
              minHeight: '120px',
              padding: '12px',
              borderRadius: '8px',
              border: '1px solid #e2e8f0',
              marginBottom: '20px',
              resize: 'vertical',
              fontSize: '14px',
              fontFamily: 'inherit'
            }}
          />
          <div style={{
            display: 'flex',
            gap: '12px',
            justifyContent: 'flex-end'
          }}>
            <button
              onClick={() => {
                setShowCommentModal(false);
                setCommentReport(null);
                setComment('');
              }}
              style={{
                padding: '10px 20px',
                background: '#f1f5f9',
                color: '#475569',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '500'
              }}
            >
              Cancel
            </button>
            <button
              onClick={handleCommentSubmit}
              style={{
                padding: '10px 20px',
                background: commentReport.action === 'reject' ? '#dc2626' : '#f59e0b',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '500'
              }}
            >
              {commentReport.action === 'reject' ? 'Reject Report' : 'Flag Report'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderCompanyDetailsModal = () => {
    if (!showCompanyDetails) return null;

    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
      }}>
        <div style={{
          background: '#fff',
          borderRadius: '12px',
          padding: '24px',
          width: '90%',
          maxWidth: '600px',
          maxHeight: '90vh',
          overflowY: 'auto'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '20px'
          }}>
            <h2 style={{ margin: 0, color: '#1e40af' }}>Company Details</h2>
            <button
              onClick={() => setShowCompanyDetails(null)}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '20px',
                cursor: 'pointer',
                color: '#64748b'
              }}
            >
              ×
            </button>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ color: '#1e40af', marginBottom: '8px' }}>{showCompanyDetails.name}</h3>
            <div style={{
              padding: '12px',
              background: '#f8fafc',
              borderRadius: '8px',
              marginBottom: '16px'
            }}>
              <div style={{ marginBottom: '8px' }}>
                <strong>Industry:</strong> {showCompanyDetails.industry}
              </div>
              <div style={{ marginBottom: '8px' }}>
                <strong>Status:</strong> {showCompanyDetails.status}
              </div>
              <div style={{ marginBottom: '8px' }}>
                <strong>Total Interns:</strong> {showCompanyDetails.totalInterns}
              </div>
              <div style={{ marginBottom: '8px' }}>
                <strong>Current Interns:</strong> {showCompanyDetails.currentInterns}
              </div>
              <div>
                <strong>Rating:</strong> {showCompanyDetails.rating}/5.0
              </div>
            </div>
          </div>

          <div style={{
            display: 'flex',
            gap: '12px',
            justifyContent: 'flex-end'
          }}>
            <button
              onClick={() => setShowCompanyDetails(null)}
              style={{
                padding: '10px 20px',
                background: '#f1f5f9',
                color: '#475569',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Add notification handler
  const handleNotification = (message, type = 'info') => {
    const id = Date.now();
    setNotifications(prev => [...prev, {
      id,
      type,
      message,
      date: new Date().toLocaleString()
    }]);

    // Automatically dismiss notification after 5 seconds
    setTimeout(() => {
      handleDismissNotification(id);
    }, 5000);
  };

  // Update all notification calls to use handleNotification
  const handleEvaluationSubmit = (evaluation) => {
    handleNotification(`Report evaluation submitted: ${evaluation}`, 'success');
  };

  const handleAcceptReport = () => {
    handleNotification('Report accepted successfully!', 'success');
  };

  const handleDownloadStatistics = () => {
    handleNotification('📊 Statistics report downloaded!', 'success');
  };

  // Add handleDismissNotification function
  const handleDismissNotification = (id) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  };

  return (
    <>
      <style>{keyframes}</style>
      <div style={styles.root}>
        {/* Left Side: Faculty Info */}
        <div style={styles.leftPanel}>
          <img 
            src={facultyInfo.avatar} 
            alt={facultyInfo.name} 
            style={{ 
              width: 150, 
              height: 150, 
              borderRadius: '50%', 
              marginBottom: 32, 
              objectFit: 'cover', 
              border: '4px solid #fff',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease'
            }} 
            onMouseOver={e => e.target.style.transform = 'scale(1.05)'}
            onMouseOut={e => e.target.style.transform = 'scale(1)'}
          />
          <span style={{ 
            fontWeight: 800, 
            fontSize: 38, 
            letterSpacing: 1.2, 
            textShadow: '0 2px 8px #7c3aed55', 
            marginBottom: 14,
            textAlign: 'center'
          }}>
            {facultyInfo.name}
          </span>
          <span style={{ 
            fontSize: 19, 
            fontWeight: 600, 
            color: '#e0e7ff', 
            textShadow: '0 2px 8px #1e3a8a55', 
            marginBottom: 22,
            textAlign: 'center'
          }}>
            {facultyInfo.title} • {facultyInfo.department}
          </span>
          <div style={{ 
            maxWidth: 370, 
            color: '#e0e7ff', 
            fontSize: 16, 
            textAlign: 'center', 
            lineHeight: 1.7, 
            background: 'rgba(30,58,138,0.18)', 
            borderRadius: 16, 
            padding: '24px', 
            marginBottom: 0,
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.1)'
          }}>
            Specializing in {facultyInfo.specialization}. Dedicated to guiding students through their internship journey and ensuring academic excellence.
          </div>
          <div style={{ 
            marginTop: 32, 
            color: '#e0e7ff', 
            fontSize: 15, 
            fontStyle: 'italic', 
            textAlign: 'center', 
            maxWidth: 340,
            opacity: 0.9
          }}>
            "Education is not the filling of a pail, but the lighting of a fire."
          </div>
        </div>

        {/* Right Side: Dashboard Card */}
        <div style={styles.rightPanel}>
          <section style={styles.card} aria-label="Faculty Dashboard Card">
            {/* Tabs */}
            <div style={styles.tabs} role="tablist">
              <button 
                style={{
                  ...styles.tabButton,
                  ...(tab === 'students' ? styles.tabButtonActive : {}),
                  ...(tab === 'students' ? { '&::after': styles.tabButtonActiveAfter } : {})
                }}
                onClick={() => setTab('students')}
                role="tab"
                aria-selected={tab === 'students'}
                aria-controls="students-panel"
              >
                <FaUserGraduate style={{ fontSize: '16px' }} /> 
                My Students
              </button>
              <button 
                style={{
                  ...styles.tabButton,
                  ...(tab === 'reports' ? styles.tabButtonActive : {}),
                  ...(tab === 'reports' ? { '&::after': styles.tabButtonActiveAfter } : {})
                }}
                onClick={() => setTab('reports')}
                role="tab"
                aria-selected={tab === 'reports'}
                aria-controls="reports-panel"
              >
                <FaFileAlt style={{ fontSize: '16px' }} /> 
                Reports
              </button>
              <button 
                style={{
                  ...styles.tabButton,
                  ...(tab === 'companies' ? styles.tabButtonActive : {}),
                  ...(tab === 'companies' ? { '&::after': styles.tabButtonActiveAfter } : {})
                }}
                onClick={() => setTab('companies')}
                role="tab"
                aria-selected={tab === 'companies'}
                aria-controls="companies-panel"
              >
                <FaBuilding style={{ fontSize: '16px' }} /> 
                Companies
              </button>
              <button 
                style={{
                  ...styles.tabButton,
                  ...(tab === 'statistics' ? styles.tabButtonActive : {}),
                  ...(tab === 'statistics' ? { '&::after': styles.tabButtonActiveAfter } : {})
                }}
                onClick={() => setTab('statistics')}
                role="tab"
                aria-selected={tab === 'statistics'}
                aria-controls="statistics-panel"
              >
                <FaChartBar style={{ fontSize: '16px' }} /> 
                Statistics
              </button>
            </div>

            {/* Content Sections */}
            <div style={styles.section}>
              {/* ... existing tab content ... */}
              {tab === 'students' && (
                <>
                  <div style={styles.searchSection}>
                    <input
                      type="text"
                      placeholder="Search students..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      style={styles.searchInput}
                    />
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      style={styles.filterSelect}
                    >
                      <option value="">All Status</option>
                      <option value="Active">Active</option>
                      <option value="Completed">Completed</option>
                    </select>
                    <select
                      value={majorFilter}
                      onChange={(e) => setMajorFilter(e.target.value)}
                      style={styles.filterSelect}
                    >
                      <option value="">All Majors</option>
                      <option value="Media Engineering">Media Engineering</option>
                      <option value="Computer Science">Computer Science</option>
                    </select>
                  </div>

                  <div style={styles.listContainer}>
                    {filteredStudents.length > 0 ? (
                      filteredStudents.map(student => (
                        <div
                          key={student.id}
                          style={styles.listItem}
                          onClick={() => setShowStudentDetails(student)}
                        >
                          <div style={styles.listItemHeader}>
                            <div style={styles.listItemContent}>
                              <div style={styles.avatar}>
                                <FaUserGraduate style={{ fontSize: '20px' }} />
                              </div>
                              <div style={styles.listItemInfo}>
                                <div style={styles.listItemTitle}>{student.name}</div>
                                <div style={styles.listItemSubtitle}>
                                  {student.major} • Semester {student.semester}
                                </div>
                              </div>
                            </div>
                            <div style={{
                              ...styles.statusBadge,
                              ...(student.status === 'Active' ? styles.statusActive :
                                   student.status === 'Completed' ? styles.statusCompleted :
                                   styles.statusPending)
                            }}>
                              {student.status === 'Active' && <FaCheckCircle />}
                              {student.status === 'Completed' && <FaClipboardCheck />}
                              {student.status === 'Pending' && <FaClock />}
                              {student.status}
                            </div>
                          </div>
                          <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                            gap: '16px',
                            color: '#475569',
                            padding: '16px',
                            background: '#f8fafc',
                            borderRadius: '12px'
                          }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px' }}>
                              <FaBuilding style={{ color: '#64748b', fontSize: '16px' }} />
                              <span>{student.company}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px' }}>
                              <FaCalendarAlt style={{ color: '#64748b', fontSize: '16px' }} />
                              <span>{student.startDate} - {student.endDate}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px' }}>
                              <FaUserTie style={{ color: '#64748b', fontSize: '16px' }} />
                              <span>{student.supervisor}</span>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div style={styles.emptyState}>
                        <FaUserGraduate style={styles.emptyStateIcon} />
                        <div style={styles.emptyStateText}>No students found</div>
                        <div style={styles.emptyStateSubtext}>
                          Try adjusting your search or filters to find what you're looking for.
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}
              {tab === 'reports' && (
                <>
                  <div style={styles.searchSection}>
                    <input
                      type="text"
                      placeholder="Search reports..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      style={styles.searchInput}
                    />
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      style={styles.filterSelect}
                    >
                      <option value="">All Status</option>
                      <option value="Pending">Pending</option>
                      <option value="Accepted">Accepted</option>
                      <option value="Rejected">Rejected</option>
                      <option value="Flagged">Flagged</option>
                    </select>
                    <select
                      value={majorFilter}
                      onChange={(e) => setMajorFilter(e.target.value)}
                      style={styles.filterSelect}
                    >
                      <option value="">All Majors</option>
                      <option value="Media Engineering">Media Engineering</option>
                      <option value="Computer Science">Computer Science</option>
                    </select>
                  </div>

                  <div style={styles.listContainer}>
                    {filteredReports.length > 0 ? (
                      filteredReports.map(report => (
                        <div
                          key={report.id}
                          style={styles.listItem}
                        >
                          <div style={styles.listItemHeader}>
                            <div style={styles.listItemContent}>
                              <div style={styles.avatar}>
                                <FaFileAlt style={{ fontSize: '20px' }} />
                              </div>
                              <div style={styles.listItemInfo}>
                                <div style={styles.listItemTitle}>{report.title}</div>
                                <div style={styles.listItemSubtitle}>
                                  {report.student} • {report.major}
                                </div>
                              </div>
                            </div>
                          <div style={{ 
                              ...styles.statusBadge,
                              ...(report.status === 'Accepted' ? styles.statusActive :
                                   report.status === 'Pending' ? styles.statusPending :
                                   report.status === 'Flagged' ? { background: '#fee2e2', color: '#dc2626' } :
                                   { background: '#f1f5f9', color: '#64748b' })
                            }}>
                              {report.status === 'Accepted' && <FaCheckCircle />}
                              {report.status === 'Pending' && <FaClock />}
                              {report.status === 'Flagged' && <FaInfoCircle />}
                              {report.status === 'Rejected' && <FaTimesCircle />}
                              {report.status}
                          </div>
                        </div>

                          <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                            gap: '16px',
                            color: '#475569',
                            padding: '16px',
                            background: '#f8fafc',
                            borderRadius: '12px',
                            marginBottom: '16px'
                          }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px' }}>
                              <FaBuilding style={{ color: '#64748b', fontSize: '16px' }} />
                              <span>{report.company}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px' }}>
                              <FaUserTie style={{ color: '#64748b', fontSize: '16px' }} />
                              <span>Supervisor: {report.supervisor}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px' }}>
                              <FaCalendarAlt style={{ color: '#64748b', fontSize: '16px' }} />
                              <span>Period: {report.startDate} - {report.endDate}</span>
                            </div>
                          </div>

                          <div style={{
                            padding: '16px',
                            background: '#f8fafc',
                            borderRadius: '12px',
                            marginBottom: '16px'
                          }}>
                            <div style={{
                              fontSize: '14px',
                              color: '#475569',
                              lineHeight: '1.6'
                            }}>
                              <strong style={{ color: '#1e293b' }}>Details:</strong> {report.details}
                            </div>
                          </div>

                          <div style={{ 
                            display: 'flex',
                            gap: '12px',
                            flexWrap: 'wrap'
                          }}>
                            {report.status === 'Pending' && (
                            <>
                                <button 
                                  style={{ 
                                    background: '#059669', 
                                    color: '#fff',
                                    padding: '10px 20px',
                                    fontSize: '14px',
                                    fontWeight: '500',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    border: 'none',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease'
                                  }} 
                                  onClick={() => handleApproveReport(report.id)}
                                >
                                  <FaCheckCircle style={{ fontSize: '14px' }} />
                                  Accept
                                </button>
                                <button 
                                  style={{ 
                                    background: '#dc2626', 
                                    color: '#fff',
                                    padding: '10px 20px',
                                    fontSize: '14px',
                                    fontWeight: '500',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    border: 'none',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease'
                                  }} 
                                  onClick={() => handleRejectReport(report.id)}
                                >
                                  <FaTimesCircle style={{ fontSize: '14px' }} />
                                  Reject
                                </button>
                                <button 
                                  style={{ 
                                    background: '#f59e0b', 
                                    color: '#fff',
                                    padding: '10px 20px',
                                    fontSize: '14px',
                                    fontWeight: '500',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    border: 'none',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease'
                                  }} 
                                  onClick={() => handleFlagReport(report.id)}
                                >
                                  <FaInfoCircle style={{ fontSize: '14px' }} />
                                  Flag
                                </button>
                            </>
                          )}
                            <button 
                              style={{ 
                                background: '#2563eb', 
                                color: '#fff',
                                padding: '10px 20px',
                                fontSize: '14px',
                                fontWeight: '500',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                border: 'none',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease'
                              }} 
                              onClick={() => setShowReportDetails(report)}
                            >
                              <FaInfoCircle style={{ fontSize: '14px' }} />
                              View Details
                          </button>
                            <button 
                              style={{ 
                                background: '#2563eb', 
                                color: '#fff',
                                padding: '10px 20px',
                                fontSize: '14px',
                                fontWeight: '500',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                border: 'none',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease'
                              }} 
                              onClick={() => handleDownloadReport(report)}
                            >
                              <FaDownload style={{ fontSize: '14px' }} />
                              Download
                            </button>
                        </div>
                      </div>
                      ))
                    ) : (
                      <div style={styles.emptyState}>
                        <FaFileAlt style={styles.emptyStateIcon} />
                        <div style={styles.emptyStateText}>No reports found</div>
                        <div style={styles.emptyStateSubtext}>
                          Try adjusting your search or filters to find what you're looking for.
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}
              {tab === 'companies' && (
                <>
                  <div style={styles.searchSection}>
                    <input
                      type="text"
                      placeholder="Search companies..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      style={styles.searchInput}
                    />
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      style={styles.filterSelect}
                    >
                      <option value="">All Status</option>
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>

                  <div style={styles.listContainer}>
                    {filteredCompanies.length > 0 ? (
                      filteredCompanies.map(company => (
                        <div
                          key={company.id}
                          style={styles.listItem}
                          onClick={() => setShowCompanyDetails(company)}
                        >
                          <div style={styles.listItemHeader}>
                            <div style={styles.listItemContent}>
                              <div style={styles.avatar}>
                                <FaBuilding style={{ fontSize: '20px' }} />
                              </div>
                              <div style={styles.listItemInfo}>
                                <div style={styles.listItemTitle}>{company.name}</div>
                                <div style={styles.listItemSubtitle}>
                                  {company.industry}
                                </div>
                              </div>
                            </div>
                            <div style={{
                              ...styles.statusBadge,
                              ...(company.status === 'Active' ? styles.statusActive :
                                   { background: '#f1f5f9', color: '#64748b' })
                            }}>
                              {company.status === 'Active' && <FaCheckCircle />}
                              {company.status}
                            </div>
                          </div>

                          <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                            gap: '16px',
                            color: '#475569',
                            padding: '16px',
                            background: '#f8fafc',
                            borderRadius: '12px'
                          }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px' }}>
                              <FaUsers style={{ color: '#64748b', fontSize: '16px' }} />
                              <span>Total Interns: {company.totalInterns}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px' }}>
                              <FaUserGraduate style={{ color: '#64748b', fontSize: '16px' }} />
                              <span>Current Interns: {company.currentInterns}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px' }}>
                              <FaChartBar style={{ color: '#64748b', fontSize: '16px' }} />
                              <span>Rating: {company.rating}/5.0</span>
                            </div>
                          </div>

                          <div style={{ 
                            display: 'flex',
                            gap: '12px',
                            marginTop: '16px'
                          }}>
                            <button 
                              style={{
                                background: '#2563eb', 
                                color: '#fff',
                                padding: '10px 20px',
                                fontSize: '14px',
                                fontWeight: '500',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                border: 'none',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease'
                              }}
                              onClick={(e) => {
                                e.stopPropagation();
                                setShowCompanyDetails(company);
                              }}
                            >
                              <FaInfoCircle style={{ fontSize: '14px' }} />
                              View Details
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div style={styles.emptyState}>
                        <FaBuilding style={styles.emptyStateIcon} />
                        <div style={styles.emptyStateText}>No companies found</div>
                        <div style={styles.emptyStateSubtext}>
                          Try adjusting your search or filters to find what you're looking for.
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}
              {tab === 'statistics' && (
                <>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    marginBottom: '24px'
                  }}>
                    <button 
                      style={{ 
                        background: '#2563eb',
                        color: '#fff',
                        padding: '12px 24px',
                        fontSize: '14px',
                        fontWeight: '500',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                      }}
                      onClick={handleDownloadStatisticsReport}
                    >
                      <FaDownload style={{ fontSize: '16px' }} />
                      Download Statistics Report
                    </button>
                  </div>

                  {/* Main Statistics Grid */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '24px',
                    marginBottom: '32px'
                  }}>
                    {/* Key Metrics */}
                    <div style={{
                      background: '#fff',
                      padding: '24px',
                      borderRadius: '16px',
                      border: '1px solid #e2e8f0',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                    }}>
                      <h3 style={{
                        fontSize: '18px',
                        fontWeight: '600',
                        color: '#1e293b',
                        marginBottom: '20px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        <FaUserGraduate style={{ color: '#2563eb' }} />
                        Student Statistics
                      </h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ color: '#64748b', fontSize: '14px' }}>Total Students</span>
                          <span style={{ fontWeight: '600', color: '#1e293b' }}>{statistics.totalStudents}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ color: '#64748b', fontSize: '14px' }}>Active Students</span>
                          <span style={{ fontWeight: '600', color: '#059669' }}>{statistics.activeStudents}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ color: '#64748b', fontSize: '14px' }}>Completed Internships</span>
                          <span style={{ fontWeight: '600', color: '#2563eb' }}>{statistics.completedInternships}</span>
                        </div>
                      </div>
                    </div>

                    <div style={{
                      background: '#fff',
                      padding: '24px',
                      borderRadius: '16px',
                      border: '1px solid #e2e8f0',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                    }}>
                      <h3 style={{
                        fontSize: '18px',
                        fontWeight: '600',
                        color: '#1e293b',
                        marginBottom: '20px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        <FaFileAlt style={{ color: '#2563eb' }} />
                        Report Statistics
                      </h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ color: '#64748b', fontSize: '14px' }}>Pending Reports</span>
                          <span style={{ fontWeight: '600', color: '#b45309' }}>{statistics.pendingReports}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ color: '#64748b', fontSize: '14px' }}>Submitted Reports</span>
                          <span style={{ fontWeight: '600', color: '#059669' }}>{statistics.submittedReports}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ color: '#64748b', fontSize: '14px' }}>Average Review Time</span>
                          <span style={{ fontWeight: '600', color: '#2563eb' }}>{averageReviewTime}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ color: '#64748b', fontSize: '14px' }}>Average Rating</span>
                          <span style={{ fontWeight: '600', color: '#1e293b' }}>{statistics.averageRating}/5.0</span>
                        </div>
                      </div>
                    </div>

                    <div style={{
                      background: '#fff',
                      padding: '24px',
                      borderRadius: '16px',
                      border: '1px solid #e2e8f0',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                    }}>
                      <h3 style={{
                        fontSize: '18px',
                        fontWeight: '600',
                        color: '#1e293b',
                        marginBottom: '20px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        <FaBuilding style={{ color: '#2563eb' }} />
                        Company Statistics
                      </h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ color: '#64748b', fontSize: '14px' }}>Active Companies</span>
                          <span style={{ fontWeight: '600', color: '#059669' }}>{statistics.activeCompanies}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ color: '#64748b', fontSize: '14px' }}>Average Company Rating</span>
                          <span style={{ fontWeight: '600', color: '#1e293b' }}>{statistics.averageRating}/5.0</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ color: '#64748b', fontSize: '14px' }}>Top Company by Internships</span>
                          <span style={{ fontWeight: '600', color: '#2563eb' }}>{topCompaniesByInternships[0].name} ({topCompaniesByInternships[0].totalInterns})</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Advanced Statistics */}
                  <div style={{
                    background: '#fff',
                    padding: '24px',
                    borderRadius: '16px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                  }}>
                    <h3 style={{
                      fontSize: '18px',
                      fontWeight: '600',
                      color: '#1e293b',
                      marginBottom: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}>
                      <FaChartLine style={{ color: '#2563eb' }} />
                      Advanced Statistics
                    </h3>

                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                      gap: '24px'
                    }}>
                      {/* Reports per Cycle */}
                      <div>
                        <h4 style={{
                          fontSize: '16px',
                          fontWeight: '600',
                          color: '#1e293b',
                          marginBottom: '16px'
                        }}>
                          Reports per Cycle
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          {reportsPerCycle.map(cycle => (
                            <div key={cycle.cycle} style={{
                              background: '#f8fafc',
                              padding: '12px',
                              borderRadius: '8px'
                            }}>
                              <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginBottom: '8px'
                              }}>
                                <span style={{ color: '#64748b', fontSize: '14px' }}>Cycle {cycle.cycle}</span>
                              </div>
                              <div style={{ display: 'flex', gap: '12px' }}>
                                <div style={{
                                  flex: 1,
                                  background: '#dcfce7',
                                  padding: '8px',
                                  borderRadius: '6px',
                                  textAlign: 'center'
                                }}>
                                  <div style={{ color: '#059669', fontWeight: '600' }}>{cycle.accepted}</div>
                                  <div style={{ color: '#059669', fontSize: '12px' }}>Accepted</div>
                                </div>
                                <div style={{
                                  flex: 1,
                                  background: '#fee2e2',
                                  padding: '8px',
                                  borderRadius: '6px',
                                  textAlign: 'center'
                                }}>
                                  <div style={{ color: '#dc2626', fontWeight: '600' }}>{cycle.rejected}</div>
                                  <div style={{ color: '#dc2626', fontSize: '12px' }}>Rejected</div>
                                </div>
                                <div style={{
                                  flex: 1,
                                  background: '#fef3c7',
                                  padding: '8px',
                                  borderRadius: '6px',
                                  textAlign: 'center'
                                }}>
                                  <div style={{ color: '#b45309', fontWeight: '600' }}>{cycle.flagged}</div>
                                  <div style={{ color: '#b45309', fontSize: '12px' }}>Flagged</div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Most Used Courses */}
                      <div>
                        <h4 style={{
                          fontSize: '16px',
                          fontWeight: '600',
                          color: '#1e293b',
                          marginBottom: '16px'
                        }}>
                          Most Used Courses
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          {mostUsedCourses.map(course => (
                            <div key={course.name} style={{
                              background: '#f8fafc',
                              padding: '12px',
                              borderRadius: '8px',
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center'
                            }}>
                              <span style={{ color: '#64748b', fontSize: '14px' }}>{course.name}</span>
                              <span style={{ 
                                background: '#dbeafe',
                                color: '#2563eb',
                                padding: '4px 12px',
                                borderRadius: '20px',
                                fontSize: '14px',
                                fontWeight: '600'
                              }}>
                                {course.count} internships
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Top Rated Companies */}
                      <div>
                        <h4 style={{
                          fontSize: '16px',
                          fontWeight: '600',
                          color: '#1e293b',
                          marginBottom: '16px'
                        }}>
                          Top Rated Companies
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          {topRatedCompanies.map(company => (
                            <div key={company.id} style={{
                              background: '#f8fafc',
                              padding: '12px',
                              borderRadius: '8px',
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center'
                            }}>
                              <span style={{ color: '#64748b', fontSize: '14px' }}>{company.name}</span>
                              <span style={{ 
                                background: '#dcfce7',
                                color: '#059669',
                                padding: '4px 12px',
                                borderRadius: '20px',
                                fontSize: '14px',
                                fontWeight: '600'
                              }}>
                                {company.rating}/5.0
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Top Companies by Internship Count */}
                      <div>
                        <h4 style={{
                          fontSize: '16px',
                          fontWeight: '600',
                          color: '#1e293b',
                          marginBottom: '16px'
                        }}>
                          Top Companies by Internship Count
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          {topCompaniesByInternships.map(company => (
                            <div key={company.id} style={{
                              background: '#f8fafc',
                              padding: '12px',
                              borderRadius: '8px',
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center'
                            }}>
                              <span style={{ color: '#64748b', fontSize: '14px' }}>{company.name}</span>
                              <span style={{ 
                                background: '#dbeafe',
                                color: '#2563eb',
                                padding: '4px 12px',
                                borderRadius: '20px',
                                fontSize: '14px',
                                fontWeight: '600'
                              }}>
                                {company.totalInterns} internships
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </section>
        </div>

        {/* Replace NotificationContainer with a custom notification system */}
        {notifications.length > 0 && (
          <div style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'column',
            gap: '10px'
          }}>
            {notifications.map(notification => (
              <div
                key={notification.id}
                style={{
                  background: notification.type === 'success' ? '#dcfce7' : 
                             notification.type === 'error' ? '#fee2e2' : '#dbeafe',
                  color: notification.type === 'success' ? '#059669' :
                         notification.type === 'error' ? '#dc2626' : '#2563eb',
                  padding: '12px 24px',
                  borderRadius: '8px',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  animation: 'slideIn 0.3s ease'
                }}
              >
                {notification.type === 'success' && <FaCheckCircle />}
                {notification.type === 'error' && <FaTimesCircle />}
                {notification.type === 'info' && <FaInfoCircle />}
                <span>{notification.message}</span>
                <button
                  onClick={() => handleDismissNotification(notification.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'inherit',
                    cursor: 'pointer',
                    padding: '4px',
                    marginLeft: '10px'
                  }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      {renderReportDetailsModal()}
      {renderCommentModal()}
      {renderCompanyDetailsModal()}
    </>
  );
}

export default FacultyDashboard; 
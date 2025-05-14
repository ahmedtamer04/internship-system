import React, { useState } from 'react';
import { FaBuilding, FaUserGraduate, FaFileAlt, FaCalendarAlt, FaChartBar, FaCheckCircle, FaTimesCircle, FaIndustry, FaUsers, FaEnvelope, FaDownload, FaInfoCircle, FaMoneyBillWave } from 'react-icons/fa';
import scadLogo from '../assets/scad logo.png';
import jsPDF from 'jspdf';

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
    { id: 4, name: 'Layla Radwan', major: 'Engineering', semester: 6, status: 'Active', email: 'layla.radwan@guc.com' },
    { id: 5, name: 'Ahmed Mostafa', major: 'Computer Science', semester: 5, status: 'Active', email: 'ahmed.mostafa@guc.com' }
  ]);
  const [reports, setReports] = useState([
    { 
      id: 1, 
      student: 'Ziad Khaled', 
      major: 'Media Engineering', 
      title: 'AI Internship Experience', 
      status: 'Pending', 
      details: 'Worked on AI models at TechCorp. Implemented machine learning algorithms for data analysis.',
      clarification: '',
      companyName: 'TechCorp',
      supervisor: 'Dr. Mohamed Ali',
      startDate: '2024-02-01',
      endDate: '2024-05-01'
    },
    { 
      id: 2, 
      student: 'Lina Farouk', 
      major: 'Computer Science', 
      title: 'Web Development Internship Report', 
      status: 'Flagged', 
      details: 'Frontend development at Orange Egypt. Implemented responsive designs and REST APIs.',
      clarification: '',
      companyName: 'Orange Egypt',
      supervisor: 'Eng. Sarah Ahmed',
      startDate: '2024-01-15',
      endDate: '2024-04-15'
    },
    { 
      id: 3, 
      student: 'Mariam Samir', 
      major: 'Media Engineering', 
      title: 'Research Internship Report', 
      status: 'Accepted', 
      details: 'Research at GUC Labs focusing on computer vision applications. Successfully implemented and tested new algorithms.',
      clarification: '',
      companyName: 'GUC Labs',
      supervisor: 'Prof. Ahmed Hassan',
      startDate: '2024-03-01',
      endDate: '2024-06-01'
    },
    {
      id: 4,
      student: 'Omar Hassan',
      major: 'Computer Science',
      title: 'Software Engineering Internship Report',
      status: 'Rejected',
      details: 'Worked on backend development at IBM Egypt. Developed microservices architecture.',
      clarification: '',
      companyName: 'IBM Egypt',
      supervisor: 'Eng. Mahmoud Ali',
      startDate: '2024-02-15',
      endDate: '2024-05-15'
    }
  ]);
  const [cycleStart, setCycleStart] = useState('');
  const [cycleEnd, setCycleEnd] = useState('');
  const [cycleSet, setCycleSet] = useState(false);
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
    totalCompanies: companies.length,
    totalStudents: students.length,
    totalReports: reports.length,
    accepted: reports.filter(r => r.status === 'Accepted').length,
    flagged: reports.filter(r => r.status === 'Flagged').length,
    rejected: reports.filter(r => r.status === 'Rejected').length,
    topMajors: [...new Set(students.map(s => s.major))]
  });
  const [showCompanyDetails, setShowCompanyDetails] = useState(null);
  const [internships] = useState([
    {
      id: 1,
      title: 'Software Development Intern',
      companyName: 'TechCorp',
      industry: 'Technology',
      duration: '3 months',
      isPaid: true,
      salary: '2000 EGP/month',
      location: 'Cairo, Egypt',
      description: 'Join our development team to work on cutting-edge software projects.',
      requiredSkills: ['JavaScript', 'React', 'Node.js', 'SQL', 'Git']
    },
    {
      id: 2,
      title: 'Network Engineering Intern',
      companyName: 'Orange Egypt',
      industry: 'Telecommunications',
      duration: '6 months',
      isPaid: true,
      salary: '2500 EGP/month',
      location: 'Smart Village, Egypt',
      description: 'Work with our network team on 5G implementation projects.',
      requiredSkills: ['Network Protocols', 'Cisco', 'Linux', 'Python', 'TCP/IP']
    },
    {
      id: 3,
      title: 'UI/UX Design Intern',
      companyName: 'Digital Solutions',
      industry: 'Technology',
      duration: '2 months',
      isPaid: false,
      location: 'Cairo, Egypt',
      description: 'Design user interfaces for mobile applications and web platforms.',
      requiredSkills: ['Figma', 'Adobe XD', 'UI Design', 'User Research', 'Prototyping']
    }
  ]);
  const [studentStatus, setStudentStatus] = useState('');
  const [scadSearch, setScadSearch] = useState('');
  const [industryFilter, setIndustryFilter] = useState('');
  const [durationFilter, setDurationFilter] = useState('');
  const [paidFilter, setPaidFilter] = useState('all');

  // Add arrays for filter options
  const industries = ['Technology', 'Telecommunications', 'Engineering', 'Finance', 'Healthcare', 'Education'];
  const durations = ['1 month', '2 months', '3 months', '6 months', '1 year'];

  // Add new state for evaluations
  const [evaluationSearch, setEvaluationSearch] = useState('');
  const [evaluationStatus, setEvaluationStatus] = useState('');
  const [evaluationCompany, setEvaluationCompany] = useState('');
  const [selectedEvaluation, setSelectedEvaluation] = useState(null);
  const [evaluations, setEvaluations] = useState([
    {
      id: 1,
      student: 'Layla Radwan',
      major: 'Engineering',
      companyName: 'Siemens',
      supervisor: 'Dr. Ahmed Hassan',
      startDate: '2024-01-15',
      endDate: '2024-04-15',
      status: 'Completed',
      evaluationDetails: {
        technicalSkills: 'Excellent',
        communicationSkills: 'Very Good',
        problemSolving: 'Excellent',
        teamwork: 'Very Good',
        attendance: 'Perfect',
        overallRating: '4.5/5',
        recommendations: 'Highly recommended for future opportunities',
        projectDetails: 'Successfully implemented automation solutions for production line optimization'
      }
    },
    {
      id: 2,
      student: 'Ziad Khaled',
      major: 'Media Engineering',
      companyName: 'TechCorp',
      supervisor: 'Eng. Mohamed Ali',
      startDate: '2024-02-01',
      endDate: '2024-05-01',
      status: 'Pending',
      evaluationDetails: {
        technicalSkills: 'Very Good',
        communicationSkills: 'Good',
        problemSolving: 'Very Good',
        teamwork: 'Excellent',
        attendance: 'Very Good',
        overallRating: '4.0/5',
        recommendations: 'Recommended for future opportunities',
        projectDetails: 'Worked on AI model development and implementation'
      }
    }
  ]);

  // Filter evaluations
  const filteredEvaluations = evaluations.filter(evaluation => {
    const searchMatch = evaluation.student.toLowerCase().includes(evaluationSearch.toLowerCase()) ||
                       evaluation.companyName.toLowerCase().includes(evaluationSearch.toLowerCase());
    const statusMatch = !evaluationStatus || evaluation.status === evaluationStatus;
    const companyMatch = !evaluationCompany || evaluation.companyName === evaluationCompany;
    return searchMatch && statusMatch && companyMatch;
  });

  // Get unique companies for filter
  const evaluationCompanies = [...new Set(evaluations.map(e => e.companyName))];

  // Company actions
  const handleCompanyDecision = (id, decision) => {
    setCompanies(companies.map(c => c.id === id ? { ...c, status: decision } : c));
    addNotification(`Company ${decision === 'Approved' ? 'approved' : 'rejected'}!`, decision === 'Approved' ? 'success' : 'error');
  };

  // Student profile
  const handleViewStudent = (student) => setSelectedStudent(student);

  // Report clarification
  const handleClarification = (id) => {
    setReports(reports.map(r => r.id === id ? { ...r, clarification: clarificationDraft } : r));
    setClarificationDraft('');
    addNotification('Clarification submitted!', 'success');
  };

  // Download statistics
  const handleDownloadStats = (report) => {
    const doc = new jsPDF();
    
    // Add title
    doc.setFontSize(20);
    doc.text(report.title, 20, 20);
    
    // Add date
    doc.setFontSize(12);
    doc.text(`Generated on: ${report.date}`, 20, 30);
    
    // Add content based on report type
    if (report.statistics) {
      doc.setFontSize(14);
      doc.text('Overall Statistics:', 20, 45);
      doc.setFontSize(12);
      doc.text(`Total Companies: ${report.statistics.companies}`, 20, 55);
      doc.text(`Total Students: ${report.statistics.students}`, 20, 65);
      doc.text(`Total Reports: ${report.statistics.reports}`, 20, 75);
      doc.text(`Accepted Reports: ${report.statistics.accepted}`, 20, 85);
      doc.text(`Flagged Reports: ${report.statistics.flagged}`, 20, 95);
      doc.text(`Rejected Reports: ${report.statistics.rejected}`, 20, 105);
      doc.text(`Top Majors: ${report.statistics.majors.join(', ')}`, 20, 115);
    } else if (report.students) {
      doc.setFontSize(14);
      doc.text('Student Distribution:', 20, 45);
      doc.setFontSize(12);
      report.students.forEach((student, index) => {
        doc.text(`${student.name} - ${student.major} (Semester ${student.semester}) - ${student.status}`, 20, 55 + (index * 10));
      });
    } else if (report.reports) {
      doc.setFontSize(14);
      doc.text('Report Status Analysis:', 20, 45);
      doc.setFontSize(12);
      report.reports.forEach((report, index) => {
        doc.text(`${report.student} - ${report.title} - ${report.status}${report.hasClarification ? ' (Has Clarification)' : ''}`, 20, 55 + (index * 10));
      });
    }
    
    // Save the PDF
    doc.save(`${report.title.toLowerCase().replace(/\s+/g, '-')}.pdf`);
    addNotification('📊 Report downloaded successfully!', 'success');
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

  const filteredScadInternships = internships.filter(i =>
    i.title.toLowerCase().includes(scadSearch.toLowerCase()) &&
    (industryFilter === '' || i.industry.toLowerCase().includes(industryFilter.toLowerCase())) &&
    (durationFilter === '' || i.duration.includes(durationFilter)) &&
    (paidFilter === 'all' || (i.isPaid && paidFilter === 'paid') || (!i.isPaid && paidFilter === 'unpaid'))
  );

  // Add state for clarification
  const [clarificationText, setClarificationText] = useState('');

  // Add clarification handler
  const handleSubmitClarification = (evaluationId) => {
    setEvaluations(evaluations.map(evaluation => 
      evaluation.id === evaluationId 
        ? { ...evaluation, clarification: clarificationText }
        : evaluation
    ));
    setClarificationText('');
    addNotification('Clarification submitted successfully!', 'success');
  };

  const [generatedReport, setGeneratedReport] = useState({ type: '', data: null });
  const [editableReport, setEditableReport] = useState(null);

  const [appointments, setAppointments] = useState([
    { id: 1, student: 'Ziad Khaled', date: '2024-07-01', time: '14:00', reason: 'Career guidance', status: 'pending', online: false },
    { id: 2, student: 'Lina Farouk', date: '2024-07-02', time: '11:00', reason: 'Report clarification', status: 'pending', online: false }
  ]);
  const [showAppointmentModal, setShowAppointmentModal] = useState(false);
  const [appointmentForm, setAppointmentForm] = useState({ student: '', date: '', time: '', reason: 'Career guidance' });
  const studentsList = students.map(s => s.name);

  const handleAcceptAppointment = (id) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'accepted' } : a));
    addNotification('Appointment accepted!', 'success');
  };
  const handleRejectAppointment = (id) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'rejected' } : a));
    addNotification('Appointment rejected.', 'error');
  };
  const handleToggleOnline = (id) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, online: !a.online } : a));
  };
  const handleRequestAppointment = (e) => {
    e.preventDefault();
    setAppointments(prev => [
      {
        id: Date.now(),
        ...appointmentForm,
        status: 'pending',
        online: false
      },
      ...prev
    ]);
    setShowAppointmentModal(false);
    addNotification('Appointment request submitted!', 'success');
  };

  // Add state for call simulation
  const [callState, setCallState] = useState({
    inCall: false,
    incoming: false,
    appointmentId: null,
    videoEnabled: true,
    micEnabled: true,
    screenSharing: false,
    otherUserOnline: false,
    otherUserLeft: false,
  });

  // Simulate online status for both users
  const [userOnline, setUserOnline] = useState(true); // SCAD Office online

  // Simulate student online status (randomly for demo)
  const isStudentOnline = (studentName) => {
    // For demo, Ziad Khaled and Lina Farouk are online
    return ['Ziad Khaled', 'Lina Farouk'].includes(studentName);
  };

  // Add notification types and styles
  const [notifications, setNotifications] = useState([]);
  const [incomingStudentCall, setIncomingStudentCall] = useState(null);

  const addNotification = (message, type = 'info') => {
    const id = Date.now();
    setNotifications(prev => {
      // Remove any existing notification with the same message and type
      const filtered = prev.filter(n => !(n.message === message && n.type === type));
      setTimeout(() => {
        setNotifications(current => current.filter(n => n.id !== id));
      }, 5000);
      return [...filtered, { id, message, type }];
    });
  };

  // Simulate incoming call from student
  const simulateIncomingStudentCall = (appointment) => {
    if (userOnline && appointment.status === 'accepted') {
      setIncomingStudentCall({
        student: appointment.student,
        appointmentId: appointment.id,
        reason: appointment.reason
      });
      addNotification(`Incoming call from ${appointment.student}...`, 'call');
    }
  };

  // Handle incoming student call
  const handleIncomingStudentCall = (accept) => {
    if (accept) {
      setCallState({
        inCall: true,
        incoming: false,
        appointmentId: incomingStudentCall.appointmentId,
        videoEnabled: true,
        micEnabled: true,
        screenSharing: false,
        otherUserOnline: true,
        otherUserLeft: false
      });
      setUserOnline(true);
      setAppointments(prev => prev.map(a => a.id === incomingStudentCall.appointmentId ? { ...a, online: true } : a));
      addNotification('Call started!', 'success');
    } else {
      addNotification('Call rejected.', 'error');
    }
    setIncomingStudentCall(null);
  };

  // Update existing notification calls to use the new system
  const handleStartCall = (appointment) => {
    setCallState({
      inCall: true,
      incoming: false,
      appointmentId: appointment.id,
      videoEnabled: true,
      micEnabled: true,
      screenSharing: false,
      otherUserOnline: true,
      otherUserLeft: false
    });
    addNotification(`Call started with ${appointment.student}.`, 'success');
  };

  const handleAcceptCall = () => {
    setCallState(prev => ({ ...prev, inCall: true, incoming: false }));
    setUserOnline(true);
    setAppointments(prev => prev.map(a => a.id === callState.appointmentId ? { ...a, online: true } : a));
    addNotification('Call started!', 'success');
  };

  const handleRejectCall = () => {
    setCallState({ inCall: false, incoming: false, appointmentId: null, videoEnabled: true, micEnabled: true, screenSharing: false, otherUserOnline: false, otherUserLeft: false });
    addNotification('Call rejected.', 'error');
  };

  const handleLeaveCall = () => {
    setCallState({ inCall: false, incoming: false, appointmentId: null, videoEnabled: true, micEnabled: true, screenSharing: false, otherUserOnline: false, otherUserLeft: false });
    setUserOnline(false);
    setAppointments(prev => prev.map(a => a.id === callState.appointmentId ? { ...a, online: false } : a));
    addNotification('You left the call.', 'info');
  };

  const handleOtherUserLeave = () => {
    setCallState(prev => ({ ...prev, otherUserLeft: true }));
    addNotification('The other caller has left the call.', 'warning');
  };

  const handleToggleVideo = () => {
    setCallState(prev => {
      const newState = { ...prev, videoEnabled: !prev.videoEnabled };
      addNotification(`Video ${newState.videoEnabled ? 'enabled' : 'disabled'}`, 'info');
      return newState;
    });
  };

  const handleToggleMic = () => {
    setCallState(prev => {
      const newState = { ...prev, micEnabled: !prev.micEnabled };
      addNotification(`Microphone ${newState.micEnabled ? 'unmuted' : 'muted'}`, 'info');
      return newState;
    });
  };

  const handleToggleScreen = () => {
    setCallState(prev => {
      const newState = { ...prev, screenSharing: !prev.screenSharing };
      addNotification(`Screen sharing ${newState.screenSharing ? 'started' : 'stopped'}`, 'info');
      return newState;
    });
  };

  // Add this before the return statement
  const notificationStyles = {
    info: { background: '#e0f2fe', color: '#0369a1', icon: 'ℹ️' },
    success: { background: '#dcfce7', color: '#059669', icon: '✅' },
    error: { background: '#fee2e2', color: '#dc2626', icon: '❌' },
    warning: { background: '#fef3c7', color: '#d97706', icon: '⚠️' },
    call: { background: '#ede9fe', color: '#7c3aed', icon: '📞' }
  };

  // Add this inside the return statement, after the main content
  {notifications.length > 0 && (
    <div style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    }}>
      {notifications.map(notification => (
        <div
          key={notification.id}
          style={{
            padding: '12px 20px',
            borderRadius: '8px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            minWidth: '300px',
            maxWidth: '400px',
            animation: 'slideIn 0.3s ease-out',
            ...notificationStyles[notification.type]
          }}
        >
          <span style={{ fontSize: '1.2rem' }}>{notificationStyles[notification.type].icon}</span>
          <span style={{ fontWeight: 500 }}>{notification.message}</span>
        </div>
      ))}
    </div>
  )}

  // Add this to your existing style tag
  <style>{`
    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  `}</style>

  // Add workshops dummy data
  const [workshops] = useState([
    {
      id: 1,
      title: 'Resume Building Workshop',
      date: '2024-07-10',
      time: '15:00',
      description: 'Learn how to craft a professional resume that stands out to employers.',
      online: true
    },
    {
      id: 2,
      title: 'Interview Skills Bootcamp',
      date: '2024-07-12',
      time: '13:00',
      description: 'Master the art of interviewing with tips from industry experts.',
      online: true
    },
    {
      id: 3,
      title: 'Career Planning Q&A',
      date: '2024-07-15',
      time: '17:00',
      description: 'Ask your questions and get guidance on your career path.',
      online: false
    }
  ]);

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
        .scad-tabs { 
          display: flex; 
          gap: 10px; 
          margin-bottom: 24px; 
          flex-wrap: wrap;
          justify-content: center;
          width: 100%;
          padding: 0 10px;
        }
        .scad-tab-btn { 
          background: #f1f5f9; 
          color: #2563eb; 
          border: none; 
          border-radius: 999px; 
          padding: 12px 24px; 
          font-weight: 700; 
          font-size: 15px; 
          cursor: pointer; 
          transition: background 0.2s, color 0.2s;
          white-space: nowrap;
        }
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
          <section className="scad-card" aria-label="SCAD Office Dashboard Card" style={{ background: '#fff', borderRadius: 20, boxShadow: '0 8px 32px 0 rgba(30,58,138,0.13)', padding: '3.2rem 2.5rem', minWidth: 340, maxWidth: 1200, width: '95%', display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#1e293b', position: 'relative', zIndex: 2, marginTop: 0 }}>
            {/* Tabs */}
            <div className="scad-tabs">
              <button className={`scad-tab-btn${tab === 'companies' ? ' active' : ''}`} onClick={() => setTab('companies')}><FaBuilding style={{ marginRight: 6 }} /> Companies</button>
              <button className={`scad-tab-btn${tab === 'students' ? ' active' : ''}`} onClick={() => setTab('students')}><FaUserGraduate style={{ marginRight: 6 }} /> Students</button>
              <button className={`scad-tab-btn${tab === 'reports' ? ' active' : ''}`} onClick={() => setTab('reports')}><FaFileAlt style={{ marginRight: 6 }} /> Reports</button>
              <button className={`scad-tab-btn${tab === 'internships' ? ' active' : ''}`} onClick={() => setTab('internships')}><FaCalendarAlt style={{ marginRight: 6 }} /> Internships</button>
              <button className={`scad-tab-btn${tab === 'evaluations' ? ' active' : ''}`} onClick={() => setTab('evaluations')}><FaChartBar style={{ marginRight: 6 }} /> Evaluations</button>
              <button className={`scad-tab-btn${tab === 'cycle' ? ' active' : ''}`} onClick={() => setTab('cycle')}><FaCalendarAlt style={{ marginRight: 6 }} /> Cycle</button>
              <button className={`scad-tab-btn${tab === 'statistics' ? ' active' : ''}`} onClick={() => setTab('statistics')}><FaChartBar style={{ marginRight: 6 }} /> Statistics</button>
              <button className={`scad-tab-btn${tab === 'appointments' ? ' active' : ''}`} onClick={() => setTab('appointments')}>📅 Appointments</button>
              <button className={`scad-tab-btn${tab === 'workshops' ? ' active' : ''}`} onClick={() => setTab('workshops')}>🎓 Workshops</button>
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
                        {(r.status === 'Flagged' || r.status === 'Rejected') && (
                          <div style={{ marginTop: '10px', padding: '15px', background: '#f1f5f9', borderRadius: '8px' }}>
                            <div style={{ marginBottom: '10px' }}>
                              <textarea
                                value={r.clarification || ''}
                                onChange={(e) => {
                                  setReports(reports.map(report => 
                                    report.id === r.id 
                                      ? { ...report, clarification: e.target.value }
                                      : report
                                  ));
                                }}
                                placeholder="Please write your clarification here..."
                                style={{
                                  width: '100%',
                                  minHeight: '80px',
                                  padding: '10px',
                                  borderRadius: '6px',
                                  border: '1px solid #e2e8f0',
                                  fontSize: '14px',
                                  marginBottom: '10px'
                                }}
                              />
                              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                                <button 
                                  className="scad-tab-btn" 
                                  style={{ background: '#2563eb', color: '#fff' }}
                                  onClick={() => handleClarification(r.id)}
                                >
                                  Submit Clarification
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                        <div className="actions">
                          <button className="scad-tab-btn" onClick={() => setSelectedReport(r)}>View Details</button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  {selectedReport && (
                    <div className="scad-modal-bg" onClick={() => setSelectedReport(null)}>
                      <div className="scad-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: '800px', width: '90%' }}>
                        <h3>Report Details</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                          <div>
                            <p><strong>Student:</strong> {selectedReport.student}</p>
                            <p><strong>Major:</strong> {selectedReport.major}</p>
                            <p><strong>Title:</strong> {selectedReport.title}</p>
                            <p><strong>Status:</strong> {selectedReport.status}</p>
                            <p><strong>Details:</strong> {selectedReport.details}</p>
                            {selectedReport.companyName && (
                              <>
                                <p><strong>Company:</strong> {selectedReport.companyName}</p>
                                <p><strong>Supervisor:</strong> {selectedReport.supervisor}</p>
                                <p><strong>Start Date:</strong> {selectedReport.startDate}</p>
                                <p><strong>End Date:</strong> {selectedReport.endDate}</p>
                              </>
                            )}
                          </div>
                          {selectedReport.evaluationDetails && (
                            <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '8px' }}>
                              <h4 style={{ color: '#2563eb', marginBottom: '15px' }}>Evaluation Details</h4>
                              <p><strong>Technical Skills:</strong> {selectedReport.evaluationDetails.technicalSkills}</p>
                              <p><strong>Communication Skills:</strong> {selectedReport.evaluationDetails.communicationSkills}</p>
                              <p><strong>Problem Solving:</strong> {selectedReport.evaluationDetails.problemSolving}</p>
                              <p><strong>Teamwork:</strong> {selectedReport.evaluationDetails.teamwork}</p>
                              <p><strong>Attendance:</strong> {selectedReport.evaluationDetails.attendance}</p>
                              <p><strong>Overall Rating:</strong> {selectedReport.evaluationDetails.overallRating}</p>
                              <p><strong>Recommendations:</strong> {selectedReport.evaluationDetails.recommendations}</p>
                              <p><strong>Project Details:</strong> {selectedReport.evaluationDetails.projectDetails}</p>
                            </div>
                          )}
                        </div>
                        <button className="scad-tab-btn" style={{ marginTop: 10 }} onClick={() => setSelectedReport(null)}>Close</button>
                      </div>
                    </div>
                  )}
                </>
              )}
              {/* Internships Tab */}
              {tab === 'internships' && (
                <>
                  <div style={{ marginBottom: 24 }}>
                    <h2 style={{ fontSize: 24, fontWeight: 700, color: '#1e40af', marginBottom: 16 }}>Available Internships</h2>
                    <div className="search-controls">
                      <input
                        className="explore-pill"
                        placeholder="Search by job title, company name, or description..."
                        value={scadSearch}
                        onChange={e => setScadSearch(e.target.value)}
                        style={{ width: '100%', padding: '12px 16px', fontSize: 16 }}
                      />
                      <select
                        className="explore-pill"
                        value={industryFilter}
                        onChange={e => setIndustryFilter(e.target.value)}
                        style={{ padding: '12px 16px', fontSize: 16 }}
                      >
                        <option value="">All Industries</option>
                        {industries.map(industry => (
                          <option key={industry} value={industry}>{industry}</option>
                        ))}
                      </select>
                      <select
                        className="explore-pill"
                        value={durationFilter}
                        onChange={e => setDurationFilter(e.target.value)}
                        style={{ padding: '12px 16px', fontSize: 16 }}
                      >
                        <option value="">All Durations</option>
                        {durations.map(duration => (
                          <option key={duration} value={duration}>{duration}</option>
                        ))}
                      </select>
                      <select
                        className="explore-pill"
                        value={paidFilter}
                        onChange={e => setPaidFilter(e.target.value)}
                        style={{ padding: '12px 16px', fontSize: 16 }}
                      >
                        <option value="all">All Types</option>
                        <option value="paid">Paid Only</option>
                        <option value="unpaid">Unpaid Only</option>
                      </select>
                    </div>
                  </div>
                  <ul className="scad-card-list">
                    {filteredScadInternships.length === 0 && (
                      <li className="scad-card-item">No internships found matching your criteria.</li>
                    )}
                    {filteredScadInternships.map(internship => (
                      <li key={internship.id} className="scad-card-item">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div>
                            <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb' }}>{internship.title}</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                              <FaBuilding style={{ color: '#64748b' }} />
                              <span style={{ color: '#1e293b', fontWeight: 500 }}>{internship.companyName}</span>
                            </div>
                          </div>
                          <span className={`scad-status-badge ${internship.isPaid ? 'Approved' : 'Pending'}`}>
                            {internship.isPaid ? 'Paid' : 'Unpaid'}
                          </span>
                        </div>
                        <div style={{ margin: '10px 0' }}>
                          <div><FaCalendarAlt style={{ marginRight: 6, color: '#64748b' }} /> Duration: {internship.duration}</div>
                          {internship.isPaid && (
                            <div style={{ color: '#059669', fontWeight: 500, marginTop: 4 }}>
                              <FaMoneyBillWave style={{ marginRight: 6 }} /> {internship.salary}
                            </div>
                          )}
                          <div style={{ marginTop: 4 }}>
                            <span style={{ color: '#64748b' }}>Industry:</span> {internship.industry}
                          </div>
                          <div style={{ marginTop: 4 }}>
                            <span style={{ color: '#64748b' }}>Location:</span> {internship.location}
                          </div>
                        </div>
                        <div style={{ margin: '12px 0' }}>
                          <div style={{ color: '#64748b', marginBottom: 6 }}>Required Skills:</div>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                            {internship.requiredSkills.map((skill, index) => (
                              <span 
                                key={index}
                                style={{
                                  background: '#e0e7ff',
                                  color: '#2563eb',
                                  padding: '4px 12px',
                                  borderRadius: '999px',
                                  fontSize: '13px',
                                  fontWeight: 500
                                }}
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                        <p style={{ margin: '10px 0', color: '#475569' }}>{internship.description}</p>
                        <button className="scad-tab-btn" style={{ marginTop: 10 }}>View Details</button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {/* Evaluations Tab */}
              {tab === 'evaluations' && (
                <>
                  <div style={{ marginBottom: 24 }}>
                    <h2 style={{ fontSize: 24, fontWeight: 700, color: '#1e40af', marginBottom: 16 }}>Student Evaluations</h2>
                    <div className="search-controls">
                      <input
                        className="explore-pill"
                        placeholder="Search by student name or company..."
                        value={evaluationSearch}
                        onChange={e => setEvaluationSearch(e.target.value)}
                        style={{ width: '100%', padding: '12px 16px', fontSize: 16 }}
                      />
                      <select
                        className="explore-pill"
                        value={evaluationStatus}
                        onChange={e => setEvaluationStatus(e.target.value)}
                        style={{ padding: '12px 16px', fontSize: 16 }}
                      >
                        <option value="">All Statuses</option>
                        <option value="Completed">Completed</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                      </select>
                      <select
                        className="explore-pill"
                        value={evaluationCompany}
                        onChange={e => setEvaluationCompany(e.target.value)}
                        style={{ padding: '12px 16px', fontSize: 16 }}
                      >
                        <option value="">All Companies</option>
                        {evaluationCompanies.map(company => (
                          <option key={company} value={company}>{company}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <ul className="scad-card-list">
                    {filteredEvaluations.map(evaluation => (
                      <li key={evaluation.id} className="scad-card-item">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div>
                            <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb' }}>{evaluation.student}</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                              <FaBuilding style={{ color: '#64748b' }} />
                              <span style={{ color: '#1e293b', fontWeight: 500 }}>{evaluation.companyName}</span>
                            </div>
                          </div>
                          <span className={`scad-status-badge ${evaluation.status}`}>{evaluation.status}</span>
                        </div>
                        <div style={{ margin: '10px 0' }}>
                          <div><FaUserGraduate style={{ marginRight: 6, color: '#64748b' }} /> {evaluation.major}</div>
                          <div><FaCalendarAlt style={{ marginRight: 6, color: '#64748b' }} /> {evaluation.startDate} to {evaluation.endDate}</div>
                          <div style={{ marginTop: 4 }}>
                            <span style={{ color: '#64748b' }}>Supervisor:</span> {evaluation.supervisor}
                          </div>
                          {evaluation.evaluationDetails && (
                            <div style={{ marginTop: 8 }}>
                              <span style={{ color: '#64748b' }}>Overall Rating:</span> {evaluation.evaluationDetails.overallRating}
                            </div>
                          )}
                        </div>
                        {(evaluation.status === 'Flagged' || evaluation.status === 'Rejected') && (
                          <div style={{ marginTop: '10px', padding: '15px', background: '#f1f5f9', borderRadius: '8px' }}>
                            <div style={{ marginBottom: '10px' }}>
                              <textarea
                                value={evaluation.clarification || ''}
                                onChange={(e) => {
                                  setEvaluations(evaluations.map(ev => 
                                    ev.id === evaluation.id 
                                      ? { ...ev, clarification: e.target.value }
                                      : ev
                                  ));
                                }}
                                placeholder="Please write your clarification here..."
                                style={{
                                  width: '100%',
                                  minHeight: '80px',
                                  padding: '10px',
                                  borderRadius: '6px',
                                  border: '1px solid #e2e8f0',
                                  fontSize: '14px',
                                  marginBottom: '10px'
                                }}
                              />
                              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                                <button 
                                  className="scad-tab-btn" 
                                  style={{ background: '#2563eb', color: '#fff' }}
                                  onClick={() => handleSubmitClarification(evaluation.id)}
                                >
                                  Submit Clarification
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                        <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                          <button 
                            className="scad-tab-btn" 
                            onClick={() => setSelectedEvaluation(evaluation)}
                          >
                            View Details
                          </button>
                          {(evaluation.status === 'Flagged' || evaluation.status === 'Rejected') && (
                            <button 
                              className="scad-tab-btn" 
                              style={{ background: '#2563eb', color: '#fff' }}
                              onClick={() => {
                                setSelectedEvaluation(evaluation);
                                setClarificationText('');
                              }}
                            >
                              Submit Clarification
                            </button>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                  {selectedEvaluation && (
                    <div className="scad-modal-bg" onClick={() => setSelectedEvaluation(null)}>
                      <div className="scad-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: '800px', width: '90%' }}>
                        <h3>Evaluation Details</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                          <div>
                            <p><strong>Student:</strong> {selectedEvaluation.student}</p>
                            <p><strong>Major:</strong> {selectedEvaluation.major}</p>
                            <p><strong>Company:</strong> {selectedEvaluation.companyName}</p>
                            <p><strong>Supervisor:</strong> {selectedEvaluation.supervisor}</p>
                            <p><strong>Start Date:</strong> {selectedEvaluation.startDate}</p>
                            <p><strong>End Date:</strong> {selectedEvaluation.endDate}</p>
                            <p><strong>Status:</strong> {selectedEvaluation.status}</p>
                            {selectedEvaluation.clarification && (
                              <div style={{ marginTop: '15px', padding: '15px', background: '#f8fafc', borderRadius: '8px' }}>
                                <p style={{ color: '#64748b', marginBottom: '5px' }}><strong>Previous Clarification:</strong></p>
                                <p>{selectedEvaluation.clarification}</p>
                              </div>
                            )}
                          </div>
                          {selectedEvaluation.evaluationDetails && (
                            <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '8px' }}>
                              <h4 style={{ color: '#2563eb', marginBottom: '15px' }}>Evaluation Metrics</h4>
                              <p><strong>Technical Skills:</strong> {selectedEvaluation.evaluationDetails.technicalSkills}</p>
                              <p><strong>Communication Skills:</strong> {selectedEvaluation.evaluationDetails.communicationSkills}</p>
                              <p><strong>Problem Solving:</strong> {selectedEvaluation.evaluationDetails.problemSolving}</p>
                              <p><strong>Teamwork:</strong> {selectedEvaluation.evaluationDetails.teamwork}</p>
                              <p><strong>Attendance:</strong> {selectedEvaluation.evaluationDetails.attendance}</p>
                              <p><strong>Overall Rating:</strong> {selectedEvaluation.evaluationDetails.overallRating}</p>
                              <p><strong>Recommendations:</strong> {selectedEvaluation.evaluationDetails.recommendations}</p>
                              <p><strong>Project Details:</strong> {selectedEvaluation.evaluationDetails.projectDetails}</p>
                            </div>
                          )}
                        </div>
                        {(selectedEvaluation.status === 'Flagged' || selectedEvaluation.status === 'Rejected') && (
                          <div style={{ marginTop: '20px', padding: '20px', background: '#f1f5f9', borderRadius: '8px' }}>
                            <h4 style={{ color: '#2563eb', marginBottom: '15px' }}>Submit Clarification</h4>
                            <textarea
                              value={clarificationText}
                              onChange={(e) => setClarificationText(e.target.value)}
                              placeholder="Please write your clarification here..."
                              style={{
                                width: '100%',
                                minHeight: '100px',
                                padding: '12px',
                                borderRadius: '8px',
                                border: '1px solid #e2e8f0',
                                marginBottom: '15px',
                                fontSize: '14px'
                              }}
                            />
                            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                              <button 
                                className="scad-tab-btn" 
                                onClick={() => handleSubmitClarification(selectedEvaluation.id)}
                                style={{ background: '#2563eb', color: '#fff' }}
                              >
                                Submit Clarification
                              </button>
                              <button 
                                className="scad-tab-btn" 
                                onClick={() => setClarificationText('')}
                                style={{ background: '#64748b', color: '#fff' }}
                              >
                                Clear
                              </button>
                            </div>
                          </div>
                        )}
                        <button className="scad-tab-btn" style={{ marginTop: 10 }} onClick={() => setSelectedEvaluation(null)}>Close</button>
                      </div>
                    </div>
                  )}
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
                    <button className="scad-tab-btn" style={{ marginLeft: 14 }} onClick={() => { setCycleSet(true); addNotification(`📢 Internship cycle set! Start: ${cycleStart} End: ${cycleEnd}`); }}>Set Cycle</button>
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

                  {/* Report Generation Section */}
                  <div style={{ marginTop: 30, padding: 20, background: '#f8fafc', borderRadius: 12 }}>
                    <h3 style={{ color: '#2563eb', marginBottom: 15 }}>Generate Reports</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 15 }}>
                      {/* Overall Statistics Report */}
                      <div style={{ background: '#fff', padding: 15, borderRadius: 8, boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                        <h4 style={{ color: '#1e293b', marginBottom: 10 }}>Overall Statistics Report</h4>
                        <p style={{ color: '#64748b', fontSize: 14, marginBottom: 15 }}>Comprehensive overview of all statistics including companies, students, and reports.</p>
                        <button 
                          className="scad-tab-btn" 
                          style={{ background: '#059669', color: '#fff', marginRight: 8 }}
                          onClick={() => {
                            setGeneratedReport({ type: 'overall', data: statistics });
                            setEditableReport({ ...statistics });
                          }}
                        >
                          Generate Report
                        </button>
                        {generatedReport.type === 'overall' && editableReport && (
                          <div style={{ marginTop: 18 }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', background: '#f8fafc' }}>
                              <tbody>
                                <tr><td><b>Total Companies</b></td><td><input type="number" value={editableReport.totalCompanies} onChange={e => setEditableReport({ ...editableReport, totalCompanies: Number(e.target.value) })} /></td></tr>
                                <tr><td><b>Total Students</b></td><td><input type="number" value={editableReport.totalStudents} onChange={e => setEditableReport({ ...editableReport, totalStudents: Number(e.target.value) })} /></td></tr>
                                <tr><td><b>Total Reports</b></td><td><input type="number" value={editableReport.totalReports} onChange={e => setEditableReport({ ...editableReport, totalReports: Number(e.target.value) })} /></td></tr>
                                <tr><td><b>Accepted Reports</b></td><td><input type="number" value={editableReport.accepted} onChange={e => setEditableReport({ ...editableReport, accepted: Number(e.target.value) })} /></td></tr>
                                <tr><td><b>Flagged Reports</b></td><td><input type="number" value={editableReport.flagged} onChange={e => setEditableReport({ ...editableReport, flagged: Number(e.target.value) })} /></td></tr>
                                <tr><td><b>Rejected Reports</b></td><td><input type="number" value={editableReport.rejected} onChange={e => setEditableReport({ ...editableReport, rejected: Number(e.target.value) })} /></td></tr>
                                <tr><td><b>Top Majors</b></td><td><input type="text" value={editableReport.topMajors.join(', ')} onChange={e => setEditableReport({ ...editableReport, topMajors: e.target.value.split(',').map(m => m.trim()) })} /></td></tr>
                              </tbody>
                            </table>
                            <button 
                              className="scad-tab-btn" 
                              style={{ background: '#2563eb', color: '#fff', marginTop: 16 }}
                              onClick={() => {
                                const report = {
                                  title: 'Overall Statistics Report',
                                  date: new Date().toLocaleDateString(),
                                  statistics: { ...editableReport }
                                };
                                handleDownloadStats(report);
                              }}
                            >
                              <FaDownload style={{ marginRight: 6 }} /> Download as PDF
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Student Distribution Report */}
                      <div style={{ background: '#fff', padding: 15, borderRadius: 8, boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                        <h4 style={{ color: '#1e293b', marginBottom: 10 }}>Student Distribution Report</h4>
                        <p style={{ color: '#64748b', fontSize: 14, marginBottom: 15 }}>Breakdown of students by major, semester, and status.</p>
                        <button 
                          className="scad-tab-btn" 
                          style={{ background: '#059669', color: '#fff', marginRight: 8 }}
                          onClick={() => {
                            setGeneratedReport({ type: 'students', data: students });
                            setEditableReport(students.map(s => ({ ...s })));
                          }}
                        >
                          Generate Report
                        </button>
                        {generatedReport.type === 'students' && editableReport && (
                          <div style={{ marginTop: 18, maxHeight: 200, overflowY: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', background: '#f8fafc' }}>
                              <thead>
                                <tr>
                                  <th>Name</th>
                                  <th>Major</th>
                                  <th>Semester</th>
                                  <th>Status</th>
                                </tr>
                              </thead>
                              <tbody>
                                {editableReport.map((s, idx) => (
                                  <tr key={idx}>
                                    <td><input type="text" value={s.name} onChange={e => setEditableReport(editableReport.map((row, i) => i === idx ? { ...row, name: e.target.value } : row))} /></td>
                                    <td><input type="text" value={s.major} onChange={e => setEditableReport(editableReport.map((row, i) => i === idx ? { ...row, major: e.target.value } : row))} /></td>
                                    <td><input type="number" value={s.semester} onChange={e => setEditableReport(editableReport.map((row, i) => i === idx ? { ...row, semester: Number(e.target.value) } : row))} /></td>
                                    <td><input type="text" value={s.status} onChange={e => setEditableReport(editableReport.map((row, i) => i === idx ? { ...row, status: e.target.value } : row))} /></td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                            <button 
                              className="scad-tab-btn" 
                              style={{ background: '#2563eb', color: '#fff', marginTop: 16 }}
                              onClick={() => {
                                const report = {
                                  title: 'Student Distribution Report',
                                  date: new Date().toLocaleDateString(),
                                  students: editableReport
                                };
                                handleDownloadStats(report);
                              }}
                            >
                              <FaDownload style={{ marginRight: 6 }} /> Download as PDF
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Report Status Analysis */}
                      <div style={{ background: '#fff', padding: 15, borderRadius: 8, boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                        <h4 style={{ color: '#1e293b', marginBottom: 10 }}>Report Status Analysis</h4>
                        <p style={{ color: '#64748b', fontSize: 14, marginBottom: 15 }}>Detailed analysis of report statuses and clarifications.</p>
                        <button 
                          className="scad-tab-btn" 
                          style={{ background: '#059669', color: '#fff', marginRight: 8 }}
                          onClick={() => {
                            setGeneratedReport({ type: 'reports', data: reports });
                            setEditableReport(reports.map(r => ({ ...r })));
                          }}
                        >
                          Generate Report
                        </button>
                        {generatedReport.type === 'reports' && editableReport && (
                          <div style={{ marginTop: 18, maxHeight: 200, overflowY: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', background: '#f8fafc' }}>
                              <thead>
                                <tr>
                                  <th>Student</th>
                                  <th>Title</th>
                                  <th>Status</th>
                                  <th>Clarification</th>
                                </tr>
                              </thead>
                              <tbody>
                                {editableReport.map((r, idx) => (
                                  <tr key={idx}>
                                    <td><input type="text" value={r.student} onChange={e => setEditableReport(editableReport.map((row, i) => i === idx ? { ...row, student: e.target.value } : row))} /></td>
                                    <td><input type="text" value={r.title} onChange={e => setEditableReport(editableReport.map((row, i) => i === idx ? { ...row, title: e.target.value } : row))} /></td>
                                    <td><input type="text" value={r.status} onChange={e => setEditableReport(editableReport.map((row, i) => i === idx ? { ...row, status: e.target.value } : row))} /></td>
                                    <td><input type="text" value={r.clarification} onChange={e => setEditableReport(editableReport.map((row, i) => i === idx ? { ...row, clarification: e.target.value } : row))} /></td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                            <button 
                              className="scad-tab-btn" 
                              style={{ background: '#2563eb', color: '#fff', marginTop: 16 }}
                              onClick={() => {
                                const report = {
                                  title: 'Report Status Analysis',
                                  date: new Date().toLocaleDateString(),
                                  reports: editableReport
                                };
                                handleDownloadStats(report);
                              }}
                            >
                              <FaDownload style={{ marginRight: 6 }} /> Download as PDF
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </>
              )}
              {/* Appointments Tab */}
              {tab === 'appointments' && (
                <>
                  <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', marginBottom: 18 }}>Appointments with PRO Students</div>
                  <button className="scad-tab-btn" style={{ background: '#2563eb', color: '#fff', marginBottom: 18 }} onClick={() => setShowAppointmentModal(true)}>Request Appointment</button>
                  <ul className="scad-card-list">
                    {appointments.length === 0 && <li className="scad-card-item">No appointments yet.</li>}
                    {appointments.map(a => (
                      <li key={a.id} className="scad-card-item">
                        <div><b>Student:</b> {a.student} {isStudentOnline(a.student) ? <span style={{ color: '#059669', fontWeight: 600 }}>(Online)</span> : <span style={{ color: '#64748b' }}>(Offline)</span>}</div>
                        <div><b>Date:</b> {a.date} <b>Time:</b> {a.time}</div>
                        <div><b>Reason:</b> {a.reason}</div>
                        <div><b>Status:</b> <span style={{ color: a.status === 'accepted' ? '#059669' : a.status === 'rejected' ? '#dc2626' : '#fbbf24', fontWeight: 600 }}>{a.status}</span></div>
                        <div><b>SCAD Office:</b> {userOnline ? <span style={{ color: '#059669', fontWeight: 600 }}>(Online)</span> : <span style={{ color: '#64748b' }}>(Offline)</span>}</div>
                        <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                          {a.status === 'pending' && <button className="scad-tab-btn" style={{ background: '#059669', color: '#fff' }} onClick={() => handleAcceptAppointment(a.id)}>Accept</button>}
                          {a.status === 'pending' && <button className="scad-tab-btn" style={{ background: '#dc2626', color: '#fff' }} onClick={() => handleRejectAppointment(a.id)}>Reject</button>}
                          {a.status === 'accepted' && <button className="scad-tab-btn" style={{ background: a.online ? '#059669' : '#64748b', color: '#fff' }} onClick={() => handleStartCall(a)}>Start Call</button>}
                          {a.status === 'accepted' && <button className="scad-tab-btn" style={{ background: a.online ? '#059669' : '#64748b', color: '#fff' }} onClick={() => handleToggleOnline(a.id)}>{a.online ? 'You are Online' : 'Go Online for Call'}</button>}
                        </div>
                      </li>
                    ))}
                  </ul>
                  {showAppointmentModal && (
                    <div className="scad-modal-bg" onClick={() => setShowAppointmentModal(false)}>
                      <div className="scad-modal" onClick={e => e.stopPropagation()}>
                        <h3>Request Appointment</h3>
                        <form onSubmit={handleRequestAppointment}>
                          <label style={{ fontWeight: 600 }}>Student:</label>
                          <select name="student" value={appointmentForm.student} onChange={e => setAppointmentForm(f => ({ ...f, student: e.target.value }))} required style={{ width: '100%', marginBottom: 10 }}>
                            <option value="">Select student</option>
                            {studentsList.map(s => <option key={s} value={s}>{s}</option>)}
                          </select>
                          <label style={{ fontWeight: 600 }}>Date:</label>
                          <input name="date" type="date" value={appointmentForm.date} onChange={e => setAppointmentForm(f => ({ ...f, date: e.target.value }))} required style={{ width: '100%', marginBottom: 10 }} />
                          <label style={{ fontWeight: 600 }}>Time:</label>
                          <input name="time" type="time" value={appointmentForm.time} onChange={e => setAppointmentForm(f => ({ ...f, time: e.target.value }))} required style={{ width: '100%', marginBottom: 10 }} />
                          <label style={{ fontWeight: 600 }}>Reason:</label>
                          <select name="reason" value={appointmentForm.reason} onChange={e => setAppointmentForm(f => ({ ...f, reason: e.target.value }))} required style={{ width: '100%', marginBottom: 10 }}>
                            <option value="Career guidance">Career guidance</option>
                            <option value="Report clarification">Report clarification</option>
                          </select>
                          <button className="scad-tab-btn" style={{ background: '#2563eb', color: '#fff', marginTop: 10 }} type="submit">Submit</button>
                          <button className="scad-tab-btn" style={{ marginTop: 10, marginLeft: 10 }} type="button" onClick={() => setShowAppointmentModal(false)}>Cancel</button>
                        </form>
                      </div>
                    </div>
                  )}
                  {/* Incoming Call Modal */}
                  {callState.incoming && (
                    <div className="scad-modal-bg" onClick={handleRejectCall}>
                      <div className="scad-modal" onClick={e => e.stopPropagation()}>
                        <h3>Incoming Call</h3>
                        <p>Call from appointment #{callState.appointmentId}</p>
                        <button className="scad-tab-btn" style={{ background: '#059669', color: '#fff', marginRight: 10 }} onClick={handleAcceptCall}>Accept</button>
                        <button className="scad-tab-btn" style={{ background: '#dc2626', color: '#fff' }} onClick={handleRejectCall}>Reject</button>
                      </div>
                    </div>
                  )}
                  {/* Video Call Modal */}
                  {callState.inCall && (
                    <div className="scad-modal-bg" onClick={handleLeaveCall}>
                      <div className="scad-modal" onClick={e => e.stopPropagation()} style={{ minWidth: 500, minHeight: 400, padding: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                          <h3 style={{ margin: 0 }}>Video Call in Progress</h3>
                          <span style={{ 
                            color: callState.otherUserOnline ? '#059669' : '#dc2626',
                            fontWeight: 600,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                          }}>
                            {callState.otherUserOnline ? 'Connected' : 'Disconnected'}
                          </span>
                        </div>

                        {/* Video Display Area */}
                        <div style={{ 
                          display: 'grid', 
                          gridTemplateColumns: '1fr 1fr', 
                          gap: '1rem', 
                          marginBottom: '1.5rem',
                          background: '#f8fafc',
                          padding: '1rem',
                          borderRadius: '0.5rem'
                        }}>
                          {/* Your Video */}
                          <div style={{ 
                            aspectRatio: '16/9',
                            background: callState.videoEnabled ? '#2563eb' : '#64748b',
                            borderRadius: '0.5rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#fff',
                            fontWeight: 700,
                            fontSize: '1.25rem',
                            position: 'relative'
                          }}>
                            {callState.videoEnabled ? 'Your Video' : 'Video Off'}
                            {!callState.videoEnabled && (
                              <div style={{ 
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                fontSize: '3rem'
                              }}>
                                🎥
                              </div>
                            )}
                          </div>

                          {/* Other User's Video */}
                          <div style={{ 
                            aspectRatio: '16/9',
                            background: callState.otherUserOnline ? '#059669' : '#64748b',
                            borderRadius: '0.5rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#fff',
                            fontWeight: 700,
                            fontSize: '1.25rem',
                            position: 'relative'
                          }}>
                            {callState.otherUserOnline ? 'Student Video' : 'Offline'}
                            {!callState.otherUserOnline && (
                              <div style={{ 
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                fontSize: '3rem'
                              }}>
                                👤
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Call Controls */}
                        <div style={{ 
                          display: 'flex', 
                          gap: '1rem', 
                          justifyContent: 'center',
                          flexWrap: 'wrap',
                          marginBottom: '1.5rem'
                        }}>
                          {/* Video Toggle */}
                          <button 
                            className="scad-tab-btn" 
                            style={{ 
                              background: callState.videoEnabled ? '#059669' : '#64748b',
                              color: '#fff',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.5rem',
                              minWidth: '140px'
                            }} 
                            onClick={handleToggleVideo}
                          >
                            {callState.videoEnabled ? '🎥 Disable Video' : '🎥 Enable Video'}
                          </button>

                          {/* Mic Toggle */}
                          <button 
                            className="scad-tab-btn" 
                            style={{ 
                              background: callState.micEnabled ? '#059669' : '#64748b',
                              color: '#fff',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.5rem',
                              minWidth: '140px'
                            }} 
                            onClick={handleToggleMic}
                          >
                            {callState.micEnabled ? '🎤 Mute Mic' : '🎤 Unmute Mic'}
                          </button>

                          {/* Screen Share Toggle */}
                          <button 
                            className="scad-tab-btn" 
                            style={{ 
                              background: callState.screenSharing ? '#059669' : '#64748b',
                              color: '#fff',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.5rem',
                              minWidth: '140px'
                            }} 
                            onClick={handleToggleScreen}
                          >
                            {callState.screenSharing ? '🖥️ Stop Sharing' : '🖥️ Share Screen'}
                          </button>

                          {/* Leave Call */}
                          <button 
                            className="scad-tab-btn" 
                            style={{ 
                              background: '#dc2626',
                              color: '#fff',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.5rem',
                              minWidth: '140px'
                            }} 
                            onClick={handleLeaveCall}
                          >
                            ❌ Leave Call
                          </button>
                        </div>

                        {/* Status Messages */}
                        {callState.otherUserLeft && (
                          <div style={{ 
                            background: '#fee2e2',
                            color: '#dc2626',
                            padding: '1rem',
                            borderRadius: '0.5rem',
                            marginBottom: '1rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                          }}>
                            ⚠️ The other caller has left the call
                          </div>
                        )}

                        {/* Simulate Other User Actions (for testing) */}
                        <div style={{ 
                          display: 'flex',
                          gap: '1rem',
                          justifyContent: 'center',
                          marginTop: '1rem',
                          paddingTop: '1rem',
                          borderTop: '1px solid #e2e8f0'
                        }}>
                          <button 
                            className="scad-tab-btn" 
                            style={{ background: '#64748b', color: '#fff' }}
                            onClick={handleOtherUserLeave}
                          >
                            Simulate Other User Leaving
                          </button>
                          <button 
                            className="scad-tab-btn" 
                            style={{ background: '#64748b', color: '#fff' }}
                            onClick={() => setCallState(prev => ({ ...prev, otherUserOnline: !prev.otherUserOnline }))}
                          >
                            Toggle Other User Online Status
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                  {/* Add this inside the appointments tab, after the appointments list */}
                  {incomingStudentCall && (
                    <div className="scad-modal-bg" onClick={() => handleIncomingStudentCall(false)}>
                      <div className="scad-modal" onClick={e => e.stopPropagation()}>
                        <h3>Incoming Call from Student</h3>
                        <p><strong>Student:</strong> {incomingStudentCall.student}</p>
                        <p><strong>Appointment:</strong> #{incomingStudentCall.appointmentId}</p>
                        <p><strong>Reason:</strong> {incomingStudentCall.reason}</p>
                        <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                          <button 
                            className="scad-tab-btn" 
                            style={{ background: '#059669', color: '#fff' }} 
                            onClick={() => handleIncomingStudentCall(true)}
                          >
                            Accept Call
                          </button>
                          <button 
                            className="scad-tab-btn" 
                            style={{ background: '#dc2626', color: '#fff' }} 
                            onClick={() => handleIncomingStudentCall(false)}
                          >
                            Reject Call
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                  {/* Add a button to simulate incoming student call for testing */}
                  {appointments.some(a => a.status === 'accepted') && (
                    <button 
                      className="scad-tab-btn" 
                      style={{ background: '#2563eb', color: '#fff', marginTop: 20 }}
                      onClick={() => {
                        const acceptedAppointment = appointments.find(a => a.status === 'accepted');
                        if (acceptedAppointment) {
                          simulateIncomingStudentCall(acceptedAppointment);
                        }
                      }}
                    >
                      Simulate Incoming Student Call
                    </button>
                  )}
                </>
              )}
              {/* Workshops Tab */}
              {tab === 'workshops' && (
                <>
                  <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', marginBottom: 18 }}>Online Career Workshops</div>
                  <ul className="scad-card-list">
                    {workshops.filter(w => w.online).length === 0 && <li className="scad-card-item">No online workshops available at the moment.</li>}
                    {workshops.filter(w => w.online).map(w => (
                      <li key={w.id} className="scad-card-item">
                        <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb' }}>{w.title}</div>
                        <div><b>Date:</b> {w.date} <b>Time:</b> {w.time}</div>
                        <div style={{ margin: '10px 0' }}>{w.description}</div>
                        <button className="scad-tab-btn" style={{ background: '#059669', color: '#fff' }}>Join</button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </section>
        </div>
    </div>
      {/* Modals for details, clarifications, etc. (use .scad-modal-bg and .scad-modal) */}
      {notifications.length > 0 && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}>
          {notifications.map(notification => (
            <div
              key={notification.id}
              style={{
                padding: '12px 20px',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                minWidth: '300px',
                maxWidth: '400px',
                animation: 'slideIn 0.3s ease-out',
                ...notificationStyles[notification.type]
              }}
            >
              <span style={{ fontSize: '1.2rem' }}>{notificationStyles[notification.type].icon}</span>
              <span style={{ fontWeight: 500 }}>{notification.message}</span>
            </div>
          ))}
        </div>
      )}
      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
}

export default SCADDashboard;
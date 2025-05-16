import React, { useState, useEffect, useRef } from 'react';
import { FaBuilding, FaUserGraduate, FaFileAlt, FaCalendarAlt, FaChartBar, FaCheckCircle, FaTimesCircle, FaIndustry, FaUsers, FaEnvelope, FaDownload, FaInfoCircle, FaMoneyBillWave, FaSearch, FaClock, FaPhone, FaPhoneSlash, FaUser, FaChevronLeft, FaChevronRight, FaMapMarkerAlt, FaChalkboardTeacher, FaPlus } from 'react-icons/fa';
import scadLogo from '../assets/scad logo.png';
import jsPDF from 'jspdf';
import { useNavigate } from 'react-router-dom';

function SCADDashboard() {
  // Tabs
  const [tab, setTab] = useState('companies');

  // Dummy data
  const [companies, setCompanies] = useState([
    { 
      id: 1, 
      name: 'TechCorp', 
      industry: 'Software', 
      status: 'Pending', 
      logo: 'Techcorp.jpg', 
      size: 'Medium',
      email: 'contact@techcorp.com'
    },
    { 
      id: 2, 
      name: 'Orange Egypt', 
      industry: 'Telecom', 
      status: 'Pending', 
      logo: 'Orange.png', 
      size: 'Large',
      email: 'careers@orange.eg'
    },
    { 
      id: 3, 
      name: 'Siemens', 
      industry: 'Engineering', 
      status: 'Pending', 
      logo: 'Siemens.jpg', 
      size: 'Large',
      email: 'recruitment@siemens.com'
    },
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
      title: 'AI Internship Experience at TechCorp', 
      status: 'Pending', 
      summary: 'AI Research Internship focusing on machine learning algorithms and data analysis.',
      details: `Introduction:
This report documents my internship experience at TechCorp, where I worked as an AI Research Intern from February 1st to May 1st, 2024. The internship focused on implementing and optimizing machine learning algorithms for data analysis and pattern recognition in large-scale datasets.

Project Overview:
During my internship, I was primarily involved in developing and implementing machine learning models for data analysis. The project aimed to improve the efficiency of data processing and pattern recognition in large datasets, with a specific focus on real-time analysis capabilities.

Key Responsibilities:
1. Implemented and optimized machine learning algorithms for data analysis
2. Developed data preprocessing pipelines for large-scale datasets
3. Created visualization tools for model performance analysis
4. Collaborated with the research team on algorithm improvements
5. Documented code and research findings

Technical Achievements:
- Successfully reduced data processing time by 40% through algorithm optimization
- Implemented a new feature extraction method that improved model accuracy by 15%
- Developed a real-time data analysis pipeline that could process 1 million records per minute
- Created comprehensive documentation for all implemented algorithms

Learning Outcomes:
The internship provided valuable experience in:
- Advanced machine learning techniques
- Big data processing and optimization
- Team collaboration in a research environment
- Technical documentation and presentation skills

Conclusion:
This internship significantly enhanced my understanding of AI and machine learning applications in real-world scenarios. The experience gained in algorithm optimization and data processing will be invaluable for my future career in the field of artificial intelligence.`,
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
      title: 'Web Development Internship at Orange Egypt', 
      status: 'Flagged', 
      summary: 'Frontend development internship focusing on responsive design and REST API implementation.',
      details: `Introduction:
This report outlines my experience as a Web Development Intern at Orange Egypt from January 15th to April 15th, 2024. The internship focused on frontend development and REST API implementation for the company's customer portal.

Project Overview:
The main project involved developing and enhancing the customer portal interface, implementing responsive designs, and creating RESTful APIs to improve user experience and system performance.

Key Responsibilities:
1. Developed responsive user interfaces using React and TypeScript
2. Implemented RESTful APIs using Node.js and Express
3. Created and maintained database schemas
4. Conducted code reviews and implemented best practices
5. Collaborated with UX designers on interface improvements

Technical Achievements:
- Reduced page load time by 35% through code optimization
- Implemented a new caching system that improved API response time by 50%
- Developed 15 new responsive components for the customer portal
- Successfully integrated third-party payment gateway

Learning Outcomes:
The internship enhanced my skills in:
- Modern frontend frameworks and libraries
- Backend development and API design
- Database optimization and management
- Agile development methodologies
- Team collaboration and code review processes

Conclusion:
This internship provided valuable hands-on experience in full-stack web development. The skills gained in both frontend and backend development have significantly contributed to my professional growth in the field of web development.`,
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
      title: 'Computer Vision Research Internship at GUC Labs', 
      status: 'Accepted', 
      summary: 'Research internship focusing on computer vision algorithms and real-time object detection.',
      details: `Introduction:
This report details my research internship at GUC Labs from March 1st to June 1st, 2024, focusing on computer vision applications and algorithm development.

Project Overview:
The research project aimed to develop and implement new computer vision algorithms for object detection and recognition, with a focus on real-time processing capabilities.

Key Responsibilities:
1. Developed and tested computer vision algorithms
2. Implemented real-time object detection systems
3. Conducted performance analysis and optimization
4. Documented research findings and methodologies
5. Presented findings to the research team

Technical Achievements:
- Developed a new object detection algorithm with 92% accuracy
- Reduced processing time by 45% through algorithm optimization
- Implemented a real-time tracking system for multiple objects
- Published research findings in the lab's technical journal

Learning Outcomes:
The internship provided experience in:
- Advanced computer vision techniques
- Research methodology and documentation
- Algorithm optimization and testing
- Technical presentation and communication
- Academic research practices

Conclusion:
This research internship significantly enhanced my understanding of computer vision and its applications. The experience in algorithm development and research methodology will be valuable for my future career in computer vision and AI research.`,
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
      title: 'Backend Development Internship at IBM Egypt',
      status: 'Rejected',
      summary: 'Backend development internship focusing on microservices architecture and cloud platform development.',
      details: `Introduction:
This report documents my internship experience at IBM Egypt from February 15th to May 15th, 2024, focusing on backend development and microservices architecture.

Project Overview:
The project involved developing and implementing microservices for the company's cloud platform, focusing on scalability and performance optimization.

Key Responsibilities:
1. Developed microservices using Spring Boot and Java
2. Implemented RESTful APIs and database integrations
3. Created automated testing suites
4. Participated in code reviews and documentation
5. Collaborated with DevOps team on deployment

Technical Achievements:
- Developed 8 microservices for the cloud platform
- Implemented automated testing with 85% code coverage
- Reduced API response time by 30%
- Created comprehensive API documentation

Learning Outcomes:
The internship enhanced my skills in:
- Microservices architecture
- Cloud computing and deployment
- Database design and optimization
- Automated testing and CI/CD
- Team collaboration and documentation

Conclusion:
Despite the project's technical challenges, this internship provided valuable experience in modern backend development practices. The skills gained in microservices architecture and cloud computing will be beneficial for my future career in software engineering.`,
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
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [showInternshipDetails, setShowInternshipDetails] = useState(false);
  const [clarificationDraft, setClarificationDraft] = useState('');
  const [statistics, setStatistics] = useState({
    reportsPerCycle: [
      { cycle: 1, accepted: 15, rejected: 5, flagged: 3 },
      { cycle: 2, accepted: 18, rejected: 4, flagged: 2 },
      { cycle: 3, accepted: 12, rejected: 6, flagged: 4 }
    ],
    averageReviewTime: 4.5, // in days
    topCourses: [
      { name: 'Software Engineering', count: 45 },
      { name: 'Database Systems', count: 38 },
      { name: 'Web Development', count: 35 },
      { name: 'Machine Learning', count: 30 },
      { name: 'Computer Networks', count: 28 }
    ],
    topRatedCompanies: [
      { name: 'TechCorp', rating: 4.8, count: 25 },
      { name: 'IBM Egypt', rating: 4.7, count: 20 },
      { name: 'Orange Egypt', rating: 4.6, count: 18 },
      { name: 'Valeo', rating: 4.5, count: 15 },
      { name: 'Siemens', rating: 4.4, count: 12 }
    ],
    topCompaniesByCount: [
      { name: 'TechCorp', count: 25 },
      { name: 'IBM Egypt', count: 20 },
      { name: 'Orange Egypt', count: 18 },
      { name: 'Valeo', count: 15 },
      { name: 'Siemens', count: 12 }
    ]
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
  // const industries = ['Technology', 'Telecommunications', 'Engineering', 'Finance', 'Healthcare', 'Education'];
  // const durations = ['1 month', '2 months', '3 months', '6 months', '1 year'];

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
    doc.text(report.title, 20, 20);
    doc.text(`Generated on: ${report.date}`, 20, 30);
    doc.save(`${report.title.toLowerCase().replace(/\s+/g, '-')}.pdf`);
    addNotification('Report downloaded successfully!', 'success');
  };

  const handleDownloadReportPDF = (report) => {
    const doc = new jsPDF();
    
    // Title
    doc.setFontSize(20);
    doc.text(report.title, 20, 20);
    
    // Status
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text(`Status: ${report.status}`, 20, 30);
    
    // Student Info
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text('Student Information', 20, 45);
    doc.setFontSize(12);
    doc.text(`Name: ${report.student}`, 30, 55);
    doc.text(`Major: ${report.major}`, 30, 65);
    
    // Company Info
    doc.setFontSize(14);
    doc.text('Company Information', 20, 85);
    doc.setFontSize(12);
    doc.text(`Company: ${report.companyName}`, 30, 95);
    doc.text(`Supervisor: ${report.supervisor}`, 30, 105);
    doc.text(`Duration: ${report.startDate} to ${report.endDate}`, 30, 115);
    
    // Report Details
    doc.setFontSize(14);
    doc.text('Report Details', 20, 135);
    doc.setFontSize(12);
    const splitDetails = doc.splitTextToSize(report.details, 170);
    doc.text(splitDetails, 30, 145);
    
    // Save the PDF
    doc.save(`${report.title.toLowerCase().replace(/\s+/g, '-')}.pdf`);
    addNotification('Report downloaded successfully!', 'success');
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
      
      // Set up fade out timer for this specific notification
      setTimeout(() => {
        setNotifications(current => {
          const updated = current.filter(n => n.id !== id);
          // If this was the last notification, we're done
          if (updated.length === 0) return updated;
          
          // Otherwise, ensure the next notification is visible
          return updated.map(n => ({
            ...n,
            animation: 'fadeInOut 8s ease-in-out forwards'
          }));
        });
      }, 8000);
      
      return [...filtered, { 
        id, 
        message, 
        type, 
        animation: 'fadeInOut 8s ease-in-out forwards'
      }];
    });
  };

  // Simulate incoming call from student
  const simulateIncomingStudentCall = (appointment) => {
    if (userOnline && appointment.status === 'accepted') {
      setIncomingCall({
        isRinging: true,
        caller: appointment.student,
        reason: appointment.reason
      });
      addNotification(`Incoming call from ${appointment.student}...`, 'call');
    }
  };

  // Handle incoming student call
  const handleIncomingStudentCall = (accept) => {
    if (accept) {
      setIncomingCall(prev => ({ ...prev, isRinging: false }));
      navigate('/scadcall');
    } else {
      setIncomingCall(prev => ({ ...prev, isRinging: false }));
      addNotification('Call rejected.', 'error');
    }
  };

  // Update existing notification calls to use the new system
  const handleStartCall = (appointment) => {
    navigate('/scadcall');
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
            animation: notification.animation,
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
    @keyframes fadeInOut {
      0% { opacity: 0; transform: translateX(100%); }
      10% { opacity: 1; transform: translateX(0); }
      80% { opacity: 1; transform: translateX(0); }
      100% { opacity: 0; transform: translateX(100%); }
    }
  `}</style>

  // Add workshops dummy data
  const [workshops, setWorkshops] = useState([
    {
      id: 1,
      title: 'Career Planning in Tech',
      startDate: '2024-04-20',
      endDate: '2024-04-20',
      startTime: '14:00',
      endTime: '16:00',
      description: 'Learn how to plan your tech career path effectively',
      speaker: 'Dr. Sarah Johnson',
      speakerBio: 'Senior Career Counselor at SCAD Office',
      agenda: ['Introduction to Tech Careers', 'Career Planning Steps', 'Q&A Session'],
      type: 'live',
      status: 'upcoming',
      isRegistered: false,
      meetingLink: 'https://meet.workshop.com/career-planning',
      recordingUrl: null,
      startsIn: 30 // minutes until start
    },
    {
      id: 2,
      title: 'Resume Building Workshop',
      startDate: '2024-04-15',
      endDate: '2024-04-15',
      startTime: '15:30',
      endTime: '17:30',
      description: 'Master the art of creating an impressive tech resume',
      speaker: 'Mark Thompson',
      speakerBio: 'HR Manager at TechCorp',
      agenda: ['Resume Basics', 'Technical Skills Section', 'Project Highlighting'],
      type: 'recorded',
      status: 'available',
      recordingUrl: 'https://example.com/workshop-recording',
      isRegistered: true,
      meetingLink: null,
      startsIn: null
    }
  ]);

  const navigate = useNavigate();

  // Add state for incoming call
  const [incomingCall, setIncomingCall] = useState({
    isRinging: false,
    caller: '',
    reason: ''
  });

  // Add useEffect to simulate call after 1 minute
  useEffect(() => {
    const timer = setTimeout(() => {
      // Simulate an incoming call
      setIncomingCall({
        isRinging: true,
        caller: 'Ahmed Tamer',
        reason: 'Career Guidance Session'
      });
      addNotification('Incoming call from Ahmed Tamer...', 'call');
    }, 60000); // 1 minute = 60000 milliseconds

    return () => clearTimeout(timer);
  }, []); // Empty dependency array means this runs once when component mounts

  // Add new state variables for tab scrolling
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const tabsContainerRef = useRef(null);

  // Add scroll handlers for arrow buttons
  const handleScrollLeft = () => {
    if (tabsContainerRef.current) {
      tabsContainerRef.current.scrollBy({
        left: -200,
        behavior: 'smooth'
      });
    }
  };

  const handleScrollRight = () => {
    if (tabsContainerRef.current) {
      tabsContainerRef.current.scrollBy({
        left: 200,
        behavior: 'smooth'
      });
    }
  };

  // Add mouse event handlers for tab scrolling
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - e.currentTarget.offsetLeft);
    setScrollLeft(e.currentTarget.scrollLeft);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - e.currentTarget.offsetLeft;
    const walk = (x - startX) * 2;
    e.currentTarget.scrollLeft = scrollLeft - walk;
  };

  // Filter internships
  const filteredInternships = internships.filter(internship => {
    const searchMatch = 
      internship.title.toLowerCase().includes(scadSearch.toLowerCase()) ||
      internship.companyName.toLowerCase().includes(scadSearch.toLowerCase());
    
    const matchesIndustry = !industryFilter || internship.industry === industryFilter;
    const matchesDuration = !durationFilter || internship.duration === durationFilter;
    const matchesPaid = paidFilter === 'all' || 
      (paidFilter === 'paid' && internship.isPaid) || 
      (paidFilter === 'unpaid' && !internship.isPaid);

    return searchMatch && matchesIndustry && matchesDuration && matchesPaid;
  });

  // Get unique industries and durations for filter options
  const industries = [...new Set(internships.map(i => i.industry))];
  const durations = [...new Set(internships.map(i => i.duration))];

  // Update leftPanel style to be wider and fixed
  const styles = {
    leftPanel: {
      flex: '0 0 44%',
      width: '44vw',
      minWidth: 340,
      maxWidth: 600,
      position: 'fixed',
      left: 0,
      top: 0,
      height: '100vh',
      zIndex: 10,
      background: 'none',
      overflowY: 'auto',
      boxShadow: '2px 0 16px #2563eb11',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      padding: '40px 20px',
    },
    rightPanel: {
      flex: '0 0 56%',
      marginLeft: '44vw',
      width: '56vw',
      maxWidth: 'calc(100vw - 44vw)',
      minWidth: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'rgba(255,255,255,0.04)',
      padding: '0 0 0 0',
      minHeight: '100vh',
    },
    // ...rest of your styles
  };

  const [showReportModal, setShowReportModal] = useState(false);
  const [showEvaluationModal, setShowEvaluationModal] = useState(false);
  const [showClarificationModal, setShowClarificationModal] = useState(false);

  const handleDownloadStatisticsPDF = () => {
    const doc = new jsPDF();
    let y = 20;
    doc.setFontSize(18);
    doc.text('SCAD Dashboard - Statistics Report', 20, y);
    y += 10;
    doc.setFontSize(12);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 20, y);
    y += 10;

    // Reports per Cycle
    doc.setFontSize(15);
    doc.text('Reports per Cycle:', 20, y);
    y += 8;
    doc.setFontSize(12);
    statistics.reportsPerCycle.forEach(cycle => {
      doc.text(`Cycle ${cycle.cycle}: Accepted: ${cycle.accepted}, Rejected: ${cycle.rejected}, Flagged: ${cycle.flagged}`, 24, y);
      y += 7;
    });
    y += 5;

    // Average Review Time
    doc.setFontSize(15);
    doc.text('Average Review Time:', 20, y);
    y += 8;
    doc.setFontSize(12);
    doc.text(`${statistics.averageReviewTime} days`, 24, y);
    y += 10;

    // Most Used Courses
    doc.setFontSize(15);
    doc.text('Most Used Courses:', 20, y);
    y += 8;
    doc.setFontSize(12);
    statistics.topCourses.forEach(course => {
      doc.text(`${course.name}: ${course.count}`, 24, y);
      y += 7;
    });
    y += 5;

    // Top Rated Companies
    doc.setFontSize(15);
    doc.text('Top Rated Companies:', 20, y);
    y += 8;
    doc.setFontSize(12);
    statistics.topRatedCompanies.forEach(company => {
      doc.text(`${company.name}: ${company.rating}/5.0 (${company.count} internships)`, 24, y);
      y += 7;
    });
    y += 5;

    // Top Companies by Internship Count
    doc.setFontSize(15);
    doc.text('Top Companies by Internship Count:', 20, y);
    y += 8;
    doc.setFontSize(12);
    statistics.topCompaniesByCount.forEach((company, idx) => {
      doc.text(`${idx + 1}. ${company.name}: ${company.count} internships`, 24, y);
      y += 7;
    });

    doc.save('SCAD-Statistics-Report.pdf');
  };

  // Add notification when component mounts
  useEffect(() => {
    // Add appointment acceptance notification
    addNotification('Ziad Khaled has accepted your appointment for today at 3:00 PM', 'success');
  }, []); // Empty dependency array means this runs once when component mounts

  const [showWorkshopModal, setShowWorkshopModal] = useState(false);
  const [selectedWorkshop, setSelectedWorkshop] = useState(null);
  const [workshopForm, setWorkshopForm] = useState({
    title: '',
    startDate: '',
    endDate: '',
    startTime: '',
    endTime: '',
    description: '',
    speaker: '',
    speakerBio: '',
    agenda: [''],
    type: 'live',
    status: 'upcoming',
    meetingLink: '',
    recordingUrl: null,
    startsIn: 30
  });

  const handleAddWorkshop = () => {
    setSelectedWorkshop(null);
    setWorkshopForm({
      title: '',
      startDate: '',
      endDate: '',
      startTime: '',
      endTime: '',
      description: '',
      speaker: '',
      speakerBio: '',
      agenda: [''],
      type: 'live',
      status: 'upcoming',
      meetingLink: '',
      recordingUrl: null,
      startsIn: 30
    });
    setShowWorkshopModal(true);
  };

  const handleEditWorkshop = (workshop) => {
    setSelectedWorkshop(workshop);
    setWorkshopForm(workshop);
    setShowWorkshopModal(true);
  };

  const handleDeleteWorkshop = (id) => {
    setWorkshops(prev => prev.filter(w => w.id !== id));
    addNotification('Workshop deleted successfully', 'success');
  };

  const handleSubmitWorkshop = (e) => {
    e.preventDefault();
    if (selectedWorkshop) {
      // Update existing workshop
      setWorkshops(prev => prev.map(w => 
        w.id === selectedWorkshop.id ? { ...workshopForm, id: w.id } : w
      ));
      addNotification('Workshop updated successfully', 'success');
    } else {
      // Add new workshop
      setWorkshops(prev => [...prev, { ...workshopForm, id: Date.now(), status: 'upcoming' }]);
      addNotification('Workshop added successfully', 'success');
    }
    setShowWorkshopModal(false);
  };

  const handleAddAgendaItem = () => {
    setWorkshopForm(prev => ({
      ...prev,
      agenda: [...prev.agenda, '']
    }));
  };

  const handleRemoveAgendaItem = (index) => {
    setWorkshopForm(prev => ({
      ...prev,
      agenda: prev.agenda.filter((_, i) => i !== index)
    }));
  };

  const handleAgendaChange = (index, value) => {
    setWorkshopForm(prev => ({
      ...prev,
      agenda: prev.agenda.map((item, i) => i === index ? value : item)
    }));
  };

  // Update workshop form when a workshop is selected for editing
  useEffect(() => {
    if (selectedWorkshop) {
      setWorkshopForm({
        title: selectedWorkshop.title,
        startDate: selectedWorkshop.startDate,
        endDate: selectedWorkshop.endDate,
        startTime: selectedWorkshop.startTime,
        endTime: selectedWorkshop.endTime,
        description: selectedWorkshop.description,
        speaker: selectedWorkshop.speaker,
        speakerBio: selectedWorkshop.speakerBio,
        agenda: selectedWorkshop.agenda,
        type: selectedWorkshop.type,
        status: selectedWorkshop.status,
        meetingLink: selectedWorkshop.meetingLink,
        recordingUrl: selectedWorkshop.recordingUrl,
        startsIn: selectedWorkshop.startsIn
      });
    }
  }, [selectedWorkshop]);

  return (
    <>
      <style>{`
        @media (max-width: 900px) {
          .scad-split-root { flex-direction: column !important; }
          .scad-split-left, .scad-split-right { min-width: 0 !important; width: 100% !important; max-width: 100vw !important; min-height: unset !important; height: auto !important; justify-content: flex-start !important; padding: 32px 0 !important; }
          .scad-split-left { align-items: center !important; padding-bottom: 0 !important; }
          .scad-card { margin-top: 0 !important; }
          .scad-tabs { flex-wrap: nowrap !important; overflow-x: auto; }
          .scad-tab-btn { min-width: 120px; }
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
          border-bottom: 2.5px solid #e0e7ff;
          background: #f8fafc;
          position: sticky;
          top: 0;
          z-index: 10;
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
          transition: background 0.2s, color 0.2s, box-shadow 0.2s;
          white-space: nowrap;
          outline: none;
          position: relative;
        }
        .scad-tab-btn.active, .scad-tab-btn:focus {
          background: #2563eb; color: #fff; outline: none;
          box-shadow: 0 2px 8px #2563eb22;
        }
        .scad-tab-btn.active::after {
          content: '';
          display: block;
          position: absolute;
          left: 50%;
          bottom: -8px;
          transform: translateX(-50%);
          width: 60%;
          height: 4px;
          background: #2563eb;
          border-radius: 2px;
        }
        .scad-tab-btn:hover:not(.active) {
          background: #e0e7ff;
          color: #1e293b;
        }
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
        .scad-toast[role="alert"] { outline: 2px solid #059669; }
        .scad-card input, .scad-card select, .scad-card textarea {
          font-size: 15px;
          border-radius: 8px;
          border: 1.5px solid #e0e8f0;
          padding: 10px 12px;
          margin-top: 4px;
          margin-bottom: 4px;
          width: 100%;
          background: #f8fafc;
          color: #1e293b;
        }
        .scad-card input:disabled, .scad-card select:disabled, .scad-card textarea:disabled {
          background: #e5e7eb;
          color: #64748b;
        }
        .scad-card label {
          font-weight: 600;
          color: #1e293b;
          font-size: 15px;
          margin-bottom: 2px;
        }
        .scad-card h2, .scad-card h3, .scad-card h4 {
          font-family: inherit;
          font-weight: 700;
          color: #1e293b;
          margin-top: 0;
        }
        .scad-card h2 { font-size: 24px; }
        .scad-card h3 { font-size: 20px; }
        .scad-card h4 { font-size: 16px; }
        .scad-card p, .scad-card span, .scad-card b, .scad-card strong {
          font-size: 15px;
          color: #475569;
        }
        .scad-tab-btn:active { transform: scale(0.97); }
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
            <div className="scad-tabs" style={{ 
              position: 'relative',
              width: '100%',
              marginBottom: '24px'
            }}>
              <div
                ref={tabsContainerRef}
                id="tabs-container"
                style={{
                  display: 'flex',
                  gap: '20px',
                  overflowX: 'auto',
                  scrollbarWidth: 'none',
                  msOverflowStyle: 'none',
                  padding: '0 40px',
                  cursor: isDragging ? 'grabbing' : 'grab',
                  userSelect: 'none',
                  '&::-webkit-scrollbar': {
                    display: 'none'
                  }
                }}
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseLeave}
                onMouseMove={handleMouseMove}
              >
                <button 
                  className={`scad-tab-btn${tab === 'companies' ? ' active' : ''}`} 
                  onClick={() => setTab('companies')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px 20px',
                    borderRadius: '12px',
                    border: 'none',
                    background: tab === 'companies' ? '#1e40af' : '#f1f5f9',
                    color: tab === 'companies' ? '#ffffff' : '#64748b',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                    '&:hover': {
                      background: tab === 'companies' ? '#1e40af' : '#e2e8f0',
                      transform: 'translateY(-1px)'
                    }
                  }}
                >
                  <FaBuilding style={{ fontSize: '1.1rem' }} />
                  Companies
                </button>
                <button 
                  className={`scad-tab-btn${tab === 'students' ? ' active' : ''}`} 
                  onClick={() => setTab('students')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px 20px',
                    borderRadius: '12px',
                    border: 'none',
                    background: tab === 'students' ? '#1e40af' : '#f1f5f9',
                    color: tab === 'students' ? '#ffffff' : '#64748b',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                    '&:hover': {
                      background: tab === 'students' ? '#1e40af' : '#e2e8f0',
                      transform: 'translateY(-1px)'
                    }
                  }}
                >
                  <FaUserGraduate style={{ fontSize: '1.1rem' }} />
                  Students
                </button>
                <button 
                  className={`scad-tab-btn${tab === 'reports' ? ' active' : ''}`} 
                  onClick={() => setTab('reports')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px 20px',
                    borderRadius: '12px',
                    border: 'none',
                    background: tab === 'reports' ? '#1e40af' : '#f1f5f9',
                    color: tab === 'reports' ? '#ffffff' : '#64748b',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                    '&:hover': {
                      background: tab === 'reports' ? '#1e40af' : '#e2e8f0',
                      transform: 'translateY(-1px)'
                    }
                  }}
                >
                  <FaFileAlt style={{ fontSize: '1.1rem' }} />
                  Reports
                </button>
                <button 
                  className={`scad-tab-btn${tab === 'internships' ? ' active' : ''}`} 
                  onClick={() => setTab('internships')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px 20px',
                    borderRadius: '12px',
                    border: 'none',
                    background: tab === 'internships' ? '#1e40af' : '#f1f5f9',
                    color: tab === 'internships' ? '#ffffff' : '#64748b',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                    '&:hover': {
                      background: tab === 'internships' ? '#1e40af' : '#e2e8f0',
                      transform: 'translateY(-1px)'
                    }
                  }}
                >
                  <FaCalendarAlt style={{ fontSize: '1.1rem' }} />
                  Internships
                </button>
                <button 
                  className={`scad-tab-btn${tab === 'evaluations' ? ' active' : ''}`} 
                  onClick={() => setTab('evaluations')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px 20px',
                    borderRadius: '12px',
                    border: 'none',
                    background: tab === 'evaluations' ? '#1e40af' : '#f1f5f9',
                    color: tab === 'evaluations' ? '#ffffff' : '#64748b',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                    '&:hover': {
                      background: tab === 'evaluations' ? '#1e40af' : '#e2e8f0',
                      transform: 'translateY(-1px)'
                    }
                  }}
                >
                  <FaChartBar style={{ fontSize: '1.1rem' }} />
                  Evaluations
                </button>
                <button 
                  className={`scad-tab-btn${tab === 'cycle' ? ' active' : ''}`} 
                  onClick={() => setTab('cycle')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px 20px',
                    borderRadius: '12px',
                    border: 'none',
                    background: tab === 'cycle' ? '#1e40af' : '#f1f5f9',
                    color: tab === 'cycle' ? '#ffffff' : '#64748b',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                    '&:hover': {
                      background: tab === 'cycle' ? '#1e40af' : '#e2e8f0',
                      transform: 'translateY(-1px)'
                    }
                  }}
                >
                  <FaCalendarAlt style={{ fontSize: '1.1rem' }} />
                  Cycle
                </button>
                <button 
                  className={`scad-tab-btn${tab === 'statistics' ? ' active' : ''}`} 
                  onClick={() => setTab('statistics')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px 20px',
                    borderRadius: '12px',
                    border: 'none',
                    background: tab === 'statistics' ? '#1e40af' : '#f1f5f9',
                    color: tab === 'statistics' ? '#ffffff' : '#64748b',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                    '&:hover': {
                      background: tab === 'statistics' ? '#1e40af' : '#e2e8f0',
                      transform: 'translateY(-1px)'
                    }
                  }}
                >
                  <FaChartBar style={{ fontSize: '1.1rem' }} />
                  Statistics
                </button>
                <button 
                  className={`scad-tab-btn${tab === 'appointments' ? ' active' : ''}`} 
                  onClick={() => setTab('appointments')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px 20px',
                    borderRadius: '12px',
                    border: 'none',
                    background: tab === 'appointments' ? '#1e40af' : '#f1f5f9',
                    color: tab === 'appointments' ? '#ffffff' : '#64748b',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                    '&:hover': {
                      background: tab === 'appointments' ? '#1e40af' : '#e2e8f0',
                      transform: 'translateY(-1px)'
                    }
                  }}
                >
                  <FaCalendarAlt style={{ fontSize: '1.1rem' }} />
                  Appointments
                </button>
                {/* Add Workshops Tab Button */}
                <button 
                  className={`scad-tab-btn${tab === 'workshops' ? ' active' : ''}`} 
                  onClick={() => setTab('workshops')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px 20px',
                    borderRadius: '12px',
                    border: 'none',
                    background: tab === 'workshops' ? '#1e40af' : '#f1f5f9',
                    color: tab === 'workshops' ? '#ffffff' : '#64748b',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                    '&:hover': {
                      background: tab === 'workshops' ? '#1e40af' : '#e2e8f0',
                      transform: 'translateY(-1px)'
                    }
                  }}
                >
                  <FaUsers style={{ fontSize: '1.1rem' }} />
                  Workshops
                </button>
              </div>
              <div style={{
                position: 'absolute',
                left: 0,
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'linear-gradient(90deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 100%)',
                padding: '20px 10px 20px 20px',
                pointerEvents: 'none'
              }}>
                <FaChevronLeft style={{ color: '#64748b' }} />
              </div>
              <div style={{
                position: 'absolute',
                right: 0,
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'linear-gradient(-90deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 100%)',
                padding: '20px 20px 20px 10px',
                pointerEvents: 'none'
              }}>
                <FaChevronRight style={{ color: '#64748b' }} />
              </div>
            </div>
            <div className="scad-section">
              {/* Companies Tab */}
              {tab === 'companies' && (
                <>
                  {/* Polished Unified Search & Filter Bar */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0,
                      flexWrap: 'wrap',
                      background: '#f8fafc',
                      borderRadius: 999,
                      boxShadow: '0 2px 8px #2563eb11',
                      border: '1.5px solid #e2e8f0',
                      padding: '6px 12px',
                      marginBottom: 32,
                      maxWidth: 520,
                      width: '100%',
                      minHeight: 56,
                      position: 'relative',
                      flexDirection: window.innerWidth < 600 ? 'column' : 'row',
                    }}
                  >
                    <div style={{ flex: 2, minWidth: 180, position: 'relative', display: 'flex', alignItems: 'center' }}>
                      <FaSearch
                        style={{
                          position: 'absolute',
                          left: 18,
                          top: '50%',
                          transform: 'translateY(-50%)',
                          color: '#64748b',
                          fontSize: 18,
                          pointerEvents: 'none',
                          zIndex: 2
                        }}
                      />
                      <input
                        aria-label="Search companies"
                        style={{
                          width: '100%',
                          padding: '12px 12px 12px 44px',
                          border: 'none',
                          outline: 'none',
                          fontSize: 15,
                          background: 'transparent',
                          borderRadius: 999,
                          height: 40,
                          color: '#1e293b',
                          boxShadow: 'none',
                          transition: 'box-shadow 0.2s, border-color 0.2s',
                        }}
                        placeholder="Search companies..."
                        value={companySearch}
                        onChange={e => setCompanySearch(e.target.value)}
                        onFocus={e => e.target.style.boxShadow = '0 0 0 2px #2563eb44'}
                        onBlur={e => e.target.style.boxShadow = 'none'}
                      />
                    </div>
                    <div style={{ width: 1, height: 32, background: '#e2e8f0', margin: '0 12px', borderRadius: 2, display: window.innerWidth < 600 ? 'none' : 'block' }} />
                    <div style={{ flex: 1, minWidth: 140, display: 'flex', alignItems: 'center' }}>
                      <select
                        aria-label="Filter by industry"
                        style={{
                          width: '100%',
                          padding: '12px 36px 12px 16px',
                          border: 'none',
                          outline: 'none',
                          fontSize: 15,
                          background: 'transparent',
                          borderRadius: 999,
                          height: 40,
                          color: '#1e293b',
                          boxShadow: 'none',
                          appearance: 'none',
                          cursor: 'pointer',
                          transition: 'box-shadow 0.2s, border-color 0.2s',
                        }}
                        value={companyIndustry}
                        onChange={e => setCompanyIndustry(e.target.value)}
                        onFocus={e => e.target.style.boxShadow = '0 0 0 2px #2563eb44'}
                        onBlur={e => e.target.style.boxShadow = 'none'}
                      >
                        <option value="">All Industries</option>
                        <option value="Software">Software</option>
                        <option value="Telecom">Telecom</option>
                        <option value="Engineering">Engineering</option>
                      </select>
                      <span style={{
                        position: 'absolute',
                        right: 24,
                        pointerEvents: 'none',
                        color: '#64748b',
                        fontSize: 18
                      }}>▼</span>
                    </div>
                  </div>

                  {/* Companies List */}
                  {filteredCompanies.length > 0 ? (
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                      gap: 20
                    }}>
                    {filteredCompanies.map(c => (
                        <div 
                          key={c.id} 
                          className="scad-card-item"
                          style={{
                            background: '#fff',
                            borderRadius: 12,
                            padding: 20,
                            border: '1px solid #e2e8f0',
                            transition: 'all 0.2s ease',
                            cursor: 'pointer',
                            ':hover': {
                              transform: 'translateY(-2px)',
                              boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                            }
                          }}
                          onClick={() => setShowCompanyDetails(c)}
                        >
                          <div style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: 12,
                            marginBottom: 16
                          }}>
                            {/* Logo box completely removed */}
                            <div>
                              <h3 style={{ 
                                fontWeight: 600, 
                                fontSize: 18, 
                                color: '#1e293b',
                                margin: 0,
                                marginBottom: 4
                              }}>
                                {c.name}
                              </h3>
                              <span className={`scad-status-badge ${c.status}`} style={{
                                fontSize: 12,
                                padding: '4px 8px',
                                borderRadius: 4
                              }}>
                                {c.status}
                              </span>
                            </div>
                          </div>
                          
                          <div style={{ 
                            display: 'flex', 
                            flexDirection: 'column',
                            gap: 8,
                            marginBottom: 16
                          }}>
                            <div style={{ 
                              display: 'flex', 
                              alignItems: 'center',
                              color: '#475569',
                              fontSize: 14
                            }}>
                              <FaIndustry style={{ marginRight: 8, color: '#64748b' }} />
                              {c.industry}
                            </div>
                            <div style={{ 
                              display: 'flex', 
                              alignItems: 'center',
                              color: '#475569',
                              fontSize: 14
                            }}>
                              <FaUsers style={{ marginRight: 8, color: '#64748b' }} />
                              {c.size}
                            </div>
                          </div>

                          <div style={{ 
                            display: 'flex', 
                            gap: 8,
                            borderTop: '1px solid #e2e8f0',
                            paddingTop: 16
                          }}>
                            <button 
                              className="scad-tab-btn" 
                              style={{ 
                                background: '#059669', 
                                color: '#fff',
                                flex: 1,
                                padding: '8px 16px',
                                fontSize: 14,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 6
                              }} 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleCompanyDecision(c.id, 'Approved');
                              }}
                            >
                              <FaCheckCircle /> Approve
                            </button>
                            <button 
                              className="scad-tab-btn" 
                              style={{ 
                                background: '#dc2626', 
                                color: '#fff',
                                flex: 1,
                                padding: '8px 16px',
                                fontSize: 14,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 6
                              }} 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleCompanyDecision(c.id, 'Rejected');
                              }}
                            >
                              <FaTimesCircle /> Reject
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div style={{
                      textAlign: 'center',
                      padding: '48px 24px',
                      background: '#f8fafc',
                      borderRadius: 12,
                      border: '1px dashed #e2e8f0'
                    }}>
                      <FaBuilding style={{
                        fontSize: 48,
                        color: '#94a3b8',
                        marginBottom: 16
                      }} />
                      <h3 style={{
                        fontSize: 18,
                        fontWeight: 600,
                        color: '#1e293b',
                        marginBottom: 8
                      }}>
                        No companies found
                      </h3>
                      <p style={{
                        color: '#64748b',
                        fontSize: 14,
                        maxWidth: 400,
                        margin: '0 auto'
                      }}>
                        Try adjusting your search or filters to find what you're looking for.
                      </p>
                    </div>
                  )}

                  {/* Company Details Modal */}
                  {showCompanyDetails && (
                    <div 
                      className="scad-modal-bg" 
                      onClick={() => setShowCompanyDetails(null)}
                      style={{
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
                      }}
                    >
                      <div 
                        className="scad-modal" 
                        onClick={e => e.stopPropagation()}
                        style={{
                          background: '#fff',
                          borderRadius: 16,
                          padding: 24,
                          maxWidth: 600,
                          width: '90%',
                          maxHeight: '90vh',
                          overflowY: 'auto'
                        }}
                      >
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 16,
                          marginBottom: 24
                        }}>
                          <div style={{
                            width: 100,
                            height: 100,
                            borderRadius: 12,
                            overflow: 'hidden',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: '#f1f5f9'
                          }}>
                            <img 
                              src={require(`../assets/${showCompanyDetails.logo}`)} 
                              alt={`${showCompanyDetails.name} logo`}
                              style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover'
                              }}
                            />
                          </div>
                          <div>
                            <h3 style={{
                              fontSize: 24,
                              fontWeight: 700,
                              color: '#1e293b',
                              margin: 0,
                              marginBottom: 4
                            }}>
                              {showCompanyDetails.name}
                            </h3>
                            <span className={`scad-status-badge ${showCompanyDetails.status}`} style={{
                              fontSize: 14,
                              padding: '4px 12px',
                              borderRadius: 6
                            }}>
                              {showCompanyDetails.status}
                            </span>
                          </div>
                        </div>

                        <div style={{
                          display: 'grid',
                          gap: 16,
                          marginBottom: 24
                        }}>
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 12,
                            padding: '12px 16px',
                            background: '#f8fafc',
                            borderRadius: 8
                          }}>
                            <FaIndustry style={{ color: '#2563eb', fontSize: 20 }} />
                            <div>
                              <div style={{ fontSize: 14, color: '#64748b' }}>Industry</div>
                              <div style={{ fontSize: 16, fontWeight: 500, color: '#1e293b' }}>{showCompanyDetails.industry}</div>
                            </div>
                          </div>

                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 12,
                            padding: '12px 16px',
                            background: '#f8fafc',
                            borderRadius: 8
                          }}>
                            <FaUsers style={{ color: '#2563eb', fontSize: 20 }} />
                            <div>
                              <div style={{ fontSize: 14, color: '#64748b' }}>Company Size</div>
                              <div style={{ fontSize: 16, fontWeight: 500, color: '#1e293b' }}>{showCompanyDetails.size}</div>
                            </div>
                          </div>

                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 12,
                            padding: '12px 16px',
                            background: '#f8fafc',
                            borderRadius: 8
                          }}>
                            <FaEnvelope style={{ color: '#2563eb', fontSize: 20 }} />
                            <div>
                              <div style={{ fontSize: 14, color: '#64748b' }}>Official Email</div>
                              <div style={{ fontSize: 16, fontWeight: 500, color: '#1e293b' }}>{showCompanyDetails.email}</div>
                            </div>
                          </div>
                        </div>

                        <div style={{
                          display: 'flex',
                          gap: 12,
                          justifyContent: 'flex-end'
                        }}>
                          <button 
                            className="scad-tab-btn"
                            style={{
                              padding: '10px 20px',
                              fontSize: 14,
                              background: '#f1f5f9',
                              color: '#1e293b'
                            }}
                            onClick={() => setShowCompanyDetails(null)}
                          >
                            Close
                          </button>
                          <button 
                            className="scad-tab-btn"
                            style={{
                              padding: '10px 20px',
                              fontSize: 14,
                              background: '#059669',
                              color: '#fff',
                              display: 'flex',
                              alignItems: 'center',
                              gap: 6
                            }}
                            onClick={() => {
                              handleCompanyDecision(showCompanyDetails.id, 'Approved');
                              setShowCompanyDetails(null);
                            }}
                          >
                            <FaCheckCircle /> Approve Company
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
              {/* Students Tab */}
              {tab === 'students' && (
                <>
                  {/* Unified Search/Filter Bar */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0,
                      flexWrap: 'wrap',
                      background: '#f8fafc',
                      borderRadius: 999,
                      boxShadow: '0 2px 8px #2563eb11',
                      border: '1.5px solid #e2e8f0',
                      padding: '6px 12px',
                      marginBottom: 32,
                      maxWidth: 700,
                      width: '100%',
                      minHeight: 56,
                      position: 'relative',
                      flexDirection: window.innerWidth < 600 ? 'column' : 'row',
                    }}
                  >
                    <div style={{ flex: 2, minWidth: 180, position: 'relative', display: 'flex', alignItems: 'center' }}>
                      <FaSearch
                        style={{
                          position: 'absolute',
                          left: 18,
                          top: '50%',
                          transform: 'translateY(-50%)',
                          color: '#64748b',
                          fontSize: 18,
                          pointerEvents: 'none',
                          zIndex: 2
                        }}
                      />
                      <input
                        aria-label="Search students"
                        style={{
                          width: '100%',
                          padding: '12px 12px 12px 44px',
                          border: 'none',
                          outline: 'none',
                          fontSize: 15,
                          background: 'transparent',
                          borderRadius: 999,
                          height: 40,
                          color: '#1e293b',
                          boxShadow: 'none',
                          transition: 'box-shadow 0.2s, border-color 0.2s',
                        }}
                        placeholder="Search by name..."
                        value={studentSearch}
                        onChange={e => setStudentSearch(e.target.value)}
                        onFocus={e => e.target.style.boxShadow = '0 0 0 2px #2563eb44'}
                        onBlur={e => e.target.style.boxShadow = 'none'}
                      />
                    </div>
                    <div style={{ width: 1, height: 32, background: '#e2e8f0', margin: '0 12px', borderRadius: 2, display: window.innerWidth < 600 ? 'none' : 'block' }} />
                    <div style={{ flex: 1, minWidth: 140, display: 'flex', alignItems: 'center' }}>
                      <select
                        aria-label="Filter by major"
                        style={{
                          width: '100%',
                          padding: '12px 36px 12px 16px',
                          border: 'none',
                          outline: 'none',
                          fontSize: 15,
                          background: 'transparent',
                          borderRadius: 999,
                          height: 40,
                          color: '#1e293b',
                          boxShadow: 'none',
                          appearance: 'none',
                          cursor: 'pointer',
                          transition: 'box-shadow 0.2s, border-color 0.2s',
                        }}
                        value={studentMajor}
                        onChange={e => setStudentMajor(e.target.value)}
                        onFocus={e => e.target.style.boxShadow = '0 0 0 2px #2563eb44'}
                        onBlur={e => e.target.style.boxShadow = 'none'}
                      >
                        <option value="">All Majors</option>
                        <option value="Media Engineering">Media Engineering</option>
                        <option value="Computer Science">Computer Science</option>
                      </select>
                      <span style={{
                        position: 'absolute',
                        right: 24,
                        pointerEvents: 'none',
                        color: '#64748b',
                        fontSize: 18
                      }}>▼</span>
                    </div>
                    <div style={{ width: 1, height: 32, background: '#e2e8f0', margin: '0 12px', borderRadius: 2, display: window.innerWidth < 600 ? 'none' : 'block' }} />
                    <div style={{ flex: 1, minWidth: 140, display: 'flex', alignItems: 'center' }}>
                      <select
                        aria-label="Filter by status"
                        style={{
                          width: '100%',
                          padding: '12px 36px 12px 16px',
                          border: 'none',
                          outline: 'none',
                          fontSize: 15,
                          background: 'transparent',
                          borderRadius: 999,
                          height: 40,
                          color: '#1e293b',
                          boxShadow: 'none',
                          appearance: 'none',
                          cursor: 'pointer',
                          transition: 'box-shadow 0.2s, border-color 0.2s',
                        }}
                        value={studentStatus}
                        onChange={e => setStudentStatus(e.target.value)}
                        onFocus={e => e.target.style.boxShadow = '0 0 0 2px #2563eb44'}
                        onBlur={e => e.target.style.boxShadow = 'none'}
                      >
                        <option value="">All Statuses</option>
                        <option value="Active">Active</option>
                        <option value="Graduated">Graduated</option>
                        <option value="Completed Internship">Completed Internship</option>
                      </select>
                      <span style={{
                        position: 'absolute',
                        right: 24,
                        pointerEvents: 'none',
                        color: '#64748b',
                        fontSize: 18
                      }}>▼</span>
                    </div>
                  </div>

                  {/* Student Card List (Grid) */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                    gap: 20
                  }}>
                    {filteredStudents.filter(s => studentStatus === '' || s.status === studentStatus).length === 0 ? (
                      <div style={{
                        textAlign: 'center',
                        padding: '48px 24px',
                        background: '#f8fafc',
                        borderRadius: 12,
                        border: '1px dashed #e2e8f0',
                        gridColumn: '1/-1'
                      }}>
                        <FaUserGraduate style={{ fontSize: 48, color: '#94a3b8', marginBottom: 16 }} />
                        <h3 style={{ fontSize: 18, fontWeight: 600, color: '#1e293b', marginBottom: 8 }}>No students found</h3>
                        <p style={{ color: '#64748b', fontSize: 14, maxWidth: 400, margin: '0 auto' }}>
                          Try adjusting your search or filters to find what you're looking for.
                        </p>
                        </div>
                    ) : (
                      filteredStudents.filter(s => studentStatus === '' || s.status === studentStatus).map(s => (
                        <div key={s.id} style={{
                          background: '#fff',
                          borderRadius: 12,
                          padding: 20,
                          border: '1px solid #e2e8f0',
                          boxShadow: '0 2px 8px #2563eb11',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 12
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <FaUserGraduate style={{ fontSize: 32, color: '#2563eb', background: '#e0e7ff', borderRadius: 8, padding: 6 }} />
                            <div>
                              <h3 style={{ fontWeight: 700, fontSize: 18, color: '#1e293b', margin: 0 }}>{s.name}</h3>
                              <span className={`scad-status-badge ${s.status}`} style={{
                                fontSize: 12,
                                padding: '4px 8px',
                                borderRadius: 4,
                                marginLeft: 8
                              }}>{s.status}</span>
                            </div>
                          </div>
                          <div style={{ color: '#475569', fontSize: 15 }}>
                            <FaUserGraduate style={{ marginRight: 6, color: '#64748b' }} /> {s.major}, Semester {s.semester}
                          </div>
                          <div style={{ color: '#475569', fontSize: 15 }}>
                            <FaEnvelope style={{ marginRight: 6, color: '#64748b' }} /> {s.email}
                          </div>
                          <button
                            className="scad-tab-btn"
                            style={{
                              background: '#2563eb',
                              color: '#fff',
                              padding: '10px 20px',
                              borderRadius: 8,
                              fontWeight: 600,
                              fontSize: 15,
                              marginTop: 8,
                              cursor: 'pointer'
                            }}
                            onClick={() => handleViewStudent(s)}
                          >
                            View Profile
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Student Profile Modal */}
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
                  {/* Unified Search/Filter Bar */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: 32,
                      maxWidth: 700,
                      width: '100%',
                      background: '#fff',
                      borderRadius: 8,
                      boxShadow: '0 2px 8px #2563eb11',
                      border: '1px solid #e2e8f0',
                      overflow: 'hidden',
                      gap: 0
                    }}
                  >
                    <select
                      aria-label="Filter by status"
                      style={{
                        padding: '10px 12px',
                        border: 'none',
                        outline: 'none',
                        fontSize: 15,
                        background: 'transparent',
                        borderRadius: '8px 0 0 8px',
                        height: 44,
                        minWidth: 140,
                        cursor: 'pointer'
                      }}
                      value={reportStatus}
                      onChange={e => setReportStatus(e.target.value)}
                    >
                      <option value="">All Statuses</option>
                      <option value="Pending">Pending</option>
                      <option value="Accepted">Accepted</option>
                      <option value="Rejected">Rejected</option>
                      <option value="Flagged">Flagged</option>
                    </select>
                    <select
                      aria-label="Filter by major"
                      style={{
                        padding: '10px 12px',
                        border: 'none',
                        outline: 'none',
                        fontSize: 15,
                        background: 'transparent',
                        borderLeft: '1px solid #e2e8f0',
                        borderRadius: '0 8px 8px 0',
                        height: 44,
                        minWidth: 140,
                        cursor: 'pointer'
                      }}
                      value={reportMajor}
                      onChange={e => setReportMajor(e.target.value)}
                    >
                      <option value="">All Majors</option>
                      <option value="Media Engineering">Media Engineering</option>
                      <option value="Computer Science">Computer Science</option>
                    </select>
                  </div>

                  {/* Reports Grid */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                    gap: 20
                  }}>
                    {filteredReports.length === 0 ? (
                      <div style={{
                        textAlign: 'center',
                        padding: '48px 24px',
                        background: '#f8fafc',
                        borderRadius: 12,
                        border: '1px dashed #e2e8f0',
                        gridColumn: '1/-1'
                      }}>
                        <FaFileAlt style={{ fontSize: 48, color: '#94a3b8', marginBottom: 16 }} />
                        <h3 style={{ fontSize: 18, fontWeight: 600, color: '#1e293b', marginBottom: 8 }}>No reports found</h3>
                        <p style={{ color: '#64748b', fontSize: 14, maxWidth: 400, margin: '0 auto' }}>
                          Try adjusting your filters to find what you're looking for.
                        </p>
                      </div>
                    ) : (
                      filteredReports.map(r => (
                        <div key={r.id} style={{
                          background: '#fff',
                          borderRadius: 12,
                          padding: 20,
                          border: '1px solid #e2e8f0',
                          boxShadow: '0 2px 8px #2563eb11',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 12
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <FaFileAlt style={{ fontSize: 32, color: '#2563eb', background: '#e0e7ff', borderRadius: 8, padding: 6 }} />
                            <div>
                              <h3 style={{ fontWeight: 700, fontSize: 18, color: '#1e293b', margin: 0 }}>{r.title}</h3>
                              <span className={`scad-status-badge ${r.status}`} style={{
                                fontSize: 12,
                                padding: '4px 8px',
                                borderRadius: 4,
                                marginLeft: 8
                              }}>{r.status}</span>
                            </div>
                          </div>
                          <div style={{ color: '#475569', fontSize: 15 }}>
                            <FaUserGraduate style={{ marginRight: 6, color: '#64748b' }} /> {r.student} ({r.major})
                          </div>
                          <div style={{ color: '#475569', fontSize: 15 }}>
                            <FaBuilding style={{ marginRight: 6, color: '#64748b' }} /> {r.companyName}
                          </div>
                          <div style={{ color: '#475569', fontSize: 15 }}>
                            <FaCalendarAlt style={{ marginRight: 6, color: '#64748b' }} /> {r.startDate} - {r.endDate}
                          </div>
                          <div style={{ display: 'flex', gap: 8 }}>
                            <button
                              onClick={() => {
                                setSelectedReport(r);
                                setShowReportModal(true);
                              }}
                              style={{
                                background: '#2563eb',
                                color: 'white',
                                border: 'none',
                                padding: '8px 16px',
                                borderRadius: 6,
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 6,
                                fontSize: 14
                              }}
                            >
                              <FaInfoCircle /> View Details
                            </button>
                            <button
                              onClick={() => {
                                setSelectedReport(r);
                                setShowEvaluationModal(true);
                              }}
                              style={{
                                background: '#059669',
                                color: 'white',
                                border: 'none',
                                padding: '8px 16px',
                                borderRadius: 6,
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 6,
                                fontSize: 14
                              }}
                            >
                              <FaFileAlt /> View Evaluation
                            </button>
                            <button
                              onClick={() => handleDownloadReportPDF(r)}
                              style={{
                                background: '#7c3aed',
                                color: 'white',
                                border: 'none',
                                padding: '8px 16px',
                                borderRadius: 6,
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 6,
                                fontSize: 14
                              }}
                            >
                              <FaDownload /> Download Evaluation
                            </button>
                          </div>
                          
                        {(r.status === 'Flagged' || r.status === 'Rejected') && (
                            <div style={{ 
                              background: '#f8fafc', 
                              padding: 16, 
                              borderRadius: 8,
                              border: '1px solid #e2e8f0'
                            }}>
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
                                  padding: '12px',
                                  borderRadius: '6px',
                                  border: '1px solid #e2e8f0',
                                  fontSize: '14px',
                                  marginBottom: '12px',
                                  resize: 'vertical'
                                }}
                              />
                                <button 
                                  className="scad-tab-btn" 
                                style={{ 
                                  background: '#2563eb', 
                                  color: '#fff',
                                  width: '100%',
                                  padding: '10px',
                                  fontSize: 14,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  gap: 6
                                }}
                                  onClick={() => handleClarification(r.id)}
                                >
                                <FaFileAlt /> Submit Clarification
                                </button>
                              </div>
                          )}
                          
                          <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
                            <button
                              className="scad-tab-btn"
                              style={{
                                flex: 1,
                                background: '#2563eb',
                                color: '#fff',
                                padding: '10px 20px',
                                borderRadius: 8,
                                fontWeight: 600,
                                fontSize: 15,
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 6
                              }}
                              onClick={() => setSelectedReport(r)}
                            >
                              <FaInfoCircle /> View Details
                            </button>
                            <button
                              className="scad-tab-btn"
                              style={{
                                flex: 1,
                                background: '#059669',
                                color: '#fff',
                                padding: '10px 20px',
                                borderRadius: 8,
                                fontWeight: 600,
                                fontSize: 15,
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 6
                              }}
                              onClick={() => handleDownloadReportPDF(r)}
                            >
                              <FaDownload /> Download Report
                            </button>
                          </div>
                            </div>
                      ))
                        )}
                        </div>

                  {/* Report Details Modal */}
                  {selectedReport && (
                    <div className="scad-modal-bg" onClick={() => setSelectedReport(null)}>
                      <div className="scad-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: '800px', width: '90%' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
                          <FaFileAlt style={{ fontSize: 32, color: '#2563eb', background: '#e0e7ff', borderRadius: 8, padding: 6 }} />
                          <div>
                            <h3 style={{ fontSize: 24, fontWeight: 700, color: '#1e293b', margin: 0 }}>{selectedReport.title}</h3>
                            <span className={`scad-status-badge ${selectedReport.status}`} style={{
                              fontSize: 14,
                              padding: '4px 12px',
                              borderRadius: 6,
                              marginTop: 8,
                              display: 'inline-block'
                            }}>{selectedReport.status}</span>
                          </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
                          <div style={{ background: '#f8fafc', padding: 20, borderRadius: 12 }}>
                            <h4 style={{ color: '#2563eb', marginBottom: 16, fontSize: 16 }}>Report Information</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                              <div>
                                <label style={{ color: '#64748b', fontSize: 14 }}>Student</label>
                                <p style={{ color: '#1e293b', margin: '4px 0 0' }}>{selectedReport.student}</p>
                              </div>
                              <div>
                                <label style={{ color: '#64748b', fontSize: 14 }}>Major</label>
                                <p style={{ color: '#1e293b', margin: '4px 0 0' }}>{selectedReport.major}</p>
                              </div>
                              <div>
                                <label style={{ color: '#64748b', fontSize: 14 }}>Company</label>
                                <p style={{ color: '#1e293b', margin: '4px 0 0' }}>{selectedReport.companyName}</p>
                              </div>
                              <div>
                                <label style={{ color: '#64748b', fontSize: 14 }}>Supervisor</label>
                                <p style={{ color: '#1e293b', margin: '4px 0 0' }}>{selectedReport.supervisor}</p>
                              </div>
                              <div>
                                <label style={{ color: '#64748b', fontSize: 14 }}>Duration</label>
                                <p style={{ color: '#1e293b', margin: '4px 0 0' }}>{selectedReport.startDate} to {selectedReport.endDate}</p>
                              </div>
                            </div>
                          </div>

                          {selectedReport.evaluationDetails && (
                            <div style={{ background: '#f8fafc', padding: 20, borderRadius: 12 }}>
                              <h4 style={{ color: '#2563eb', marginBottom: 16, fontSize: 16 }}>Evaluation Details</h4>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                <div>
                                  <label style={{ color: '#64748b', fontSize: 14 }}>Technical Skills</label>
                                  <p style={{ color: '#1e293b', margin: '4px 0 0' }}>{selectedReport.evaluationDetails.technicalSkills}</p>
                                </div>
                                <div>
                                  <label style={{ color: '#64748b', fontSize: 14 }}>Communication Skills</label>
                                  <p style={{ color: '#1e293b', margin: '4px 0 0' }}>{selectedReport.evaluationDetails.communicationSkills}</p>
                                </div>
                                <div>
                                  <label style={{ color: '#64748b', fontSize: 14 }}>Problem Solving</label>
                                  <p style={{ color: '#1e293b', margin: '4px 0 0' }}>{selectedReport.evaluationDetails.problemSolving}</p>
                                </div>
                                <div>
                                  <label style={{ color: '#64748b', fontSize: 14 }}>Teamwork</label>
                                  <p style={{ color: '#1e293b', margin: '4px 0 0' }}>{selectedReport.evaluationDetails.teamwork}</p>
                                </div>
                                <div>
                                  <label style={{ color: '#64748b', fontSize: 14 }}>Overall Rating</label>
                                  <p style={{ color: '#1e293b', margin: '4px 0 0' }}>{selectedReport.evaluationDetails.overallRating}</p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>

                        <div style={{ background: '#f8fafc', padding: 20, borderRadius: 12, marginBottom: 24 }}>
                          <h4 style={{ color: '#2563eb', marginBottom: 16, fontSize: 16 }}>Report Details</h4>
                          <div style={{ 
                            color: '#1e293b', 
                            lineHeight: 1.6,
                            whiteSpace: 'pre-line',
                            fontSize: '14px'
                          }}>
                            {selectedReport.details.split('\n\n').map((section, index) => {
                              const [title, ...content] = section.split('\n');
                              return (
                                <div key={index} style={{ marginBottom: '20px' }}>
                                  <h5 style={{ 
                                    color: '#2563eb', 
                                    fontSize: '16px', 
                                    fontWeight: '600',
                                    marginBottom: '8px'
                                  }}>
                                    {title.replace(':', '')}
                                  </h5>
                                  <div style={{ paddingLeft: '12px' }}>
                                    {content.map((line, i) => (
                                      <p key={i} style={{ marginBottom: '8px' }}>
                                        {line}
                                      </p>
                                    ))}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                          <button 
                            className="scad-tab-btn"
                            style={{
                              padding: '10px 20px',
                              fontSize: 14,
                              background: '#f1f5f9',
                              color: '#1e293b'
                            }}
                            onClick={() => setSelectedReport(null)}
                          >
                            Close
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
              {/* Internships Tab */}
              {tab === 'internships' && (
                <>
                  {/* Header Section with Stats */}
                  <div className="dashboard-header" style={{ 
                    background: '#f8fafc', 
                    padding: '20px', 
                    borderRadius: '12px',
                    marginBottom: '24px',
                    border: '1px solid #e2e8f0'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <h2 style={{ color: '#1e293b', margin: 0 }}>Internship Opportunities</h2>
                    </div>
                    <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                      <div style={{ 
                        background: '#fff', 
                        padding: '16px', 
                        borderRadius: '8px',
                        flex: '1',
                        minWidth: '200px',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                      }}>
                        <div style={{ color: '#64748b', fontSize: '14px', marginBottom: '4px' }}>Total Opportunities</div>
                        <div style={{ color: '#1e293b', fontSize: '24px', fontWeight: '600' }}>
                          {internships.length}
                        </div>
                      </div>
                      <div style={{ 
                        background: '#fff', 
                        padding: '16px', 
                        borderRadius: '8px',
                        flex: '1',
                        minWidth: '200px',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                      }}>
                        <div style={{ color: '#64748b', fontSize: '14px', marginBottom: '4px' }}>Paid Positions</div>
                        <div style={{ color: '#1e293b', fontSize: '24px', fontWeight: '600' }}>
                          {internships.filter(i => i.isPaid).length}
                        </div>
                      </div>
                      <div style={{ 
                        background: '#fff', 
                        padding: '16px', 
                        borderRadius: '8px',
                        flex: '1',
                        minWidth: '200px',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                      }}>
                        <div style={{ color: '#64748b', fontSize: '14px', marginBottom: '4px' }}>Available Industries</div>
                        <div style={{ color: '#1e293b', fontSize: '24px', fontWeight: '600' }}>
                          {industries.length}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Search and Filter Section */}
                  <div style={{ 
                    background: '#fff',
                    padding: '20px',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    marginBottom: '24px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                  }}>
                    <div style={{ 
                      display: 'flex', 
                      gap: '16px', 
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      background: '#f8fafc',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid #e2e8f0'
                    }}>
                      <div style={{ 
                        flex: '1', 
                        minWidth: '300px', 
                        position: 'relative',
                        background: '#fff',
                        borderRadius: '8px',
                        border: '1px solid #e2e8f0',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                      }}>
                        <FaSearch style={{ 
                          position: 'absolute', 
                          left: '12px', 
                          top: '50%', 
                          transform: 'translateY(-50%)',
                          color: '#64748b'
                        }} />
                        <input 
                          className="explore-pill" 
                          placeholder="Search by job title or company..." 
                          value={scadSearch}
                          onChange={e => setScadSearch(e.target.value)}
                          style={{ 
                            width: '100%',
                            padding: '12px 12px 12px 40px',
                            border: 'none',
                            background: 'transparent',
                            fontSize: '14px',
                            color: '#1e293b'
                          }}
                        />
                      </div>
                      <div style={{ 
                        display: 'flex',
                        gap: '12px',
                        flexWrap: 'wrap'
                      }}>
                        <select 
                          className="explore-pill" 
                          value={industryFilter}
                          onChange={e => setIndustryFilter(e.target.value)}
                          style={{ 
                            minWidth: '160px',
                            padding: '12px',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            background: '#fff',
                            color: '#1e293b',
                            fontSize: '14px',
                            cursor: 'pointer',
                            boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                          }}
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
                          style={{ 
                            minWidth: '160px',
                            padding: '12px',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            background: '#fff',
                            color: '#1e293b',
                            fontSize: '14px',
                            cursor: 'pointer',
                            boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                          }}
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
                          style={{ 
                            minWidth: '160px',
                            padding: '12px',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            background: '#fff',
                            color: '#1e293b',
                            fontSize: '14px',
                            cursor: 'pointer',
                            boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                          }}
                        >
                          <option value="all">All Types</option>
                          <option value="paid">Paid Only</option>
                          <option value="unpaid">Unpaid Only</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Internships List */}
                  {filteredInternships.length === 0 ? (
                    <div style={{ 
                      textAlign: 'center', 
                      padding: '48px 24px',
                      background: '#f8fafc',
                      borderRadius: '12px',
                      border: '1px dashed #cbd5e1'
                    }}>
                      <FaSearch style={{ fontSize: '48px', color: '#94a3b8', marginBottom: '16px' }} />
                      <h3 style={{ color: '#1e293b', marginBottom: '8px' }}>No Internships Found</h3>
                      <p style={{ color: '#64748b', marginBottom: '24px' }}>
                        {scadSearch || industryFilter || durationFilter || paidFilter !== 'all' ? 
                          'Try adjusting your search or filters' : 
                          'No internship opportunities are currently available'}
                      </p>
                    </div>
                  ) : (
                    <div style={{ 
                      display: 'grid', 
                      gap: '16px', 
                      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))'
                    }}>
                      {filteredInternships.map(internship => (
                        <div key={internship.id} style={{ 
                          background: '#fff',
                          borderRadius: '12px',
                          padding: '20px',
                          border: '1px solid #e2e8f0',
                          transition: 'all 0.2s ease',
                          ':hover': {
                            transform: 'translateY(-2px)',
                            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
                          }
                        }}>
                          <div style={{ 
                            display: 'flex', 
                            justifyContent: 'space-between', 
                            alignItems: 'flex-start',
                            marginBottom: '16px'
                          }}>
                            <div>
                              <h3 style={{ 
                                color: '#1e293b', 
                                fontSize: '18px', 
                                fontWeight: '600',
                                marginBottom: '4px'
                              }}>
                                {internship.title}
                              </h3>
                              <div style={{ 
                                display: 'flex', 
                                alignItems: 'center', 
                                gap: '8px',
                                color: '#64748b',
                                fontSize: '14px'
                              }}>
                                <FaBuilding /> {internship.companyName}
                              </div>
                            </div>
                            <div style={{ 
                              padding: '4px 8px',
                              borderRadius: '6px',
                              fontSize: '12px',
                              fontWeight: '600',
                              background: internship.isPaid ? '#dcfce7' : '#fef3c7',
                              color: internship.isPaid ? '#166534' : '#92400e'
                            }}>
                              {internship.isPaid ? 'Paid' : 'Unpaid'}
                            </div>
                          </div>

                          <div style={{ 
                            display: 'flex', 
                            flexDirection: 'column', 
                            gap: '8px',
                            marginBottom: '16px'
                          }}>
                            <div style={{ 
                              display: 'flex', 
                              alignItems: 'center', 
                              gap: '8px',
                              color: '#475569',
                              fontSize: '14px'
                            }}>
                              <FaCalendarAlt /> Duration: {internship.duration}
                            </div>
                            {internship.isPaid && (
                              <div style={{ 
                                display: 'flex', 
                                alignItems: 'center', 
                                gap: '8px',
                                color: '#059669',
                                fontSize: '14px',
                                fontWeight: '500'
                              }}>
                                <FaMoneyBillWave /> {internship.salary}
                              </div>
                            )}
                            <div style={{ 
                              display: 'flex', 
                              alignItems: 'center', 
                              gap: '8px',
                              color: '#475569',
                              fontSize: '14px'
                            }}>
                              <FaBuilding /> Industry: {internship.industry}
                            </div>
                            <div style={{ 
                              display: 'flex', 
                              alignItems: 'center', 
                              gap: '8px',
                              color: '#475569',
                              fontSize: '14px'
                            }}>
                              <FaMapMarkerAlt /> Location: {internship.location}
                            </div>
                          </div>

                          <div style={{ 
                            background: '#f8fafc',
                            padding: '12px',
                            borderRadius: '6px',
                            marginBottom: '16px',
                            fontSize: '14px',
                            color: '#475569',
                            lineHeight: '1.6'
                          }}>
                            {internship.description}
                          </div>

                          <div style={{ 
                            display: 'flex', 
                            gap: '8px',
                            marginTop: '16px',
                            borderTop: '1px solid #e2e8f0',
                            paddingTop: '16px'
                          }}>
                            <button 
                              className="company-tab-btn" 
                              style={{ 
                                flex: 1,
                                background: '#2563eb',
                                color: '#fff',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px',
                                padding: '12px 20px',
                                borderRadius: '8px',
                                fontSize: '14px',
                                fontWeight: '500',
                                transition: 'all 0.2s ease',
                                border: 'none',
                                cursor: 'pointer',
                                boxShadow: '0 2px 4px rgba(37, 99, 235, 0.1)',
                                '&:hover': {
                                  background: '#1d4ed8',
                                  transform: 'translateY(-1px)',
                                  boxShadow: '0 4px 6px rgba(37, 99, 235, 0.15)'
                                }
                              }}
                              onClick={() => {
                                setSelectedInternship(internship);
                                setShowInternshipDetails(true);
                              }}
                            >
                              <FaInfoCircle style={{ fontSize: '16px' }} /> View Details
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
              {/* Evaluations Tab */}
              {tab === 'evaluations' && (
                <>
                  {/* Header */}
                  <h2 style={{ fontSize: 24, fontWeight: 700, color: '#1e40af', marginBottom: 20 }}>Student Evaluations</h2>
                  {/* Unified Search/Filter Bar */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: 32,
                      maxWidth: 700,
                      width: '100%',
                      background: '#fff',
                      borderRadius: 8,
                      boxShadow: '0 2px 8px #2563eb11',
                      border: '1px solid #e2e8f0',
                      overflow: 'hidden',
                      gap: 0,
                      flexWrap: 'wrap'
                    }}
                  >
                      <input
                      aria-label="Search evaluations"
                        placeholder="Search by student name or company..."
                        value={evaluationSearch}
                        onChange={e => setEvaluationSearch(e.target.value)}
                      style={{
                        flex: 2,
                        padding: '10px 12px',
                        border: 'none',
                        outline: 'none',
                        fontSize: 15,
                        background: 'transparent',
                        borderRadius: '8px 0 0 8px',
                        height: 44,
                        minWidth: 180
                      }}
                      />
                      <select
                      aria-label="Filter by status"
                        value={evaluationStatus}
                        onChange={e => setEvaluationStatus(e.target.value)}
                      style={{
                        padding: '10px 12px',
                        border: 'none',
                        outline: 'none',
                        fontSize: 15,
                        background: 'transparent',
                        borderLeft: '1px solid #e2e8f0',
                        height: 44,
                        minWidth: 140,
                        cursor: 'pointer'
                      }}
                      >
                        <option value="">All Statuses</option>
                        <option value="Completed">Completed</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                      </select>
                      <select
                      aria-label="Filter by company"
                        value={evaluationCompany}
                        onChange={e => setEvaluationCompany(e.target.value)}
                      style={{
                        padding: '10px 12px',
                        border: 'none',
                        outline: 'none',
                        fontSize: 15,
                        background: 'transparent',
                        borderLeft: '1px solid #e2e8f0',
                        borderRadius: '0 8px 8px 0',
                        height: 44,
                        minWidth: 140,
                        cursor: 'pointer'
                      }}
                      >
                        <option value="">All Companies</option>
                        {evaluationCompanies.map(company => (
                          <option key={company} value={company}>{company}</option>
                        ))}
                      </select>
                    </div>

                  {/* Evaluations Cards Grid */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                    gap: 20
                  }}>
                    {filteredEvaluations.length === 0 ? (
                      <div style={{
                        textAlign: 'center',
                        padding: '48px 24px',
                        background: '#f8fafc',
                        borderRadius: 12,
                        border: '1px dashed #e2e8f0',
                        gridColumn: '1/-1'
                      }}>
                        <FaChartBar style={{ fontSize: 48, color: '#94a3b8', marginBottom: 16 }} />
                        <h3 style={{ fontSize: 18, fontWeight: 600, color: '#1e293b', marginBottom: 8 }}>No evaluations found</h3>
                        <p style={{ color: '#64748b', fontSize: 14, maxWidth: 400, margin: '0 auto' }}>
                          Try adjusting your search or filters to find what you're looking for.
                        </p>
                  </div>
                    ) : (
                      filteredEvaluations.map(evaluation => (
                        <div key={evaluation.id} style={{
                          background: '#fff',
                          borderRadius: 12,
                          padding: 20,
                          border: '1px solid #e2e8f0',
                          boxShadow: '0 2px 8px #2563eb11',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 12,
                          transition: 'box-shadow 0.2s',
                          position: 'relative'
                        }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                          <div>
                            <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb' }}>{evaluation.student}</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                              <FaBuilding style={{ color: '#64748b' }} />
                              <span style={{ color: '#1e293b', fontWeight: 500 }}>{evaluation.companyName}</span>
                            </div>
                          </div>
                            <span className={`scad-status-badge ${evaluation.status}`} style={{ fontSize: 13, padding: '4px 10px', borderRadius: 8 }}>{evaluation.status}</span>
                        </div>
                          <div style={{ margin: '6px 0' }}>
                            <div style={{ color: '#475569', fontSize: 15, marginBottom: 2 }}><FaUserGraduate style={{ marginRight: 6, color: '#64748b' }} /> {evaluation.major}</div>
                            <div style={{ color: '#475569', fontSize: 15, marginBottom: 2 }}><FaCalendarAlt style={{ marginRight: 6, color: '#64748b' }} /> {evaluation.startDate} to {evaluation.endDate}</div>
                            <div style={{ marginTop: 2, color: '#475569', fontSize: 15 }}><span style={{ color: '#64748b' }}>Supervisor:</span> {evaluation.supervisor}</div>
                          {evaluation.evaluationDetails && (
                              <div style={{ marginTop: 8, color: '#475569', fontSize: 15 }}><span style={{ color: '#64748b' }}>Overall Rating:</span> {evaluation.evaluationDetails.overallRating}</div>
                          )}
                        </div>
                        {(evaluation.status === 'Flagged' || evaluation.status === 'Rejected') && (
                            <div style={{ background: '#f8fafc', padding: 16, borderRadius: 8, border: '1px solid #e2e8f0' }}>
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
                                  padding: '12px',
                                  borderRadius: '6px',
                                  border: '1px solid #e2e8f0',
                                  fontSize: '14px',
                                  marginBottom: '12px',
                                  resize: 'vertical'
                                }}
                              />
                                <button 
                                  className="scad-tab-btn" 
                                style={{ 
                                  background: '#2563eb', 
                                  color: '#fff',
                                  width: '100%',
                                  padding: '10px',
                                  fontSize: 14,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  gap: 6
                                }}
                                  onClick={() => handleSubmitClarification(evaluation.id)}
                                >
                                <FaChartBar /> Submit Clarification
                                </button>
                          </div>
                        )}
                          <div style={{ display: 'flex', gap: '10px', marginTop: '10px', justifyContent: 'flex-end' }}>
                          <button 
                            className="scad-tab-btn" 
                              style={{
                                background: '#2563eb',
                                color: '#fff',
                                padding: '10px 20px',
                                borderRadius: 8,
                                fontWeight: 600,
                                fontSize: 15,
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 6
                              }}
                              aria-label={`View details for evaluation of ${evaluation.student} at ${evaluation.companyName}`}
                            onClick={() => setSelectedEvaluation(evaluation)}
                          >
                              <FaInfoCircle /> View Details
                          </button>
                          </div>
                        </div>
                      ))
                          )}
                        </div>

                  {/* Evaluation Details Modal */}
                  {selectedEvaluation && (
                    <div className="scad-modal-bg" onClick={() => setSelectedEvaluation(null)}>
                      <div className="scad-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: '800px', width: '90%' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
                          <FaChartBar style={{ fontSize: 32, color: '#2563eb', background: '#e0e7ff', borderRadius: 8, padding: 6 }} />
                          <div>
                            <h3 style={{ fontSize: 24, fontWeight: 700, color: '#1e293b', margin: 0 }}>Evaluation Details</h3>
                            <span className={`scad-status-badge ${selectedEvaluation.status}`} style={{ fontSize: 14, padding: '4px 12px', borderRadius: 6, marginTop: 8, display: 'inline-block' }}>{selectedEvaluation.status}</span>
                              </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
                          <div style={{ background: '#f8fafc', padding: 20, borderRadius: 12 }}>
                            <h4 style={{ color: '#2563eb', marginBottom: 16, fontSize: 16 }}>Evaluation Information</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                              <div>
                                <label style={{ color: '#64748b', fontSize: 14 }}>Student</label>
                                <p style={{ color: '#1e293b', margin: '4px 0 0' }}>{selectedEvaluation.student}</p>
                              </div>
                              <div>
                                <label style={{ color: '#64748b', fontSize: 14 }}>Major</label>
                                <p style={{ color: '#1e293b', margin: '4px 0 0' }}>{selectedEvaluation.major}</p>
                              </div>
                              <div>
                                <label style={{ color: '#64748b', fontSize: 14 }}>Company</label>
                                <p style={{ color: '#1e293b', margin: '4px 0 0' }}>{selectedEvaluation.companyName}</p>
                              </div>
                              <div>
                                <label style={{ color: '#64748b', fontSize: 14 }}>Supervisor</label>
                                <p style={{ color: '#1e293b', margin: '4px 0 0' }}>{selectedEvaluation.supervisor}</p>
                              </div>
                              <div>
                                <label style={{ color: '#64748b', fontSize: 14 }}>Duration</label>
                                <p style={{ color: '#1e293b', margin: '4px 0 0' }}>{selectedEvaluation.startDate} to {selectedEvaluation.endDate}</p>
                              </div>
                            </div>
                          </div>
                          {selectedEvaluation.evaluationDetails && (
                            <div style={{ background: '#f8fafc', padding: 20, borderRadius: 12 }}>
                              <h4 style={{ color: '#2563eb', marginBottom: 16, fontSize: 16 }}>Evaluation Metrics</h4>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                <div>
                                  <label style={{ color: '#64748b', fontSize: 14 }}>Technical Skills</label>
                                  <p style={{ color: '#1e293b', margin: '4px 0 0' }}>{selectedEvaluation.evaluationDetails.technicalSkills}</p>
                                </div>
                                <div>
                                  <label style={{ color: '#64748b', fontSize: 14 }}>Communication Skills</label>
                                  <p style={{ color: '#1e293b', margin: '4px 0 0' }}>{selectedEvaluation.evaluationDetails.communicationSkills}</p>
                                </div>
                                <div>
                                  <label style={{ color: '#64748b', fontSize: 14 }}>Problem Solving</label>
                                  <p style={{ color: '#1e293b', margin: '4px 0 0' }}>{selectedEvaluation.evaluationDetails.problemSolving}</p>
                                </div>
                                <div>
                                  <label style={{ color: '#64748b', fontSize: 14 }}>Teamwork</label>
                                  <p style={{ color: '#1e293b', margin: '4px 0 0' }}>{selectedEvaluation.evaluationDetails.teamwork}</p>
                                </div>
                                <div>
                                  <label style={{ color: '#64748b', fontSize: 14 }}>Attendance</label>
                                  <p style={{ color: '#1e293b', margin: '4px 0 0' }}>{selectedEvaluation.evaluationDetails.attendance}</p>
                                </div>
                                <div>
                                  <label style={{ color: '#64748b', fontSize: 14 }}>Overall Rating</label>
                                  <p style={{ color: '#1e293b', margin: '4px 0 0' }}>{selectedEvaluation.evaluationDetails.overallRating}</p>
                                </div>
                                <div>
                                  <label style={{ color: '#64748b', fontSize: 14 }}>Recommendations</label>
                                  <p style={{ color: '#1e293b', margin: '4px 0 0' }}>{selectedEvaluation.evaluationDetails.recommendations}</p>
                                </div>
                                <div>
                                  <label style={{ color: '#64748b', fontSize: 14 }}>Project Details</label>
                                  <p style={{ color: '#1e293b', margin: '4px 0 0' }}>{selectedEvaluation.evaluationDetails.projectDetails}</p>
                                </div>
                              </div>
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
                        <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                          <button 
                            className="scad-tab-btn"
                            style={{
                              padding: '10px 20px',
                              fontSize: 14,
                              background: '#f1f5f9',
                              color: '#1e293b'
                            }}
                            onClick={() => setSelectedEvaluation(null)}
                          >
                            Close
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
              {/* Cycle Tab */}
              {tab === 'cycle' && (
                <>
                  {/* Header and Description */}
                  <h2 style={{ fontSize: 24, fontWeight: 700, color: '#1e40af', marginBottom: 10 }}>Internship Cycle Management</h2>
                  <p style={{ color: '#64748b', fontSize: 15, marginBottom: 24, maxWidth: 600 }}>
                    Set the start and end dates for the current internship cycle. This will determine the period during which students can apply and participate in internships.
                  </p>
                  {/* Unified Cycle Input Card */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 18,
                      background: '#fff',
                      borderRadius: 12,
                      boxShadow: '0 2px 8px #2563eb11',
                      border: '1px solid #e2e8f0',
                      padding: '24px 32px',
                      marginBottom: 24,
                      maxWidth: 600,
                      width: '100%',
                      flexWrap: 'wrap'
                    }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1, minWidth: 160 }}>
                      <label htmlFor="cycleStart" style={{ fontWeight: 600, color: '#1e293b', fontSize: 15, marginBottom: 2 }}>Start Date</label>
                      <input id="cycleStart" aria-label="Cycle start date" className="explore-pill" type="date" value={cycleStart} onChange={e => setCycleStart(e.target.value)} style={{ fontSize: 15, padding: '10px 12px', borderRadius: 8, border: '1px solid #e2e8f0', background: '#f8fafc' }} />
                  </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1, minWidth: 160 }}>
                      <label htmlFor="cycleEnd" style={{ fontWeight: 600, color: '#1e293b', fontSize: 15, marginBottom: 2 }}>End Date</label>
                      <input id="cycleEnd" aria-label="Cycle end date" className="explore-pill" type="date" value={cycleEnd} onChange={e => setCycleEnd(e.target.value)} style={{ fontSize: 15, padding: '10px 12px', borderRadius: 8, border: '1px solid #e2e8f0', background: '#f8fafc' }} />
                    </div>
                    <button
                      className="scad-tab-btn"
                      style={{
                        background: '#2563eb',
                        color: '#fff',
                        fontWeight: 700,
                        fontSize: 16,
                        padding: '12px 28px',
                        borderRadius: 8,
                        marginTop: 24,
                        minWidth: 140,
                        alignSelf: 'flex-end',
                        boxShadow: '0 2px 8px #2563eb11'
                      }}
                      aria-label="Set internship cycle"
                      onClick={() => {
                        if (!cycleStart || !cycleEnd) {
                          addNotification('Please select both start and end dates.', 'error');
                          return;
                        }
                        if (cycleEnd < cycleStart) {
                          addNotification('End date cannot be before start date.', 'error');
                          return;
                        }
                        setCycleSet(true);
                        addNotification(`📢 Internship cycle set! Start: ${cycleStart} End: ${cycleEnd}`);
                      }}
                    >
                      <FaCheckCircle style={{ marginRight: 8 }} /> Set Cycle
                    </button>
                  </div>
                  {/* Success Message */}
                  {cycleSet && (
                    <div style={{ color: '#059669', fontWeight: 600, marginTop: 10, display: 'flex', alignItems: 'center', gap: 8, fontSize: 16 }}>
                      <FaCheckCircle style={{ color: '#059669' }} /> Internship cycle set from <strong>{cycleStart}</strong> to <strong>{cycleEnd}</strong>
                    </div>
                  )}
                </>
              )}
              {/* Statistics Tab */}
              {tab === 'statistics' && (
                <div style={{ padding: '24px' }}>
                  <h2 style={{ color: '#1e293b', marginBottom: '24px' }}>Statistics Dashboard</h2>
                  <button
                    className="scad-tab-btn"
                    style={{
                      background: '#059669',
                      color: '#fff',
                      fontWeight: 700,
                      fontSize: 16,
                      padding: '12px 28px',
                      borderRadius: 8,
                      marginBottom: 24,
                      minWidth: 180,
                      boxShadow: '0 2px 8px #2563eb11',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10
                    }}
                    onClick={handleDownloadStatisticsPDF}
                  >
                    <FaDownload style={{ marginRight: 8 }} /> Generate Report
                  </button>
                  
                  {/* Reports per Cycle */}
                  <div style={{ marginBottom: '32px' }}>
                    <h3 style={{ color: '#2563eb', marginBottom: '16px' }}>Reports per Cycle</h3>
                    <div style={{ 
                      display: 'grid', 
                      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                      gap: '16px' 
                    }}>
                      {statistics.reportsPerCycle.map(cycle => (
                        <div key={cycle.cycle} style={{
                          background: '#fff',
                          padding: '20px',
                          borderRadius: '12px',
                          border: '1px solid #e2e8f0',
                          boxShadow: '0 2px 8px #2563eb11'
                        }}>
                          <h4 style={{ color: '#1e293b', marginBottom: '12px' }}>Cycle {cycle.cycle}</h4>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <span style={{ color: '#64748b' }}>Accepted:</span>
                              <span style={{ color: '#059669', fontWeight: '600' }}>{cycle.accepted}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <span style={{ color: '#64748b' }}>Rejected:</span>
                              <span style={{ color: '#dc2626', fontWeight: '600' }}>{cycle.rejected}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <span style={{ color: '#64748b' }}>Flagged:</span>
                              <span style={{ color: '#d97706', fontWeight: '600' }}>{cycle.flagged}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Average Review Time */}
                  <div style={{ 
                    background: '#fff',
                    padding: '20px',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    marginBottom: '32px',
                    boxShadow: '0 2px 8px #2563eb11'
                  }}>
                    <h3 style={{ color: '#2563eb', marginBottom: '16px' }}>Average Review Time</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ 
                        fontSize: '32px',
                        fontWeight: '700',
                        color: '#2563eb'
                      }}>
                        {statistics.averageReviewTime}
                      </div>
                      <div style={{ color: '#64748b' }}>days</div>
                    </div>
                  </div>

                  {/* Top Courses and Companies */}
                  <div style={{ 
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                    gap: '24px',
                    marginBottom: '32px'
                  }}>
                    {/* Top Courses */}
                    <div style={{
                      background: '#fff',
                      padding: '20px',
                      borderRadius: '12px',
                      border: '1px solid #e2e8f0',
                      boxShadow: '0 2px 8px #2563eb11'
                    }}>
                      <h3 style={{ color: '#2563eb', marginBottom: '16px' }}>Most Used Courses</h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {statistics.topCourses.map((course, index) => (
                          <div key={index} style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '8px 12px',
                            background: '#f8fafc',
                            borderRadius: '8px'
                          }}>
                            <span style={{ color: '#1e293b' }}>{course.name}</span>
                            <span style={{ 
                              color: '#2563eb',
                              fontWeight: '600',
                              background: '#e0e7ff',
                              padding: '4px 12px',
                              borderRadius: '12px'
                            }}>
                              {course.count}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Top Rated Companies */}
                    <div style={{
                      background: '#fff',
                      padding: '20px',
                      borderRadius: '12px',
                      border: '1px solid #e2e8f0',
                      boxShadow: '0 2px 8px #2563eb11'
                    }}>
                      <h3 style={{ color: '#2563eb', marginBottom: '16px' }}>Top Rated Companies</h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {statistics.topRatedCompanies.map((company, index) => (
                          <div key={index} style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '8px 12px',
                            background: '#f8fafc',
                            borderRadius: '8px'
                          }}>
                            <div>
                              <div style={{ color: '#1e293b', fontWeight: '500' }}>{company.name}</div>
                              <div style={{ color: '#64748b', fontSize: '14px' }}>{company.count} internships</div>
                            </div>
                            <div style={{ 
                              color: '#059669',
                              fontWeight: '600',
                              background: '#dcfce7',
                              padding: '4px 12px',
                              borderRadius: '12px'
                            }}>
                              {company.rating}/5.0
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Top Companies by Count */}
                  <div style={{
                    background: '#fff',
                    padding: '20px',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 2px 8px #2563eb11'
                  }}>
                    <h3 style={{ color: '#2563eb', marginBottom: '16px' }}>Top Companies by Internship Count</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {statistics.topCompaniesByCount.map((company, index) => (
                        <div key={index} style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: '8px 12px',
                          background: '#f8fafc',
                          borderRadius: '8px'
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ 
                              width: '32px',
                              height: '32px',
                              background: '#e0e7ff',
                              borderRadius: '8px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#2563eb',
                              fontWeight: '600'
                            }}>
                              {index + 1}
                            </div>
                            <span style={{ color: '#1e293b', fontWeight: '500' }}>{company.name}</span>
                          </div>
                          <span style={{ 
                            color: '#2563eb',
                            fontWeight: '600',
                            background: '#e0e7ff',
                            padding: '4px 12px',
                            borderRadius: '12px'
                          }}>
                            {company.count} internships
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              {/* Appointments Tab */}
              {tab === 'appointments' && (
                <>
                  {/* Header and Description */}
                  <h2 style={{ fontSize: 24, fontWeight: 700, color: '#1e40af', marginBottom: 10 }}>Appointments with PRO Students</h2>
                  <p style={{ color: '#64748b', fontSize: 15, marginBottom: 24, maxWidth: 600 }}>
                    Manage and schedule appointments with students. Accept, reject, or start calls directly from this dashboard.
                  </p>
                  {/* Request Appointment Button */}
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 18 }}>
                    <button className="scad-tab-btn" style={{ background: '#2563eb', color: '#fff', fontSize: 16, fontWeight: 700, padding: '12px 28px', borderRadius: 8, boxShadow: '0 2px 8px #2563eb11' }} onClick={() => setShowAppointmentModal(true)}>
                      + Request Appointment
                    </button>
                  </div>
                  {/* Appointments List Grid */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                    gap: 20
                  }}>
                    {appointments.length === 0 ? (
                      <div style={{
                        textAlign: 'center',
                        padding: '48px 24px',
                        background: '#f8fafc',
                        borderRadius: 12,
                        border: '1px dashed #e2e8f0',
                        gridColumn: '1/-1'
                      }}>
                        <FaCalendarAlt style={{ fontSize: 48, color: '#94a3b8', marginBottom: 16 }} />
                        <h3 style={{ fontSize: 18, fontWeight: 600, color: '#1e293b', marginBottom: 8 }}>No appointments yet</h3>
                        <p style={{ color: '#64748b', fontSize: 14, maxWidth: 400, margin: '0 auto' }}>
                          Click "Request Appointment" to schedule a new meeting with a student.
                        </p>
                      </div>
                    ) : (
                      appointments.map(a => (
                        <div key={a.id} style={{
                          background: '#fff',
                          borderRadius: 12,
                          padding: 20,
                          border: '1px solid #e2e8f0',
                          boxShadow: '0 2px 8px #2563eb11',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 12,
                          position: 'relative'
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                            <FaUserGraduate style={{ fontSize: 24, color: '#2563eb', background: '#e0e7ff', borderRadius: 8, padding: 4 }} />
                            <div style={{ fontWeight: 700, fontSize: 17, color: '#1e293b' }}>{a.student}</div>
                            {isStudentOnline(a.student) ? <span style={{ color: '#059669', fontWeight: 600, fontSize: 14 }}>(Online)</span> : <span style={{ color: '#64748b', fontSize: 14 }}>(Offline)</span>}
                          </div>
                          <div style={{ color: '#475569', fontSize: 15 }}><FaCalendarAlt style={{ marginRight: 6, color: '#64748b' }} /> {a.date} <b style={{ margin: '0 8px' }}>|</b> {a.time}</div>
                          <div style={{ color: '#475569', fontSize: 15 }}><FaInfoCircle style={{ marginRight: 6, color: '#64748b' }} /> {a.reason}</div>
                          <div style={{ color: '#475569', fontSize: 15 }}><b>Status:</b> <span style={{ color: a.status === 'accepted' ? '#059669' : a.status === 'rejected' ? '#dc2626' : '#fbbf24', fontWeight: 600 }}>{a.status}</span></div>
                          <div style={{ color: '#475569', fontSize: 15 }}><b>SCAD Office:</b> <span style={{ color: '#059669', fontWeight: 600 }}>(Online)</span></div>
                          {/* Actions */}
                          <div style={{ display: 'flex', gap: 10, marginTop: 12, justifyContent: 'flex-end' }}>
                            {a.status === 'pending' && <button className="scad-tab-btn" style={{ background: '#059669', color: '#fff', fontWeight: 600, fontSize: 15 }} onClick={() => handleAcceptAppointment(a.id)}><FaCheckCircle style={{ marginRight: 6 }} />Accept</button>}
                            {a.status === 'pending' && <button className="scad-tab-btn" style={{ background: '#dc2626', color: '#fff', fontWeight: 600, fontSize: 15 }} onClick={() => handleRejectAppointment(a.id)}><FaTimesCircle style={{ marginRight: 6 }} />Reject</button>}
                            {a.status === 'accepted' && <button className="scad-tab-btn" style={{ background: a.online ? '#059669' : '#64748b', color: '#fff', fontWeight: 600, fontSize: 15 }} onClick={() => handleToggleOnline(a.id)}>{a.online ? 'You are Online' : 'Go Online for Call'}</button>}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  {/* Modals and Simulate Call Button remain unchanged */}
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
                <div style={{ background: '#fff', borderRadius: 20, padding: '30px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                    <h2 style={{ color: '#1e293b', fontSize: 24 }}>Workshops</h2>
                    <button
                      onClick={() => {
                        setSelectedWorkshop(null);
                        setShowWorkshopModal(true);
                      }}
                      style={{
                        background: '#2563eb',
                        color: '#fff',
                        padding: '12px 24px',
                        borderRadius: '8px',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        transition: 'all 0.2s'
                      }}
                    >
                      <FaPlus />
                      Create Workshop
                    </button>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
                    {workshops.map((workshop) => (
                      <div
                        key={workshop.id}
                        style={{
                          background: '#f8fafc',
                          padding: '20px',
                          borderRadius: '12px',
                          border: '1px solid #e2e8f0'
                        }}
                      >
                        <h3 style={{ color: '#1e293b', marginBottom: '12px' }}>{workshop.title}</h3>
                        <p style={{ color: '#475569', marginBottom: '8px' }}>{workshop.description}</p>
                        <div style={{ marginBottom: '12px' }}>
                          <p style={{ color: '#64748b', fontSize: '14px' }}>
                            <FaCalendarAlt style={{ marginRight: '8px' }} />
                            {workshop.startDate} to {workshop.endDate} at {workshop.startTime} - {workshop.endTime}
                          </p>
                          <p style={{ color: '#64748b', fontSize: '14px' }}>
                            <FaUser style={{ marginRight: '8px' }} />
                            {workshop.speaker}
                          </p>
                        </div>
                        <div style={{ marginBottom: '16px' }}>
                          <span
                            style={{
                              background: workshop.status === 'upcoming' ? '#fef3c7' : '#dcfce7',
                              color: workshop.status === 'upcoming' ? '#d97706' : '#16a34a',
                              padding: '4px 8px',
                              borderRadius: '999px',
                              fontSize: '12px',
                              fontWeight: '500'
                            }}
                          >
                            {workshop.status}
                          </span>
                          <span
                            style={{
                              background: workshop.type === 'live' ? '#dbeafe' : '#f3e8ff',
                              color: workshop.type === 'live' ? '#1e40af' : '#7e22ce',
                              padding: '4px 8px',
                              borderRadius: '999px',
                              fontSize: '12px',
                              fontWeight: '500',
                              marginLeft: '8px'
                            }}
                          >
                            {workshop.type}
                          </span>
                        </div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button
                            onClick={() => {
                              setSelectedWorkshop(workshop);
                              setShowWorkshopModal(true);
                            }}
                            style={{
                              background: '#2563eb',
                              color: '#fff',
                              padding: '8px 16px',
                              borderRadius: '8px',
                              border: 'none',
                              cursor: 'pointer',
                              flex: 1
                            }}
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => {
                              setWorkshops(workshops.filter(w => w.id !== workshop.id));
                              addNotification('Workshop deleted successfully', 'success');
                            }}
                            style={{
                              background: '#dc2626',
                              color: '#fff',
                              padding: '8px 16px',
                              borderRadius: '8px',
                              border: 'none',
                              cursor: 'pointer',
                              flex: 1
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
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
                animation: notification.animation,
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
        @keyframes fadeInOut {
          0% { opacity: 0; transform: translateX(100%); }
          10% { opacity: 1; transform: translateX(0); }
          80% { opacity: 1; transform: translateX(0); }
          100% { opacity: 0; transform: translateX(100%); }
        }
      `}</style>
      {incomingCall.isRinging && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000,
          animation: 'fadeIn 0.3s ease-in-out'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
            borderRadius: 24,
            padding: '40px',
            width: '90%',
            maxWidth: 400,
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            textAlign: 'center',
            color: '#fff',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Ringing animation */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '200px',
              height: '200px',
              borderRadius: '50%',
              border: '2px solid rgba(255,255,255,0.1)',
              animation: 'ring 1.5s infinite'
            }} />
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '150px',
              height: '150px',
              borderRadius: '50%',
              border: '2px solid rgba(255,255,255,0.2)',
              animation: 'ring 1.5s infinite 0.5s'
            }} />
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              border: '2px solid rgba(255,255,255,0.3)',
              animation: 'ring 1.5s infinite 1s'
            }} />

            {/* Caller info */}
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{
                width: 80,
                height: 80,
                borderRadius: '50%',
                background: '#2563eb',
                margin: '0 auto 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 32,
                color: '#fff',
                boxShadow: '0 4px 12px rgba(37,99,235,0.3)'
              }}>
                <FaUser />
              </div>
              <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>{incomingCall.caller}</h2>
              <p style={{ color: '#94a3b8', marginBottom: 32 }}>{incomingCall.reason}</p>
              
              {/* Call controls */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: 20 }}>
                <button
                  onClick={() => handleIncomingStudentCall(true)}
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: '50%',
                    background: '#16a34a',
                    border: 'none',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 24,
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(22,163,74,0.3)',
                    transition: 'transform 0.2s'
                  }}
                  onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                  <FaPhone />
                </button>
                <button
                  onClick={() => handleIncomingStudentCall(false)}
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: '50%',
                    background: '#dc2626',
                    border: 'none',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 24,
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(220,38,38,0.3)',
                    transition: 'transform 0.2s'
                  }}
                  onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                  <FaPhoneSlash />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Add the keyframes for animations */}
      <style>
        {`
          @keyframes ring {
            0% {
              transform: translate(-50%, -50%) scale(0.8);
              opacity: 0;
            }
            50% {
              opacity: 0.5;
            }
            100% {
              transform: translate(-50%, -50%) scale(1.5);
              opacity: 0;
            }
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
        `}
      </style>
      {showInternshipDetails && selectedInternship && (
        <div className="scad-modal-bg" onClick={() => setShowInternshipDetails(false)}>
          <div className="scad-modal" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ color: '#1e40af', fontSize: '24px', fontWeight: '600' }}>Internship Details</h2>
              <button 
                onClick={() => setShowInternshipDetails(false)}
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  fontSize: '20px', 
                  color: '#64748b',
                  cursor: 'pointer'
                }}
              >
                ×
              </button>
            </div>
            
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ color: '#1e293b', fontSize: '20px', fontWeight: '600', marginBottom: '8px' }}>
                {selectedInternship.title}
              </h3>
              <div style={{ color: '#475569', fontSize: '16px', marginBottom: '4px' }}>
                <FaBuilding style={{ marginRight: '8px' }} />
                {selectedInternship.companyName}
              </div>
            </div>

            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: '16px',
              marginBottom: '24px'
            }}>
              <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '8px' }}>
                <div style={{ color: '#64748b', fontSize: '14px', marginBottom: '4px' }}>Duration</div>
                <div style={{ color: '#1e293b', fontSize: '16px', fontWeight: '500' }}>
                  <FaCalendarAlt style={{ marginRight: '8px' }} />
                  {selectedInternship.duration}
                </div>
              </div>

              <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '8px' }}>
                <div style={{ color: '#64748b', fontSize: '14px', marginBottom: '4px' }}>Location</div>
                <div style={{ color: '#1e293b', fontSize: '16px', fontWeight: '500' }}>
                  <FaMapMarkerAlt style={{ marginRight: '8px' }} />
                  {selectedInternship.location}
                </div>
              </div>

              <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '8px' }}>
                <div style={{ color: '#64748b', fontSize: '14px', marginBottom: '4px' }}>Industry</div>
                <div style={{ color: '#1e293b', fontSize: '16px', fontWeight: '500' }}>
                  <FaBuilding style={{ marginRight: '8px' }} />
                  {selectedInternship.industry}
                </div>
              </div>

              <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '8px' }}>
                <div style={{ color: '#64748b', fontSize: '14px', marginBottom: '4px' }}>Compensation</div>
                <div style={{ color: '#1e293b', fontSize: '16px', fontWeight: '500' }}>
                  <FaMoneyBillWave style={{ marginRight: '8px' }} />
                  {selectedInternship.isPaid ? selectedInternship.salary : 'Unpaid'}
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ color: '#1e293b', fontSize: '18px', fontWeight: '600', marginBottom: '12px' }}>Description</h4>
              <p style={{ color: '#475569', fontSize: '16px', lineHeight: '1.6' }}>
                {selectedInternship.description}
              </p>
            </div>

            {selectedInternship.requiredSkills && (
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ color: '#1e293b', fontSize: '18px', fontWeight: '600', marginBottom: '12px' }}>Required Skills</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {selectedInternship.requiredSkills.map((skill, index) => (
                    <span 
                      key={index}
                      style={{
                        background: '#e0f2fe',
                        color: '#0369a1',
                        padding: '6px 12px',
                        borderRadius: '6px',
                        fontSize: '14px',
                        fontWeight: '500'
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button 
                className="scad-tab-btn"
                style={{
                  padding: '10px 20px',
                  fontSize: '14px',
                  background: '#f1f5f9',
                  color: '#1e293b'
                }}
                onClick={() => setShowInternshipDetails(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Evaluation Modal */}
      {showEvaluationModal && selectedReport && (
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
            background: 'white',
            padding: 24,
            borderRadius: 12,
            width: '80%',
            maxWidth: 800,
            maxHeight: '90vh',
            overflowY: 'auto',
            position: 'relative'
          }}>
            <button
              onClick={() => setShowEvaluationModal(false)}
              style={{
                position: 'absolute',
                top: 16,
                right: 16,
                background: 'none',
                border: 'none',
                fontSize: 20,
                cursor: 'pointer',
                color: '#64748b'
              }}
            >
              ×
            </button>
            
            <h3 style={{ color: '#1e293b', marginBottom: 24, fontSize: 20 }}>Internship Evaluation Report</h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
              {/* Student Information */}
              <div style={{ background: '#f8fafc', padding: 20, borderRadius: 12 }}>
                <h4 style={{ color: '#2563eb', marginBottom: 16, fontSize: 16 }}>Student Information</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div>
                    <span style={{ color: '#64748b', fontSize: 14 }}>Name:</span>
                    <p style={{ color: '#1e293b', marginTop: 4 }}>{selectedReport.student}</p>
                  </div>
                  <div>
                    <span style={{ color: '#64748b', fontSize: 14 }}>Major:</span>
                    <p style={{ color: '#1e293b', marginTop: 4 }}>{selectedReport.major}</p>
                  </div>
                </div>
              </div>

              {/* Company Information */}
              <div style={{ background: '#f8fafc', padding: 20, borderRadius: 12 }}>
                <h4 style={{ color: '#2563eb', marginBottom: 16, fontSize: 16 }}>Company Information</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div>
                    <span style={{ color: '#64748b', fontSize: 14 }}>Company Name:</span>
                    <p style={{ color: '#1e293b', marginTop: 4 }}>{selectedReport.companyName}</p>
                  </div>
                  <div>
                    <span style={{ color: '#64748b', fontSize: 14 }}>Supervisor:</span>
                    <p style={{ color: '#1e293b', marginTop: 4 }}>{selectedReport.supervisor}</p>
                  </div>
                </div>
              </div>

              {/* Internship Duration */}
              <div style={{ background: '#f8fafc', padding: 20, borderRadius: 12, gridColumn: '1 / -1' }}>
                <h4 style={{ color: '#2563eb', marginBottom: 16, fontSize: 16 }}>Internship Duration</h4>
                <div style={{ display: 'flex', gap: 24 }}>
                  <div>
                    <span style={{ color: '#64748b', fontSize: 14 }}>Start Date:</span>
                    <p style={{ color: '#1e293b', marginTop: 4 }}>{selectedReport.startDate}</p>
                  </div>
                  <div>
                    <span style={{ color: '#64748b', fontSize: 14 }}>End Date:</span>
                    <p style={{ color: '#1e293b', marginTop: 4 }}>{selectedReport.endDate}</p>
                  </div>
                </div>
              </div>

              {/* Report Status */}
              <div style={{ background: '#f8fafc', padding: 20, borderRadius: 12, gridColumn: '1 / -1' }}>
                <h4 style={{ color: '#2563eb', marginBottom: 16, fontSize: 16 }}>Report Status</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{
                    padding: '4px 12px',
                    borderRadius: 12,
                    fontSize: 14,
                    fontWeight: 500,
                    background: selectedReport.status === 'Accepted' ? '#dcfce7' : 
                              selectedReport.status === 'Pending' ? '#fef9c3' :
                              selectedReport.status === 'Flagged' ? '#fee2e2' : '#f1f5f9',
                    color: selectedReport.status === 'Accepted' ? '#059669' :
                          selectedReport.status === 'Pending' ? '#854d0e' :
                          selectedReport.status === 'Flagged' ? '#dc2626' : '#64748b'
                  }}>
                    {selectedReport.status}
                  </div>
                  {selectedReport.clarification && (
                    <p style={{ color: '#64748b', fontSize: 14, marginLeft: 8 }}>
                      {selectedReport.clarification}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Workshop Modal */}
      {showWorkshopModal && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000
          }}
          onClick={() => setShowWorkshopModal(false)}
        >
          <div
            style={{
              background: '#fff',
              padding: '24px',
              borderRadius: '12px',
              width: '90%',
              maxWidth: '600px',
              maxHeight: '90vh',
              overflow: 'auto'
            }}
            onClick={e => e.stopPropagation()}
          >
            <h3 style={{ color: '#1e293b', fontSize: '20px', marginBottom: '20px' }}>
              {selectedWorkshop ? 'Edit Workshop' : 'Create Workshop'}
            </h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              if (selectedWorkshop) {
                setWorkshops(workshops.map(w => w.id === selectedWorkshop.id ? { ...w, ...workshopForm } : w));
                addNotification('Workshop updated successfully', 'success');
              } else {
                setWorkshops([...workshops, { ...workshopForm, id: Date.now() }]);
                addNotification('Workshop created successfully', 'success');
              }
              setShowWorkshopModal(false);
              setSelectedWorkshop(null);
              setWorkshopForm({
                title: '',
                startDate: '',
                endDate: '',
                startTime: '',
                endTime: '',
                description: '',
                speaker: '',
                speakerBio: '',
                agenda: [''],
                type: 'live',
                status: 'upcoming',
                meetingLink: '',
                recordingUrl: null,
                startsIn: 30
              });
            }}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#475569' }}>Workshop Title</label>
                <input
                  type="text"
                  value={workshopForm.title}
                  onChange={e => setWorkshopForm(prev => ({ ...prev, title: e.target.value }))}
                  required
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0',
                    fontSize: '14px'
                  }}
                />
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#475569' }}>Description</label>
                <textarea
                  value={workshopForm.description}
                  onChange={e => setWorkshopForm(prev => ({ ...prev, description: e.target.value }))}
                  required
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0',
                    minHeight: '100px',
                    fontSize: '14px'
                  }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#475569' }}>Start Date</label>
                  <input
                    type="date"
                    value={workshopForm.startDate}
                    onChange={e => setWorkshopForm(prev => ({ ...prev, startDate: e.target.value }))}
                    required
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      border: '1px solid #e2e8f0',
                      fontSize: '14px'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#475569' }}>End Date</label>
                  <input
                    type="date"
                    value={workshopForm.endDate}
                    onChange={e => setWorkshopForm(prev => ({ ...prev, endDate: e.target.value }))}
                    required
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      border: '1px solid #e2e8f0',
                      fontSize: '14px'
                    }}
                  />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#475569' }}>Start Time</label>
                  <input
                    type="time"
                    value={workshopForm.startTime}
                    onChange={e => setWorkshopForm(prev => ({ ...prev, startTime: e.target.value }))}
                    required
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      border: '1px solid #e2e8f0',
                      fontSize: '14px'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#475569' }}>End Time</label>
                  <input
                    type="time"
                    value={workshopForm.endTime}
                    onChange={e => setWorkshopForm(prev => ({ ...prev, endTime: e.target.value }))}
                    required
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      border: '1px solid #e2e8f0',
                      fontSize: '14px'
                    }}
                  />
                </div>
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#475569' }}>Speaker Name</label>
                <input
                  type="text"
                  value={workshopForm.speaker}
                  onChange={e => setWorkshopForm(prev => ({ ...prev, speaker: e.target.value }))}
                  required
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0',
                    fontSize: '14px'
                  }}
                />
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#475569' }}>Speaker Bio</label>
                <textarea
                  value={workshopForm.speakerBio}
                  onChange={e => setWorkshopForm(prev => ({ ...prev, speakerBio: e.target.value }))}
                  required
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0',
                    minHeight: '80px',
                    fontSize: '14px'
                  }}
                />
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#475569' }}>Workshop Type</label>
                <select
                  value={workshopForm.type}
                  onChange={e => setWorkshopForm(prev => ({ ...prev, type: e.target.value }))}
                  required
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0',
                    fontSize: '14px'
                  }}
                >
                  <option value="live">Live</option>
                  <option value="recorded">Recorded</option>
                </select>
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#475569' }}>Meeting Link</label>
                <input
                  type="url"
                  value={workshopForm.meetingLink}
                  onChange={e => setWorkshopForm(prev => ({ ...prev, meetingLink: e.target.value }))}
                  required={workshopForm.type === 'live'}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0',
                    fontSize: '14px'
                  }}
                />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <label style={{ color: '#475569' }}>Agenda Items</label>
                  <button
                    type="button"
                    onClick={() => setWorkshopForm(prev => ({ ...prev, agenda: [...prev.agenda, ''] }))}
                    style={{
                      background: '#2563eb',
                      color: '#fff',
                      padding: '6px 12px',
                      borderRadius: '8px',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '14px'
                    }}
                  >
                    Add Item
                  </button>
                </div>
                {workshopForm.agenda.map((item, index) => (
                  <div key={index} style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                    <input
                      type="text"
                      value={item}
                      onChange={e => {
                        const newAgenda = [...workshopForm.agenda];
                        newAgenda[index] = e.target.value;
                        setWorkshopForm(prev => ({ ...prev, agenda: newAgenda }));
                      }}
                      required
                      placeholder={`Agenda item ${index + 1}`}
                      style={{
                        flex: 1,
                        padding: '8px 12px',
                        borderRadius: '8px',
                        border: '1px solid #e2e8f0',
                        fontSize: '14px'
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const newAgenda = workshopForm.agenda.filter((_, i) => i !== index);
                        setWorkshopForm(prev => ({ ...prev, agenda: newAgenda }));
                      }}
                      style={{
                        background: '#dc2626',
                        color: '#fff',
                        padding: '8px',
                        borderRadius: '8px',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '14px'
                      }}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => {
                    setShowWorkshopModal(false);
                    setSelectedWorkshop(null);
                    setWorkshopForm({
                      title: '',
                      startDate: '',
                      endDate: '',
                      startTime: '',
                      endTime: '',
                      description: '',
                      speaker: '',
                      speakerBio: '',
                      agenda: [''],
                      type: 'live',
                      status: 'upcoming',
                      meetingLink: '',
                      recordingUrl: null,
                      startsIn: 30
                    });
                  }}
                  style={{
                    padding: '10px 20px',
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0',
                    background: '#f8fafc',
                    color: '#475569',
                    cursor: 'pointer',
                    fontSize: '14px'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    padding: '10px 20px',
                    borderRadius: '8px',
                    border: 'none',
                    background: '#2563eb',
                    color: '#fff',
                    cursor: 'pointer',
                    fontSize: '14px'
                  }}
                >
                  {selectedWorkshop ? 'Update Workshop' : 'Create Workshop'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default SCADDashboard;
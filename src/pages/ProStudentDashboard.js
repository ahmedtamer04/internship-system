import React, { useState } from 'react';
import { FaUserGraduate, FaBriefcase, FaFileAlt, FaCalendarAlt, FaChartBar, FaCheckCircle, FaTimesCircle, FaEnvelope, FaDownload, FaInfoCircle, FaPlus, FaClock, FaBuilding, FaSearch, FaBookmark, FaHistory, FaGraduationCap, FaClipboardCheck, FaStar, FaAward, FaCertificate, FaLinkedin, FaGithub, FaLink, FaCrown, FaProjectDiagram, FaCalendarCheck, FaVideo, FaUsers } from 'react-icons/fa';
import scadLogo from '../assets/scad logo.png';
import NooreldeenImg from '../assets/Nooreldeen.png';

function ProStudentDashboard() {
  // Tabs
  const [tab, setTab] = useState('profile');

  // Dummy data
  const [studentInfo, setStudentInfo] = useState({
    name: 'Nooreldeen Amir',
    major: 'Media Engineering',
    semester: 6,
    email: 'ziad@guc.com',
    gpa: 3.8,
    avatar: NooreldeenImg,
    status: 'Active',
    graduationYear: 2025,
    skills: ['React', 'TypeScript', 'Node.js', 'Python', 'Machine Learning'],
    languages: ['English', 'Arabic', 'German'],
    linkedin: 'linkedin.com/in/ziadkhaled',
    github: 'github.com/ziadkhaled',
    jobInterests: 'Frontend Development, AI',
    internships: 'TechCorp (Frontend, 2023)',
    partTimeJobs: 'GUC Labs (Assistant, 2022)',
    activities: 'GUC Robotics Club',
    bio: 'Expected graduation in 2025. Passionate about technology and eager to gain real-world experience through internships.',
    statistics: {
      totalInternships: 2,
      certifications: 2,
      projects: 2,
      skills: 5,
      languages: 3
    }
  });

  const [internships, setInternships] = useState([
    { id: 1, company: 'TechCorp', title: 'Frontend Developer', duration: '3 months', status: 'Active', startDate: '2024-06-01', endDate: '2024-08-31', requirements: 'React, TypeScript, CSS', location: 'Cairo', type: 'On-site', supervisor: 'Dr. Ahmed Hassan', achievements: ['Developed responsive UI components', 'Implemented state management', 'Optimized performance'] },
    { id: 2, company: 'Orange Egypt', title: 'DevOps Intern', duration: '2 months', status: 'Completed', startDate: '2023-06-01', endDate: '2023-07-31', requirements: 'Docker, Kubernetes, AWS', location: 'Remote', type: 'Remote', supervisor: 'Dr. Ahmed Hassan', achievements: ['Set up CI/CD pipelines', 'Managed cloud infrastructure', 'Automated deployment processes'] }
  ]);

  const [certifications, setCertifications] = useState([
    { id: 1, name: 'AWS Certified Developer', issuer: 'Amazon Web Services', date: '2024-01-15', credentialId: 'AWS-123456', skills: ['Cloud Computing', 'AWS', 'DevOps'] },
    { id: 2, name: 'React Advanced Concepts', issuer: 'Meta', date: '2023-11-20', credentialId: 'META-789012', skills: ['React', 'JavaScript', 'Frontend Development'] }
  ]);

  const [projects, setProjects] = useState([
    { id: 1, name: 'E-Commerce Platform', description: 'Full-stack e-commerce platform with React and Node.js', technologies: ['React', 'Node.js', 'MongoDB', 'Express'], github: 'github.com/ziadkhaled/ecommerce', demo: 'ecommerce-demo.com' },
    { id: 2, name: 'AI Image Recognition', description: 'Machine learning model for image classification', technologies: ['Python', 'TensorFlow', 'OpenCV'], github: 'github.com/ziadkhaled/ai-vision', demo: 'ai-vision-demo.com' }
  ]);

  const [statistics] = useState({
    totalInternships: 2,
    completedInternships: 1,
    activeInternships: 1,
    certifications: 2,
    projects: 2,
    skills: 5,
    languages: 3
  });

  // State for modals and notifications
  const [showInternshipDetails, setShowInternshipDetails] = useState(null);
  const [showCertificationDetails, setShowCertificationDetails] = useState(null);
  const [showProjectDetails, setShowProjectDetails] = useState(null);
  const [notification, setNotification] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [editProfile, setEditProfile] = useState({ ...studentInfo });

  // Add state for appointments
  const [appointments, setAppointments] = useState([]);
  const [showAppointmentModal, setShowAppointmentModal] = useState(false);
  const [appointmentForm, setAppointmentForm] = useState({ date: '', time: '', reason: '' });

  // Add state for video call simulation
  const [videoCall, setVideoCall] = useState({
    incoming: false,
    inCall: false,
    videoEnabled: true,
    micMuted: false,
    screenShared: false,
    otherOnline: false,
    callEnded: false,
    notification: ''
  });

  // Add state for assessments
  const [assessments, setAssessments] = useState([
    {
      id: 1,
      title: 'Frontend Development Assessment',
      company: 'TechCorp',
      duration: 60,
      questions: 2,
      status: 'pending',
      dueDate: '2024-04-15',
      type: 'Technical',
      topics: ['React', 'JavaScript', 'CSS'],
      questionsData: [
        {
          id: 1,
          question: 'Which hook is used for managing state in a React function component?',
          options: ['useEffect', 'useState', 'useContext', 'useReducer'],
          answer: 1
        },
        {
          id: 2,
          question: 'What does CSS stand for?',
          options: ['Computer Style Sheets', 'Creative Style Sheets', 'Cascading Style Sheets', 'Colorful Style Sheets'],
          answer: 2
        }
      ]
    },
    {
      id: 2,
      title: 'Problem Solving Assessment',
      company: 'Orange Egypt',
      duration: 45,
      questions: 2,
      status: 'completed',
      score: 85,
      completedDate: '2024-03-20',
      type: 'Problem Solving',
      topics: ['Algorithms', 'Data Structures'],
      questionsData: [
        {
          id: 1,
          question: 'What is the time complexity of binary search?',
          options: ['O(n)', 'O(log n)', 'O(n^2)', 'O(1)'],
          answer: 1
        },
        {
          id: 2,
          question: 'Which data structure uses FIFO?',
          options: ['Stack', 'Queue', 'Tree', 'Graph'],
          answer: 1
        }
      ]
    }
  ]);

  // Assessment taking state
  const [takingAssessment, setTakingAssessment] = useState(null); // assessment object
  const [assessmentAnswers, setAssessmentAnswers] = useState({});
  const [assessmentSubmitted, setAssessmentSubmitted] = useState(false);
  const [assessmentScore, setAssessmentScore] = useState(null);

  // Add state for company views
  const [companyViews, setCompanyViews] = useState([
    {
      id: 1,
      company: 'TechCorp',
      date: '2024-04-01',
      time: '14:30',
      viewedSections: ['Profile', 'Internships', 'Projects'],
      interestedIn: 'Frontend Development'
    },
    {
      id: 2,
      company: 'Orange Egypt',
      date: '2024-03-28',
      time: '10:15',
      viewedSections: ['Profile', 'Certifications'],
      interestedIn: 'DevOps'
    }
  ]);

  // Calculate PRO badge eligibility
  const isProEligible = internships.some(i => {
    const startDate = new Date(i.startDate);
    const endDate = new Date(i.endDate);
    const monthsDiff = (endDate.getFullYear() - startDate.getFullYear()) * 12 + 
                      (endDate.getMonth() - startDate.getMonth());
    return monthsDiff >= 3;
  });

  // Add workshop notification state
  const [workshopNotifications, setWorkshopNotifications] = useState([
    {
      id: 1,
      workshopId: 1,
      type: 'reminder',
      message: 'Career Planning in Tech workshop starts in 30 minutes!',
      isRead: false
    }
  ]);

  // Enhanced workshop state
  const [workshops, setWorkshops] = useState([
    {
      id: 1,
      title: 'Career Planning in Tech',
      date: '2024-04-20',
      time: '14:00',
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
      date: '2024-04-15',
      time: '15:30',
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

  // Workshop state
  const [showWorkshopDetails, setShowWorkshopDetails] = useState(null);
  const [showWorkshopPlayer, setShowWorkshopPlayer] = useState(null);
  const [workshopNotes, setWorkshopNotes] = useState({});
  const [isPlaying, setIsPlaying] = useState(false);

  // Assessment score sharing state
  const [showScoreShareModal, setShowScoreShareModal] = useState(false);
  const [selectedAssessmentForShare, setSelectedAssessmentForShare] = useState(null);

  // Add missing state variables
  const [availableInternships] = useState([
    { id: 1, company: 'TechCorp', title: 'Frontend Developer', duration: '3 months', status: 'Open', startDate: '2024-06-01', endDate: '2024-08-31', requirements: 'React, TypeScript, CSS', location: 'Cairo', type: 'On-site' },
    { id: 2, company: 'Orange Egypt', title: 'DevOps Intern', duration: '2 months', status: 'Open', startDate: '2024-06-01', endDate: '2024-07-31', requirements: 'Docker, Kubernetes, AWS', location: 'Remote', type: 'Remote' },
    { id: 3, company: 'Siemens', title: 'Embedded Systems Intern', duration: '4 months', status: 'Open', startDate: '2024-06-01', endDate: '2024-09-30', requirements: 'C++, Embedded Systems, RTOS', location: 'Cairo', type: 'Hybrid' }
  ]);

  const [applications, setApplications] = useState([
    { id: 1, company: 'TechCorp', title: 'Frontend Developer', status: 'Applied', appliedDate: '2024-03-15', lastUpdate: '2024-03-15' },
    { id: 2, company: 'Orange Egypt', title: 'DevOps Intern', status: 'Interviewed', appliedDate: '2024-03-10', lastUpdate: '2024-03-20' },
    { id: 3, company: 'Siemens', title: 'Embedded Systems Intern', status: 'Accepted', appliedDate: '2024-02-01', lastUpdate: '2024-02-15' }
  ]);

  const [reports, setReports] = useState([
    { id: 1, company: 'Siemens', title: 'Embedded Systems Project', status: 'Submitted', submissionDate: '2024-02-25', details: 'Developed RTOS-based control system for industrial automation.' },
    { id: 2, company: 'TechCorp', title: 'Frontend Development Report', status: 'Draft', submissionDate: null, details: 'Building responsive UI components with React and TypeScript.' }
  ]);

  const [courses] = useState([
    { id: 1, name: 'Introduction to Programming' },
    { id: 2, name: 'Data Structures' },
    { id: 3, name: 'Algorithms' },
    { id: 4, name: 'Database Systems' },
    { id: 5, name: 'Web Development' },
    { id: 6, name: 'Software Engineering' },
    { id: 7, name: 'Computer Networks' },
    { id: 8, name: 'Operating Systems' },
    { id: 9, name: 'Artificial Intelligence' },
    { id: 10, name: 'Digital Signal Processing' }
  ]);

  const [selectedCourses, setSelectedCourses] = useState([]);

  const [studentNotifications, setStudentNotifications] = useState([
    { id: 1, message: 'A new internship cycle will begin soon. Get ready to apply!', date: '2024-06-01', read: false },
    { id: 2, message: 'The new internship cycle has started! Check out the latest opportunities.', date: '2024-06-10', read: false }
  ]);

  const [reportStatusNotifications, setReportStatusNotifications] = useState([]);
  const [reportAppeals, setReportAppeals] = useState([]);
  const [showAppealModal, setShowAppealModal] = useState(false);
  const [appealEdit, setAppealEdit] = useState(null);
  const [appealForm, setAppealForm] = useState({ message: '' });

  const [showApplyModal, setShowApplyModal] = useState(false);
  const [applyInternship, setApplyInternship] = useState(null);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [internshipSearch, setInternshipSearch] = useState('');
  const [internshipStatusFilter, setInternshipStatusFilter] = useState('all');
  const [internshipStartDate, setInternshipStartDate] = useState('');
  const [internshipEndDate, setInternshipEndDate] = useState('');

  // Add missing state for application details modal
  const [showApplicationDetails, setShowApplicationDetails] = useState(null);

  // Workshop handlers
  const handleRegisterWorkshop = (workshop) => {
    setWorkshops(prev => prev.map(w => 
      w.id === workshop.id ? { ...w, isRegistered: true } : w
    ));
    // Add registration notification
    setNotification(`Registered for workshop: ${workshop.title}`);
    // Schedule reminder notification
    const newNotification = {
      id: Date.now(),
      workshopId: workshop.id,
      type: 'reminder',
      message: `Reminder: ${workshop.title} workshop is scheduled for ${workshop.date} at ${workshop.time}`,
      isRead: false
    };
    setWorkshopNotifications(prev => [...prev, newNotification]);
  };

  const handleJoinWorkshop = (workshop) => {
    // Simulate joining workshop
    window.open(workshop.meetingLink, '_blank');
    setNotification(`Joining workshop: ${workshop.title}`);
  };

  const isWorkshopLive = (workshop) => {
    return workshop.type === 'live' && workshop.startsIn <= 0;
  };

  const getWorkshopStatus = (workshop) => {
    if (workshop.type === 'recorded') return 'Recorded';
    if (workshop.startsIn > 30) return `Starts in ${Math.floor(workshop.startsIn / 60)}h ${workshop.startsIn % 60}m`;
    if (workshop.startsIn > 0) return `Starting soon (${workshop.startsIn}m)`;
    if (workshop.startsIn === 0) return 'Live now!';
    return 'Ended';
  };

  const handlePlayRecording = (workshop) => {
    setShowWorkshopPlayer(workshop);
    setIsPlaying(true);
  };

  const handleTogglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSaveNotes = (workshopId, notes) => {
    setWorkshopNotes(prev => ({ ...prev, [workshopId]: notes }));
    setNotification('Notes saved successfully!');
  };

  const handleShareScore = (assessment) => {
    setSelectedAssessmentForShare(assessment);
    setShowScoreShareModal(true);
  };

  const handleConfirmShareScore = () => {
    setNotification(`Assessment score shared to your profile: ${selectedAssessmentForShare.title} - ${selectedAssessmentForShare.score}%`);
    setShowScoreShareModal(false);
    setSelectedAssessmentForShare(null);
  };

  // Add back the missing handlers
  const handleAddCertification = () => {
    setNotification('Add certification functionality will be implemented soon!');
  };

  const handleAddProject = () => {
    setNotification('Add project functionality will be implemented soon!');
  };

  const handleEditProfileChange = (e) => {
    const { name, value } = e.target;
    setEditProfile(f => ({ ...f, [name]: value }));
  };

  const handleEditProfileSave = (e) => {
    e.preventDefault();
    setStudentInfo({ ...editProfile });
    setShowEditProfile(false);
    setNotification('Profile updated!');
  };

  // Filtered data
  const filteredInternships = internships.filter(i =>
    (i.title.toLowerCase().includes(searchTerm.toLowerCase()) || i.company.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (statusFilter === '' || i.status === statusFilter) &&
    (typeFilter === '' || i.type === typeFilter)
  );

  const filteredCertifications = certifications.filter(c =>
    (c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.issuer.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (statusFilter === '' || c.status === statusFilter)
  );

  const filteredProjects = projects.filter(p =>
    (p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.description.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (typeFilter === '' || p.technologies.some(t => t.toLowerCase().includes(typeFilter.toLowerCase())))
  );

  const handleOpenAppointmentModal = () => {
    setAppointmentForm({ date: '', time: '', reason: '' });
    setShowAppointmentModal(true);
  };

  const handleAppointmentFormChange = (e) => {
    const { name, value } = e.target;
    setAppointmentForm(f => ({ ...f, [name]: value }));
  };

  const handleAppointmentFormSubmit = (e) => {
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
    setNotification('Appointment request submitted!');
  };

  const handleSimulateAccept = (id) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'accepted' } : a));
    setNotification('Your appointment was accepted!');
  };

  const handleSimulateReject = (id) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'rejected' } : a));
    setNotification('Your appointment was rejected.');
  };

  const handleSimulateOnline = (id) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, online: !a.online } : a));
  };

  const handleSimulateIncomingCall = () => {
    setVideoCall(vc => ({ ...vc, incoming: true, notification: 'Incoming call from SCAD Office!' }));
  };

  const handleAcceptCall = () => {
    setVideoCall(vc => ({ ...vc, incoming: false, inCall: true, notification: 'Call started.' }));
  };

  const handleRejectCall = () => {
    setVideoCall(vc => ({ ...vc, incoming: false, notification: 'Call rejected.' }));
  };

  const handleToggleVideo = () => {
    setVideoCall(vc => ({ ...vc, videoEnabled: !vc.videoEnabled }));
  };

  const handleToggleMic = () => {
    setVideoCall(vc => ({ ...vc, micMuted: !vc.micMuted }));
  };

  const handleToggleScreenShare = () => {
    setVideoCall(vc => ({ ...vc, screenShared: !vc.screenShared }));
  };

  const handleLeaveCall = () => {
    setVideoCall(vc => ({ ...vc, inCall: false, callEnded: true, notification: 'You left the call.' }));
  };

  const handleOtherLeaves = () => {
    setVideoCall(vc => ({ ...vc, inCall: false, callEnded: true, notification: 'SCAD Office left the call.' }));
  };

  const handleOtherOnline = () => {
    setVideoCall(vc => ({ ...vc, otherOnline: !vc.otherOnline, notification: vc.otherOnline ? 'SCAD Office went offline.' : 'SCAD Office is now online.' }));
  };

  // Start assessment handler
  const handleStartAssessment = (assessment) => {
    setTakingAssessment(assessment);
    setAssessmentAnswers({});
    setAssessmentSubmitted(false);
    setAssessmentScore(null);
  };

  // Answer change handler
  const handleAssessmentAnswerChange = (qid, idx) => {
    setAssessmentAnswers(a => ({ ...a, [qid]: idx }));
  };

  // Submit assessment handler
  const handleSubmitAssessment = () => {
    if (!takingAssessment) return;
    let correct = 0;
    takingAssessment.questionsData.forEach(q => {
      if (assessmentAnswers[q.id] === q.answer) correct++;
    });
    const score = Math.round((correct / takingAssessment.questionsData.length) * 100);
    setAssessmentScore(score);
    setAssessmentSubmitted(true);
    // Update assessment status in list
    setAssessments(prev => prev.map(a => a.id === takingAssessment.id ? { ...a, status: 'completed', score, completedDate: new Date().toISOString().slice(0,10) } : a));
  };

  // Close assessment modal
  const handleCloseAssessment = () => {
    setTakingAssessment(null);
    setAssessmentAnswers({});
    setAssessmentSubmitted(false);
    setAssessmentScore(null);
  };

  // Add missing handlers
  const handleCourseToggle = (courseId) => {
    setSelectedCourses(prev =>
      prev.includes(courseId) ? prev.filter(id => id !== courseId) : [...prev, courseId]
    );
  };

  const handleOpenAppealModal = (internship) => {
    const existing = reportAppeals.find(a => a.internshipId === internship.id);
    if (existing) {
      setAppealEdit(existing);
      setAppealForm({ message: existing.message });
    } else {
      setAppealEdit({ internshipId: internship.id, internship });
      setAppealForm({ message: '' });
    }
    setShowAppealModal(true);
  };

  const handleAppealFormChange = (e) => {
    setAppealForm({ message: e.target.value });
  };

  const handleAppealFormSubmit = (e) => {
    e.preventDefault();
    if (appealEdit && appealEdit.internshipId) {
      setReportAppeals(prev => {
        const exists = prev.find(a => a.internshipId === appealEdit.internshipId);
        if (exists) {
          return prev.map(a => a.internshipId === appealEdit.internshipId ? { ...a, ...appealForm } : a);
        } else {
          return [...prev, { internshipId: appealEdit.internshipId, ...appealForm, internship: appealEdit.internship }];
        }
      });
      setNotification('Appeal submitted!');
    }
    setShowAppealModal(false);
  };

  const handleOpenNotificationsTab = () => {
    setTab('notifications');
    setStudentNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleDownloadPDF = (type) => {
    setNotification(`${type} downloaded as PDF (simulated)!`);
  };

  // Filtered data for internships
  const currentInternships = applications.filter(a => ['Accepted', 'Current Intern'].includes(a.status) && (a.title.toLowerCase().includes(internshipSearch.toLowerCase()) || a.company.toLowerCase().includes(internshipSearch.toLowerCase())));
  const pastInternships = applications.filter(a => a.status === 'Internship Complete' && (a.title.toLowerCase().includes(internshipSearch.toLowerCase()) || a.company.toLowerCase().includes(internshipSearch.toLowerCase())));

  const filteredCurrentInternships = currentInternships.filter(a => {
    const statusMatch = internshipStatusFilter === 'all' || a.status === internshipStatusFilter;
    const startDateMatch = !internshipStartDate || new Date(a.appliedDate) >= new Date(internshipStartDate);
    const endDateMatch = !internshipEndDate || new Date(a.appliedDate) <= new Date(internshipEndDate);
    return statusMatch && startDateMatch && endDateMatch;
  });

  const filteredPastInternships = pastInternships.filter(a => {
    const statusMatch = internshipStatusFilter === 'all' || a.status === internshipStatusFilter;
    const startDateMatch = !internshipStartDate || new Date(a.appliedDate) >= new Date(internshipStartDate);
    const endDateMatch = !internshipEndDate || new Date(a.appliedDate) <= new Date(internshipEndDate);
    return statusMatch && startDateMatch && endDateMatch;
  });

  // Add state for company evaluations
  const [evaluations, setEvaluations] = useState([]);
  const [showEvalModal, setShowEvalModal] = useState(false);
  const [evalEdit, setEvalEdit] = useState(null);
  const [evalForm, setEvalForm] = useState({ rating: '', comments: '', recommend: 'yes' });

  // Add state for internship reports CRUD
  const [internshipReports, setInternshipReports] = useState([]);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportForm, setReportForm] = useState({ title: '', intro: '', body: '', finalized: false });
  const [showFinalizedReport, setShowFinalizedReport] = useState(null);

  // Add state for suggested companies
  const suggestedCompanies = [
    { id: 1, name: 'TechCorp', industry: 'Software', logo: '🖥️', reason: 'Popular for Media Engineering students' },
    { id: 2, name: 'Orange Egypt', industry: 'Telecommunications', logo: '📡', reason: 'Top telecom internships' },
    { id: 3, name: 'Siemens', industry: 'Engineering', logo: '🏭', reason: 'Great for engineering majors' },
  ];

  // Add handlers for new functionality
  const handleReportFormSubmit = (e) => {
    e.preventDefault();
    if (evalEdit && evalEdit.internId) {
      setInternshipReports(prev => {
        const exists = prev.find(r => r.internshipId === evalEdit.internId);
        if (exists) {
          return prev.map(r => r.internshipId === evalEdit.internId ? { ...r, ...reportForm } : r);
        } else {
          return [...prev, { internshipId: evalEdit.internId, ...reportForm, internship: evalEdit.internship }];
        }
      });
    }
    setShowReportModal(false);
  };

  return (
    <div style={{ 
      minHeight: '100vh',
      width: '100vw',
      display: 'flex',
      background: 'linear-gradient(120deg, #1e3a8a 0%, #2563eb 50%, #7c3aed 100%)',
      fontFamily: 'Segoe UI, Arial, sans-serif',
      padding: '20px'
    }}>
      {/* Left Side: Student Info */}
      <div style={{ 
        flex: '0 0 400px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        padding: '40px'
      }}>
        <div style={{ position: 'relative' }}>
          <img 
            src={studentInfo.avatar} 
            alt={studentInfo.name} 
            style={{ 
              width: 180, 
              height: 180, 
              borderRadius: '50%', 
              border: '4px solid #fff',
              objectFit: 'cover',
              marginBottom: 32
            }} 
          />
          <div style={{
            position: 'absolute',
            top: -10,
            right: -10,
            background: 'linear-gradient(45deg, #f59e0b, #f97316)',
            borderRadius: '50%',
            width: 40,
            height: 40,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(245, 158, 11, 0.5)',
            border: '2px solid #fff'
          }}>
            <FaCrown style={{ fontSize: 20, color: '#fff' }} />
          </div>
        </div>
        <span style={{ 
          fontWeight: 800, 
          fontSize: 38, 
          letterSpacing: 1.2, 
          textShadow: '0 2px 8px #7c3aed55', 
          marginBottom: 14,
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          {studentInfo.name}
        </span>
        <span style={{ 
          fontSize: 19, 
          fontWeight: 600, 
          color: '#e0e7ff', 
          textShadow: '0 2px 8px #1e3a8a55', 
          marginBottom: 22 
        }}>
          {studentInfo.major} • Semester {studentInfo.semester} • GPA {studentInfo.gpa}
        </span>
        <div style={{ 
          maxWidth: 450, 
          color: '#e0e7ff', 
          fontSize: 16, 
          textAlign: 'center', 
          lineHeight: 1.7, 
          background: 'rgba(30,58,138,0.18)', 
          borderRadius: 12, 
          padding: '20px 22px', 
          marginBottom: 24 
        }}>
          {studentInfo.bio}
        </div>
        <div style={{ width: '100%', textAlign: 'left', fontSize: 15, color: '#e0e7ff' }}>
          <p><strong>Job Interests:</strong> {studentInfo.jobInterests}</p>
          <p><strong>Internships:</strong> {studentInfo.internships}</p>
          <p><strong>Part-time Jobs:</strong> {studentInfo.partTimeJobs}</p>
          <p><strong>Activities:</strong> {studentInfo.activities}</p>
        </div>
        <button 
          style={{
            marginTop: 24,
            padding: '12px 24px',
            background: 'rgba(255,255,255,0.1)',
            border: '2px solid rgba(255,255,255,0.2)',
            borderRadius: 8,
            color: '#fff',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.2s',
            ':hover': {
              background: 'rgba(255,255,255,0.2)',
              transform: 'translateY(-2px)'
            }
          }}
          onClick={() => { setEditProfile({ ...studentInfo }); setShowEditProfile(true); }}
        >
          Edit Profile
        </button>
      </div>

      {/* Right Side: Dashboard Content */}
      <div style={{ 
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        padding: '40px',
        maxWidth: '1200px',
        margin: '0 auto',
        width: '100%',
        overflowY: 'auto',
        maxHeight: 'calc(100vh - 40px)'
      }}>
        {/* Navigation Tabs */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          background: '#fff',
          borderRadius: 20,
          padding: '20px 30px',
          marginBottom: 30,
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}>
          {[
            { icon: FaUserGraduate, label: 'Profile', id: 'profile' },
            { icon: FaBriefcase, label: 'Internships', id: 'internships' },
            { icon: FaFileAlt, label: 'Reports', id: 'reports' },
            { icon: FaGraduationCap, label: 'Courses', id: 'courses' },
            { icon: FaCertificate, label: 'Certifications', id: 'certifications' },
            { icon: FaProjectDiagram, label: 'Projects', id: 'projects' },
            { icon: FaCalendarCheck, label: 'Appointments', id: 'appointments' },
            { icon: FaVideo, label: 'Video Call', id: 'video-call' },
            { icon: FaClipboardCheck, label: 'Assessments', id: 'assessments' },
            { icon: FaUsers, label: 'Workshops', id: 'workshops' },
            { icon: FaBriefcase, label: 'Company Views', id: 'company-views' },
            { icon: FaEnvelope, label: 'Notifications', id: 'notifications' },
            { icon: FaBuilding, label: 'Suggested Companies', id: 'suggested' },
            { icon: FaSearch, label: 'Find Internships', id: 'find-internships' },
            { icon: FaBookmark, label: 'My Applications', id: 'applications' },
            { icon: FaChartBar, label: 'Statistics', id: 'statistics' },
            { icon: FaHistory, label: 'My Internships', id: 'myinternships' }
          ].map(({ icon: Icon, label, id }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              style={{
                background: tab === id ? '#2563eb' : 'transparent',
                color: tab === id ? '#fff' : '#1e293b',
                border: 'none',
                padding: '8px 16px',
                borderRadius: 8,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                transition: 'all 0.2s'
              }}
            >
              <Icon />
              {label}
            </button>
          ))}
        </div>

        {/* Content based on selected tab */}
        {tab === 'profile' && (
          <div style={{
            background: '#fff',
            borderRadius: 20,
            padding: '30px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{ marginBottom: 24, color: '#1e293b', fontSize: 24 }}>Professional Profile</h2>
            
            {/* Skills */}
            <div style={{ marginBottom: 24 }}>
              <h3 style={{ marginBottom: 12, color: '#475569' }}>Skills</h3>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {studentInfo.skills.map((skill, index) => (
                  <span key={index} style={{
                    background: '#e0e7ff',
                    color: '#2563eb',
                    padding: '6px 12px',
                    borderRadius: 999,
                    fontSize: 14,
                    fontWeight: 500
                  }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div style={{ marginBottom: 24 }}>
              <h3 style={{ marginBottom: 12, color: '#475569' }}>Languages</h3>
              <div style={{ display: 'flex', gap: 8 }}>
                {studentInfo.languages.map((language, index) => (
                  <span key={index} style={{
                    background: '#e0e7ff',
                    color: '#2563eb',
                    padding: '6px 12px',
                    borderRadius: 999,
                    fontSize: 14,
                    fontWeight: 500
                  }}>
                    {language}
                  </span>
                ))}
              </div>
            </div>

            {/* Contact Information */}
            <div style={{ marginBottom: 24 }}>
              <h3 style={{ marginBottom: 12, color: '#475569' }}>Contact Information</h3>
              <p style={{ color: '#475569' }}>
                <strong>Email:</strong> {studentInfo.email}
              </p>
            </div>

            {/* Statistics */}
            <div>
              <h3 style={{ marginBottom: 12, color: '#475569' }}>Statistics</h3>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: 16 
              }}>
                {Object.entries(studentInfo.statistics).map(([key, value]) => (
                  <div key={key} style={{
                    background: '#f8fafc',
                    padding: '16px',
                    borderRadius: 12,
                    textAlign: 'center'
                  }}>
                    <div style={{ color: '#2563eb', fontWeight: 700, fontSize: 24 }}>{value}</div>
                    <div style={{ color: '#475569', fontSize: 14, textTransform: 'capitalize' }}>
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'internships' && (
          <div style={{
            background: '#fff',
            borderRadius: 20,
            padding: '30px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{ marginBottom: 24, color: '#1e293b', fontSize: 24 }}>Internships</h2>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              {internships.map((internship) => (
                <div key={internship.id} style={{
                  background: '#f8fafc',
                  padding: '20px',
                  borderRadius: 12,
                  flex: '1 1 300px',
                  border: '1px solid #e2e8f0'
                }}>
                  <h3 style={{ color: '#1e293b', marginBottom: 12 }}>{internship.title}</h3>
                  <p style={{ color: '#475569', marginBottom: 8 }}>{internship.company}</p>
                  <p style={{ color: '#64748b', fontSize: 14 }}>{internship.duration}</p>
                  <div style={{ marginTop: 12 }}>
                    <span style={{
                      background: internship.status === 'Active' ? '#dcfce7' : '#f1f5f9',
                      color: internship.status === 'Active' ? '#16a34a' : '#64748b',
                      padding: '4px 8px',
                      borderRadius: 999,
                      fontSize: 12,
                      fontWeight: 500
                    }}>
                      {internship.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'certifications' && (
          <div style={{
            background: '#fff',
            borderRadius: 20,
            padding: '30px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{ marginBottom: 24, color: '#1e293b', fontSize: 24 }}>Certifications</h2>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              {certifications.map((cert) => (
                <div key={cert.id} style={{
                  background: '#f8fafc',
                  padding: '20px',
                  borderRadius: 12,
                  flex: '1 1 300px',
                  border: '1px solid #e2e8f0'
                }}>
                  <h3 style={{ color: '#1e293b', marginBottom: 12 }}>{cert.name}</h3>
                  <p style={{ color: '#475569', marginBottom: 8 }}>{cert.issuer}</p>
                  <p style={{ color: '#64748b', fontSize: 14 }}>Issued: {cert.date}</p>
                  <div style={{ marginTop: 12, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {cert.skills.map((skill, index) => (
                      <span key={index} style={{
                        background: '#e0e7ff',
                        color: '#2563eb',
                        padding: '4px 8px',
                        borderRadius: 999,
                        fontSize: 12,
                        fontWeight: 500
                      }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'projects' && (
          <div style={{
            background: '#fff',
            borderRadius: 20,
            padding: '30px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{ marginBottom: 24, color: '#1e293b', fontSize: 24 }}>Projects</h2>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              {projects.map((project) => (
                <div key={project.id} style={{
                  background: '#f8fafc',
                  padding: '20px',
                  borderRadius: 12,
                  flex: '1 1 300px',
                  border: '1px solid #e2e8f0'
                }}>
                  <h3 style={{ color: '#1e293b', marginBottom: 12 }}>{project.name}</h3>
                  <p style={{ color: '#475569', marginBottom: 12 }}>{project.description}</p>
                  <div style={{ marginBottom: 12, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {project.technologies.map((tech, index) => (
                      <span key={index} style={{
                        background: '#e0e7ff',
                        color: '#2563eb',
                        padding: '4px 8px',
                        borderRadius: 999,
                        fontSize: 12,
                        fontWeight: 500
                      }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <a href={project.github} target="_blank" rel="noopener noreferrer" style={{
                      color: '#2563eb',
                      textDecoration: 'none',
                      fontSize: 14,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4
                    }}>
                      <FaGithub /> GitHub
                    </a>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" style={{
                      color: '#2563eb',
                      textDecoration: 'none',
                      fontSize: 14,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4
                    }}>
                      <FaLink /> Demo
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'appointments' && (
          <div style={{
            background: '#fff',
            borderRadius: 20,
            padding: '30px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ color: '#1e293b', fontSize: 24 }}>Appointments</h2>
              <button
                onClick={handleOpenAppointmentModal}
                style={{
                  background: '#2563eb',
                  color: '#fff',
                  padding: '8px 16px',
                  borderRadius: 8,
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8
                }}
              >
                <FaPlus /> New Appointment
              </button>
            </div>
            {appointments.length === 0 ? (
              <p style={{ color: '#64748b', textAlign: 'center' }}>No appointments scheduled</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {appointments.map((appointment) => (
                  <div key={appointment.id} style={{
                    background: '#f8fafc',
                    padding: '20px',
                    borderRadius: 12,
                    border: '1px solid #e2e8f0'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <p style={{ color: '#1e293b', fontWeight: 500 }}>Date: {appointment.date}</p>
                        <p style={{ color: '#475569' }}>Time: {appointment.time}</p>
                        <p style={{ color: '#64748b', fontSize: 14 }}>Reason: {appointment.reason}</p>
                      </div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <span style={{
                          background: appointment.status === 'pending' ? '#fef3c7' : 
                                    appointment.status === 'accepted' ? '#dcfce7' : '#fee2e2',
                          color: appointment.status === 'pending' ? '#d97706' :
                                appointment.status === 'accepted' ? '#16a34a' : '#dc2626',
                          padding: '4px 8px',
                          borderRadius: 999,
                          fontSize: 12,
                          fontWeight: 500
                        }}>
                          {appointment.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'video-call' && (
          <div style={{
            background: '#fff',
            borderRadius: 20,
            padding: '30px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{ marginBottom: 24, color: '#1e293b', fontSize: 24 }}>Video Call</h2>
            <div style={{
              background: '#f8fafc',
              padding: '20px',
              borderRadius: 12,
              border: '1px solid #e2e8f0',
              textAlign: 'center'
            }}>
              {videoCall.inCall ? (
                <div>
                  <div style={{ marginBottom: 16 }}>
                    <p style={{ color: '#1e293b', fontSize: 18 }}>In call with SCAD Office</p>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 16 }}>
                    <button
                      onClick={handleToggleVideo}
                      style={{
                        background: videoCall.videoEnabled ? '#dc2626' : '#16a34a',
                        color: '#fff',
                        padding: '8px 16px',
                        borderRadius: 8,
                        border: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      {videoCall.videoEnabled ? 'Turn Off Video' : 'Turn On Video'}
                    </button>
                    <button
                      onClick={handleToggleMic}
                      style={{
                        background: videoCall.micMuted ? '#dc2626' : '#16a34a',
                        color: '#fff',
                        padding: '8px 16px',
                        borderRadius: 8,
                        border: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      {videoCall.micMuted ? 'Unmute' : 'Mute'}
                    </button>
                    <button
                      onClick={handleLeaveCall}
                      style={{
                        background: '#dc2626',
                        color: '#fff',
                        padding: '8px 16px',
                        borderRadius: 8,
                        border: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      End Call
                    </button>
                  </div>
                </div>
              ) : videoCall.incoming ? (
                <div>
                  <p style={{ color: '#1e293b', fontSize: 18, marginBottom: 16 }}>Incoming call from SCAD Office</p>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 16 }}>
                    <button
                      onClick={handleAcceptCall}
                      style={{
                        background: '#16a34a',
                        color: '#fff',
                        padding: '8px 16px',
                        borderRadius: 8,
                        border: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      Accept
                    </button>
                    <button
                      onClick={handleRejectCall}
                      style={{
                        background: '#dc2626',
                        color: '#fff',
                        padding: '8px 16px',
                        borderRadius: 8,
                        border: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <p style={{ color: '#64748b' }}>No active call</p>
                  <button
                    onClick={handleSimulateIncomingCall}
                    style={{
                      background: '#2563eb',
                      color: '#fff',
                      padding: '8px 16px',
                      borderRadius: 8,
                      border: 'none',
                      cursor: 'pointer',
                      marginTop: 16
                    }}
                  >
                    Simulate Incoming Call
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {tab === 'assessments' && (
          <div style={{
            background: '#fff',
            borderRadius: 20,
            padding: '30px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{ marginBottom: 24, color: '#1e293b', fontSize: 24 }}>Assessments</h2>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              {assessments.map((assessment) => (
                <div key={assessment.id} style={{
                  background: '#f8fafc',
                  padding: '20px',
                  borderRadius: 12,
                  flex: '1 1 300px',
                  border: '1px solid #e2e8f0'
                }}>
                  <h3 style={{ color: '#1e293b', marginBottom: 12 }}>{assessment.title}</h3>
                  <p style={{ color: '#475569', marginBottom: 8 }}>{assessment.company}</p>
                  <p style={{ color: '#64748b', fontSize: 14 }}>Duration: {assessment.duration} minutes</p>
                  <div style={{ marginTop: 12 }}>
                    <span style={{
                      background: assessment.status === 'pending' ? '#fef3c7' : '#dcfce7',
                      color: assessment.status === 'pending' ? '#d97706' : '#16a34a',
                      padding: '4px 8px',
                      borderRadius: 999,
                      fontSize: 12,
                      fontWeight: 500
                    }}>
                      {assessment.status}
                    </span>
                  </div>
                  {assessment.status === 'pending' && (
                    <button
                      onClick={() => handleStartAssessment(assessment)}
                      style={{
                        background: '#2563eb',
                        color: '#fff',
                        padding: '8px 16px',
                        borderRadius: 8,
                        border: 'none',
                        cursor: 'pointer',
                        marginTop: 16,
                        width: '100%'
                      }}
                    >
                      Start Assessment
                    </button>
                  )}
                  {assessment.status === 'completed' && (
                    <div style={{ marginTop: 16 }}>
                      <p style={{ color: '#1e293b', fontWeight: 500 }}>Score: {assessment.score}%</p>
                      <p style={{ color: '#64748b', fontSize: 14 }}>Completed: {assessment.completedDate}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'workshops' && (
          <div style={{
            background: '#fff',
            borderRadius: 20,
            padding: '30px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{ marginBottom: 24, color: '#1e293b', fontSize: 24 }}>Workshops</h2>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              {workshops.map((workshop) => (
                <div key={workshop.id} style={{
                  background: '#f8fafc',
                  padding: '20px',
                  borderRadius: 12,
                  flex: '1 1 300px',
                  border: '1px solid #e2e8f0'
                }}>
                  <h3 style={{ color: '#1e293b', marginBottom: 12 }}>{workshop.title}</h3>
                  <p style={{ color: '#475569', marginBottom: 8 }}>{workshop.description}</p>
                  <p style={{ color: '#64748b', fontSize: 14 }}>Date: {workshop.date}</p>
                  <p style={{ color: '#64748b', fontSize: 14 }}>Time: {workshop.time}</p>
                  <div style={{ marginTop: 12 }}>
                    <span style={{
                      background: workshop.status === 'upcoming' ? '#fef3c7' : '#dcfce7',
                      color: workshop.status === 'upcoming' ? '#d97706' : '#16a34a',
                      padding: '4px 8px',
                      borderRadius: 999,
                      fontSize: 12,
                      fontWeight: 500
                    }}>
                      {workshop.status}
                    </span>
                  </div>
                  {workshop.type === 'live' && workshop.status === 'upcoming' && !workshop.isRegistered && (
                    <button
                      onClick={() => handleRegisterWorkshop(workshop)}
                      style={{
                        background: '#2563eb',
                        color: '#fff',
                        padding: '8px 16px',
                        borderRadius: 8,
                        border: 'none',
                        cursor: 'pointer',
                        marginTop: 16,
                        width: '100%'
                      }}
                    >
                      Register
                    </button>
                  )}
                  {workshop.type === 'live' && workshop.status === 'upcoming' && workshop.isRegistered && (
                    <button
                      onClick={() => handleJoinWorkshop(workshop)}
                      style={{
                        background: '#16a34a',
                        color: '#fff',
                        padding: '8px 16px',
                        borderRadius: 8,
                        border: 'none',
                        cursor: 'pointer',
                        marginTop: 16,
                        width: '100%'
                      }}
                    >
                      Join Workshop
                    </button>
                  )}
                  {workshop.type === 'recorded' && (
                    <button
                      onClick={() => handlePlayRecording(workshop)}
                      style={{
                        background: '#2563eb',
                        color: '#fff',
                        padding: '8px 16px',
                        borderRadius: 8,
                        border: 'none',
                        cursor: 'pointer',
                        marginTop: 16,
                        width: '100%'
                      }}
                    >
                      Watch Recording
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'company-views' && (
          <div style={{
            background: '#fff',
            borderRadius: 20,
            padding: '30px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{ marginBottom: 24, color: '#1e293b', fontSize: 24 }}>Company Views</h2>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              {companyViews.map((view) => (
                <div key={view.id} style={{
                  background: '#f8fafc',
                  padding: '20px',
                  borderRadius: 12,
                  flex: '1 1 300px',
                  border: '1px solid #e2e8f0'
                }}>
                  <h3 style={{ color: '#1e293b', marginBottom: 12 }}>{view.company}</h3>
                  <p style={{ color: '#475569', marginBottom: 8 }}>Date: {view.date}</p>
                  <p style={{ color: '#64748b', fontSize: 14 }}>Time: {view.time}</p>
                  <div style={{ marginTop: 12 }}>
                    <p style={{ color: '#1e293b', fontSize: 14, fontWeight: 500 }}>Viewed Sections:</p>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
                      {view.viewedSections.map((section, index) => (
                        <span key={index} style={{
                          background: '#e0e7ff',
                          color: '#2563eb',
                          padding: '4px 8px',
                          borderRadius: 999,
                          fontSize: 12,
                          fontWeight: 500
                        }}>
                          {section}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div style={{ marginTop: 12 }}>
                    <p style={{ color: '#1e293b', fontSize: 14, fontWeight: 500 }}>Interested In:</p>
                    <p style={{ color: '#64748b', fontSize: 14 }}>{view.interestedIn}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'reports' && (
          <div style={{
            background: '#fff',
            borderRadius: 20,
            padding: '30px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ color: '#1e293b', fontSize: 24 }}>My Reports</h2>
              <button
                onClick={() => handleDownloadPDF('reports')}
                style={{
                  background: '#2563eb',
                  color: '#fff',
                  padding: '8px 16px',
                  borderRadius: 8,
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8
                }}
              >
                <FaDownload /> Download All Reports
              </button>
            </div>

            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              {reports.map((report) => (
                <div key={report.id} style={{
                  background: '#f8fafc',
                  padding: '20px',
                  borderRadius: 12,
                  flex: '1 1 300px',
                  border: '1px solid #e2e8f0'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 12 }}>
                    <div>
                      <h3 style={{ color: '#1e293b', marginBottom: 8 }}>{report.title}</h3>
                      <p style={{ color: '#475569' }}>{report.company}</p>
                    </div>
                    <span style={{
                      background: report.status === 'Submitted' ? '#dcfce7' : 
                                report.status === 'Draft' ? '#fef3c7' : '#fee2e2',
                      color: report.status === 'Submitted' ? '#16a34a' :
                            report.status === 'Draft' ? '#d97706' : '#dc2626',
                      padding: '4px 8px',
                      borderRadius: 999,
                      fontSize: 12,
                      fontWeight: 500
                    }}>
                      {report.status}
                    </span>
                  </div>
                  <p style={{ color: '#64748b', marginBottom: 16 }}>{report.details}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: '#64748b', fontSize: 14 }}>
                      {report.submissionDate ? `Submitted on ${report.submissionDate}` : 'Not submitted yet'}
                    </span>
                    {report.status === 'Submitted' && (
                      <button
                        onClick={() => handleOpenAppealModal(report)}
                        style={{
                          color: '#2563eb',
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: 14,
                          fontWeight: 500
                        }}
                      >
                        Appeal
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'courses' && (
          <div style={{
            background: '#fff',
            borderRadius: 20,
            padding: '30px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{ marginBottom: 24, color: '#1e293b', fontSize: 24 }}>My Courses</h2>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              {courses.map((course) => (
                <div
                  key={course.id}
                  onClick={() => handleCourseToggle(course.id)}
                  style={{
                    background: '#f8fafc',
                    padding: '20px',
                    borderRadius: 12,
                    flex: '1 1 300px',
                    border: '1px solid #e2e8f0',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    borderColor: selectedCourses.includes(course.id) ? '#2563eb' : '#e2e8f0'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ color: '#1e293b', marginBottom: 8 }}>{course.name}</h3>
                    <input
                      type="checkbox"
                      checked={selectedCourses.includes(course.id)}
                      onChange={() => handleCourseToggle(course.id)}
                      style={{
                        width: 20,
                        height: 20,
                        cursor: 'pointer'
                      }}
                    />
                  </div>
                  <p style={{ color: '#64748b', fontSize: 14 }}>Course ID: {course.id}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'notifications' && (
          <div style={{
            background: '#fff',
            borderRadius: 20,
            padding: '30px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{ marginBottom: 24, color: '#1e293b', fontSize: 24 }}>Notifications</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {studentNotifications.map((notification) => (
                <div
                  key={notification.id}
                  style={{
                    background: '#f8fafc',
                    padding: '20px',
                    borderRadius: 12,
                    border: '1px solid #e2e8f0',
                    borderLeft: !notification.read ? '4px solid #2563eb' : '1px solid #e2e8f0'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <p style={{ color: '#1e293b', flex: 1 }}>{notification.message}</p>
                    <span style={{ color: '#64748b', fontSize: 14, marginLeft: 16 }}>{notification.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'suggested' && (
          <>
            <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', marginBottom: 18 }}>Suggested Companies</div>
            <ul className="student-card-list">
              {suggestedCompanies.map(company => (
                <li key={company.id} className="student-card-item">
                  <div style={{ fontSize: 24, marginBottom: 8 }}>{company.logo}</div>
                  <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb' }}>{company.name}</div>
                  <div style={{ color: '#475569' }}>{company.industry}</div>
                  <div style={{ color: '#64748b', fontSize: 14 }}>{company.reason}</div>
                </li>
              ))}
            </ul>
          </>
        )}

        {tab === 'find-internships' && (
          <>
            <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', marginBottom: 18 }}>Available Internships</div>
            <div style={{ marginBottom: 18, display: 'flex', gap: 10 }}>
              <input
                className="explore-pill"
                placeholder="Search internships..."
                value={internshipSearch}
                onChange={e => setInternshipSearch(e.target.value)}
              />
              <select
                className="explore-pill"
                value={internshipStatusFilter}
                onChange={e => setInternshipStatusFilter(e.target.value)}
              >
                <option value="all">All Statuses</option>
                <option value="Open">Open</option>
                <option value="Closed">Closed</option>
              </select>
            </div>
            <ul className="student-card-list">
              {availableInternships
                .filter(i => i.title.toLowerCase().includes(internshipSearch.toLowerCase()) || i.company.toLowerCase().includes(internshipSearch.toLowerCase()))
                .map(i => (
                  <li key={i.id} className="student-card-item">
                    <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb' }}>{i.title}</div>
                    <div><FaBuilding style={{ marginRight: 6 }} /> {i.company}</div>
                    <div><FaClock style={{ marginRight: 6 }} /> Duration: {i.duration}</div>
                    <div><FaCalendarAlt style={{ marginRight: 6 }} /> Start: {i.startDate}</div>
                    <div style={{ marginTop: 8 }}><b>Requirements:</b> {i.requirements}</div>
                    <div style={{ marginTop: 8 }}><b>Location:</b> {i.location} ({i.type})</div>
                    <div className="actions">
                      <button className="student-tab-btn" onClick={() => {
                        setApplyInternship(i);
                        setShowApplyModal(true);
                      }}>Apply Now</button>
                    </div>
                  </li>
                ))}
            </ul>
          </>
        )}

        {tab === 'applications' && (
          <>
            <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', marginBottom: 18 }}>My Applications</div>
            <ul className="student-card-list">
              {applications.map(a => (
                <li key={a.id} className="student-card-item">
                  <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb' }}>{a.title} <span className={`student-status-badge ${a.status}`}>{a.status}</span></div>
                  <div><FaBuilding style={{ marginRight: 6 }} /> {a.company}</div>
                  <div><FaCalendarAlt style={{ marginRight: 6 }} /> Applied: {a.appliedDate}</div>
                  <div><FaClock style={{ marginRight: 6 }} /> Last Update: {a.lastUpdate}</div>
                  <div className="actions">
                    <button className="student-tab-btn" onClick={() => setShowApplicationDetails(a)}>View Details</button>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}

        {tab === 'statistics' && (
          <>
            <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', marginBottom: 18 }}>My Statistics</div>
            <div style={{ marginBottom: 10 }}><FaBookmark style={{ marginRight: 6 }} /> <strong>Total Applications:</strong> {statistics.totalApplications}</div>
            <div style={{ marginBottom: 10 }}><FaClock style={{ marginRight: 6, color: '#b45309' }} /> <strong>Active Applications:</strong> {statistics.activeApplications}</div>
            <div style={{ marginBottom: 10 }}><FaCalendarAlt style={{ marginRight: 6, color: '#2563eb' }} /> <strong>Interviews Scheduled:</strong> {statistics.interviewsScheduled}</div>
            <div style={{ marginBottom: 10 }}><FaCheckCircle style={{ marginRight: 6, color: '#059669' }} /> <strong>Accepted Offers:</strong> {statistics.acceptedOffers}</div>
            <div style={{ marginBottom: 10 }}><FaHistory style={{ marginRight: 6, color: '#2563eb' }} /> <strong>Completed Internships:</strong> {statistics.completedInternships}</div>
            <div style={{ marginBottom: 10 }}><FaFileAlt style={{ marginRight: 6, color: '#059669' }} /> <strong>Reports Submitted:</strong> {statistics.reportsSubmitted}</div>
            <div style={{ marginBottom: 10 }}><FaFileAlt style={{ marginRight: 6, color: '#b45309' }} /> <strong>Reports Pending:</strong> {statistics.reportsPending}</div>
            <button className="student-tab-btn" style={{ background: '#2563eb', color: '#fff', marginTop: 18 }} onClick={() => handleDownloadPDF('Statistics')}><FaDownload style={{ marginRight: 8 }} />Download Statistics</button>
          </>
        )}

        {tab === 'myinternships' && (
          <>
            <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', marginBottom: 18 }}>Current Internships</div>
            <ul className="student-card-list">
              {filteredCurrentInternships.map(a => {
                const reportObj = internshipReports.find(r => r.internshipId === a.id);
                return (
                  <li key={a.id} className="student-card-item">
                    <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb' }}>{a.title}</div>
                    <div><FaBuilding style={{ marginRight: 6 }} /> {a.company}</div>
                    <div><FaCalendarAlt style={{ marginRight: 6 }} /> Applied: {a.appliedDate}</div>
                    <div><FaClock style={{ marginRight: 6 }} /> Last Update: {a.lastUpdate}</div>
                    {reportObj && (
                      <div style={{ marginTop: 8, fontSize: 15 }}><b>Report Status:</b> {reportObj.finalized ? 'Finalized' : 'Draft'}</div>
                    )}
                    {selectedCourses.length > 0 && (
                      <div style={{ marginTop: 8, fontSize: 15 }}><b>Courses that helped:</b>
                        <ul style={{ margin: 0, paddingLeft: 18 }}>
                          {selectedCourses.map(id => {
                            const course = courses.find(c => c.id === id);
                            return <li key={id}>{course ? course.name : ''}</li>;
                          })}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
            <div style={{ fontWeight: 600, color: '#2563eb', margin: '24px 0 8px 0' }}>Past Internships</div>
            <ul className="student-card-list">
              {filteredPastInternships.map(a => {
                const reportObj = internshipReports.find(r => r.internshipId === a.id);
                return (
                  <li key={a.id} className="student-card-item">
                    <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb' }}>{a.title}</div>
                    <div><FaBuilding style={{ marginRight: 6 }} /> {a.company}</div>
                    <div><FaCalendarAlt style={{ marginRight: 6 }} /> Applied: {a.appliedDate}</div>
                    <div><FaClock style={{ marginRight: 6 }} /> Last Update: {a.lastUpdate}</div>
                    {reportObj && (
                      <div style={{ marginTop: 8, fontSize: 15 }}><b>Report Status:</b> {reportObj.finalized ? 'Finalized' : 'Draft'}</div>
                    )}
                    {selectedCourses.length > 0 && (
                      <div style={{ marginTop: 8, fontSize: 15 }}><b>Courses that helped:</b>
                        <ul style={{ margin: 0, paddingLeft: 18 }}>
                          {selectedCourses.map(id => {
                            const course = courses.find(c => c.id === id);
                            return <li key={id}>{course ? course.name : ''}</li>;
                          })}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

export default ProStudentDashboard;

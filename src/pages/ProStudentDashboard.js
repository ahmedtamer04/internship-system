import React, { useState, useEffect } from 'react';
import { FaUserGraduate, FaBriefcase, FaFileAlt, FaCalendarAlt, FaChartBar, FaCheckCircle, FaTimesCircle, FaEnvelope, FaDownload, FaInfoCircle, FaPlus, FaClock, FaBuilding, FaSearch, FaBookmark, FaHistory, FaGraduationCap, FaClipboardCheck, FaStar, FaAward, FaCertificate, FaLinkedin, FaGithub, FaLink, FaCrown, FaProjectDiagram, FaCalendarCheck, FaVideo, FaUsers, FaChevronLeft, FaChevronRight, FaShare, FaEdit, FaSyncAlt, FaBell, FaMicrophone, FaVideoSlash, FaPhoneSlash, FaUser, FaEye, FaPhone, FaComment, FaGavel, FaExclamationTriangle } from 'react-icons/fa';
import scadLogo from '../assets/scad logo.png';
import NooreldeenImg from '../assets/Nooreldeen.png';
import VideoImg from '../assets/Video.png';
import { NotificationContainer } from '../components/Notification';
import { useNavigate } from 'react-router-dom';

function ProStudentDashboard() {
  // Tabs
  const [tab, setTab] = useState('profile');
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Add modal styles
  const modalStyles = {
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
      maxWidth: '500px',
      width: '90%',
      boxShadow: '0 8px 32px #0005',
      animation: 'slideUp 0.3s ease',
      position: 'relative'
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
  `;

  // Dummy data for majors
  const availableMajors = [
    'Computer Science',
    'Media Engineering',
    'Information Engineering',
    'Electronics Engineering',
    'Mechatronics Engineering',
    'Industrial Engineering',
    'Architecture Engineering',
    'Civil Engineering',
    'Mechanical Engineering',
    'Electrical Engineering'
  ];

  // Add new state variables for editing
  const [showEditInternshipModal, setShowEditInternshipModal] = useState(false);
  const [showEditJobModal, setShowEditJobModal] = useState(false);
  const [showEditActivityModal, setShowEditActivityModal] = useState(false);
  const [editingInternship, setEditingInternship] = useState(null);
  const [editingJob, setEditingJob] = useState(null);
  const [editingActivity, setEditingActivity] = useState(null);
  const [newResponsibility, setNewResponsibility] = useState('');
  const [showEditProjectModal, setShowEditProjectModal] = useState(false);
  const [showEditCertificationModal, setShowEditCertificationModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [editingCertification, setEditingCertification] = useState(null);
  const [projectForm, setProjectForm] = useState({
    name: '',
    description: '',
    technologies: [],
    github: '',
    demo: ''
  });
  const [certificationForm, setCertificationForm] = useState({
    name: '',
    issuer: '',
    date: '',
    skills: []
  });
  const [newTechnology, setNewTechnology] = useState('');
  const [newCertificationSkill, setNewCertificationSkill] = useState('');

  // Dummy data
  const [studentInfo, setStudentInfo] = useState({
    name: 'Nooreldeen Amir',
    major: 'Computer Science',
    semester: 6,
    email: 'nooreldeen.mohamed@student.guc.edu.eg',
    gpa: 1.7,
    avatar: NooreldeenImg,
    status: 'Active',
    graduationYear: 2025,
    skills: ['React', 'TypeScript', 'Node.js', 'Python', 'Machine Learning'],
    languages: ['English', 'Arabic', 'German'],
    linkedin: 'linkedin.com/in/nooreldeenamir',
    github: 'github.com/nooreldeenamir',
    jobInterests: {
      primary: 'Frontend Development',
      secondary: ['AI', 'Mobile Development'],
      preferredRoles: ['Software Engineer', 'Full Stack Developer'],
      preferredIndustries: ['Technology', 'Finance', 'Healthcare']
    },
    internships: [
      {
        company: 'TechCorp',
        role: 'Frontend Developer Intern',
        duration: '3 months',
        startDate: '2023-06',
        endDate: '2023-09',
        responsibilities: [
          'Developed responsive UI components using React',
          'Implemented state management with Redux',
          'Collaborated with backend team on API integration'
        ]
      }
    ],
    partTimeJobs: [
      {
        company: 'GUC Labs',
        role: 'Teaching Assistant',
        duration: '6 months',
        startDate: '2023-01',
        endDate: '2023-07',
        responsibilities: [
          'Assisted students with programming assignments',
          'Conducted weekly lab sessions',
          'Graded assignments and provided feedback'
        ]
      }
    ],
    activities: [
      {
        name: 'GUC Robotics Club',
        role: 'Technical Lead',
        duration: '2 years',
        startDate: '2022-09',
        endDate: 'Present',
        responsibilities: [
          'Led team in robotics competitions',
          'Organized workshops on robotics and automation',
          'Mentored new members'
        ]
      }
    ],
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
    languages: 3,
    totalApplications: 10,
    activeApplications: 2,
    interviewsScheduled: 1,
    acceptedOffers: 1,
    reportsSubmitted: 2,
    reportsPending: 1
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
  const [editProfile, setEditProfile] = useState({
    name: '',
    email: '',
    major: '',
    semester: '',
    bio: '',
    jobInterests: {
      primary: '',
      secondary: '',
      preferredRoles: '',
      preferredIndustries: ''
    },
    skills: [],
    languages: [],
    linkedin: '',
    github: ''
  });
  const [newSkill, setNewSkill] = useState('');
  const [newLanguage, setNewLanguage] = useState('');

  // Add state for appointments
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      date: '2024-04-17',
      time: '15:00',
      reason: 'Career Path Discussion',
      status: 'accepted',
      type: 'online',
      isOnline: true,
      lastSeen: 'Just now'
    }
  ]);
  const [showAppointmentModal, setShowAppointmentModal] = useState(false);
  const [appointmentForm, setAppointmentForm] = useState({ date: '', time: '', reason: '' });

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
  const [takingAssessment, setTakingAssessment] = useState(null);
  const [assessmentAnswers, setAssessmentAnswers] = useState({});
  const [assessmentSubmitted, setAssessmentSubmitted] = useState(false);
  const [assessmentScore, setAssessmentScore] = useState(null);
  const [showAssessmentModal, setShowAssessmentModal] = useState(false);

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
    { id: 1, company: 'TechCorp', title: 'Frontend Developer', duration: '3 months', status: 'Open', startDate: '2024-06-01', endDate: '2024-08-31', requirements: 'React, TypeScript, CSS, HTML, Git', location: 'Cairo', type: 'On-site', industry: 'Software', paid: true, salary: '3000 EGP/month', description: 'Work with our frontend team to build modern, responsive web applications using React and TypeScript.' },
    { id: 2, company: 'Orange Egypt', title: 'DevOps Intern', duration: '2 months', status: 'Open', startDate: '2024-06-01', endDate: '2024-07-31', requirements: 'Docker, Kubernetes, AWS, Linux, Bash', location: 'Remote', type: 'Remote', industry: 'Telecommunications', paid: false, salary: '', description: 'Assist the DevOps team in automating deployment pipelines and managing cloud infrastructure.' },
    { id: 3, company: 'Siemens', title: 'Embedded Systems Intern', duration: '4 months', status: 'Open', startDate: '2024-06-01', endDate: '2024-09-30', requirements: 'C++, Embedded Systems, RTOS, Microcontrollers, Debugging', location: 'Cairo', type: 'Hybrid', industry: 'Engineering', paid: true, salary: '4000 EGP/month', description: 'Join the embedded systems group to develop and test firmware for industrial automation devices.' }
  ]);
  const [selectedInternship, setSelectedInternship] = useState(null);

  // Add filter state
  const [industryFilter, setIndustryFilter] = useState('');
  const [durationFilter, setDurationFilter] = useState('');
  const [paidFilter, setPaidFilter] = useState('');

  // Update filteredInternships logic for Find Internships tab
  const filteredAvailableInternships = availableInternships.filter(i =>
    (i.title.toLowerCase().includes(searchTerm.toLowerCase()) || i.company.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (industryFilter === '' || i.industry === industryFilter) &&
    (durationFilter === '' || i.duration === durationFilter) &&
    (paidFilter === '' || (paidFilter === 'paid' ? i.paid : !i.paid))
  );

  const [applications, setApplications] = useState([
    { id: 1, company: 'TechCorp', title: 'Frontend Developer', status: 'Pending', appliedDate: '2024-03-15', lastUpdate: '2024-03-15' },
    { id: 2, company: 'Orange Egypt', title: 'DevOps Intern', status: 'Finalized', appliedDate: '2024-03-10', lastUpdate: '2024-03-20' },
    { id: 3, company: 'Siemens', title: 'Embedded Systems Intern', status: 'Accepted', appliedDate: '2024-02-01', lastUpdate: '2024-02-15' },
    { id: 4, company: 'Valeo', title: 'AI Research Intern', status: 'Rejected', appliedDate: '2024-04-01', lastUpdate: '2024-04-15' },
    { id: 5, company: 'Microsoft', title: 'Cloud Solutions Intern', status: 'Pending', appliedDate: '2024-05-01', lastUpdate: '2024-05-10' },
    { id: 6, company: 'Vodafone', title: 'Backend Developer', status: 'Finalized', appliedDate: '2023-07-01', lastUpdate: '2023-09-30' },
    { id: 7, company: 'Amazon', title: 'Data Science Intern', status: 'Accepted', appliedDate: '2023-06-01', lastUpdate: '2023-08-31' },
    { id: 8, company: 'IBM', title: 'Cloud Engineer Intern', status: 'Rejected', appliedDate: '2022-12-01', lastUpdate: '2023-02-28' }
  ]);

  const [reports, setReports] = useState([
    { id: 1, company: 'Siemens', title: 'Embedded Systems Project', status: 'Submitted', submissionDate: '2024-02-25', details: 'Developed RTOS-based control system for industrial automation.' },
    { id: 2, company: 'TechCorp', title: 'Frontend Development Report', status: 'Draft', submissionDate: null, details: 'Building responsive UI components with React and TypeScript.' },
    // Dummy rejected report
    { id: 3, company: 'Vodafone', title: 'Backend API Report', status: 'Rejected', submissionDate: '2024-03-10', details: 'Built RESTful APIs for backend systems.', comment: 'The report lacks sufficient technical depth and documentation.' },
    // Dummy flagged report
    { id: 4, company: 'Valeo', title: 'Embedded Software Report', status: 'Flagged', submissionDate: '2024-03-15', details: 'Worked on embedded software for automotive systems.', comment: 'Please clarify your individual contribution to the project.' }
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
    {
      id: Date.now() + 100,
      message: 'Reminder: You have an upcoming workshop you are registered in: Career Planning in Tech (2024-04-20 14:00)',
      date: '2024-04-19',
      read: false
    },
    { id: 1, message: 'A new internship cycle will begin soon. Get ready to apply!', date: '2024-06-01', read: false },
    { id: 2, message: 'The new internship cycle has started! Check out the latest opportunities.', date: '2024-06-10', read: false },
    { id: 3, message: 'Your internship report status has been updated to "Accepted".', date: '2024-06-15', read: false },
    { id: 4, message: 'Your internship report has been flagged. Please review the comments and make necessary changes.', date: '2024-06-20', read: false },
    { id: Date.now() + 200, message: 'The SCAD officer accepted your appointment.', date: '2024-07-01', read: false },
    { id: Date.now() + 300, message: 'A new cycle will begin on 14/7.', date: '2024-07-10', read: false }
  ]);

  const [reportStatusNotifications, setReportStatusNotifications] = useState([]);
  const [reportAppeals, setReportAppeals] = useState([]);
  const [showAppealModal, setShowAppealModal] = useState(false);
  const [appealEdit, setAppealEdit] = useState(null);
  const [appealForm, setAppealForm] = useState({ message: '' });

  const [showApplyModal, setShowApplyModal] = useState(false);
  const [applyInternship, setApplyInternship] = useState(null);
  const [applicationMessage, setApplicationMessage] = useState('');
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
    addNotification(`Registered for workshop: ${workshop.title}`, 'success');
    // Add to student notifications
    const newNotification = {
      id: Date.now(),
      workshopId: workshop.id,
      type: 'reminder',
      message: `Reminder: ${workshop.title} workshop is scheduled for ${workshop.date} at ${workshop.time}`,
      read: false,
      date: new Date().toISOString()
    };
    setStudentNotifications(prev => [...prev, newNotification]);
  };

  const handleJoinWorkshop = (workshop) => {
    setCurrentWorkshop(workshop);
    setShowWorkshopSimulation(true);
    // Add dummy messages when joining workshop
    setWorkshopMessages([
      { sender: 'Sarah Ahmed', text: 'Hello everyone! Excited to learn about this topic.' },
      { sender: 'Mohammed Ali', text: 'Good morning! Looking forward to the workshop.' },
      { sender: 'Nour Hassan', text: 'Hi! I have a question about the prerequisites.' },
      { sender: 'Omar Ibrahim', text: 'The previous workshop was really helpful.' },
      { sender: 'Layla Mahmoud', text: 'Can we get the slides after the workshop?' },
      { sender: 'Ahmed Mostafa', text: 'I hope we cover practical examples today.' },
      { sender: 'Yasmine Ali', text: 'The speaker is very knowledgeable in this field.' },
      { sender: 'Karim Hassan', text: 'Will there be a recording available?' },
      { sender: 'Mai Ibrahim', text: 'I have some experience with this topic, happy to help if anyone has questions.' },
      { sender: 'Ziad Mahmoud', text: 'Looking forward to the hands-on session!' }
    ]);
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
    setCurrentWorkshop(workshop);
    setShowVideoPlayer(true);
    setIsPlaying(true);
  };

  const handleTogglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSaveNotes = (workshopId, notes) => {
    setWorkshopNotes(prev => ({ ...prev, [workshopId]: notes }));
    addNotification('Notes saved successfully!', 'success');
  };

  // Add state for shared scores
  const [sharedScores, setSharedScores] = useState([]);

  // Add handler for sharing scores
  const handleShareScore = (assessment) => {
    if (sharedScores.includes(assessment.id)) {
      setSharedScores(prev => prev.filter(id => id !== assessment.id));
    } else {
      setSharedScores(prev => [...prev, assessment.id]);
    }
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
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setEditProfile(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setEditProfile(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleEditProfileSave = (e) => {
    e.preventDefault();
    setStudentInfo(prev => ({
      ...prev,
      ...editProfile
    }));
    setShowEditProfile(false);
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

  // Start assessment handler
  const handleStartAssessment = (assessment) => {
    console.log('Starting assessment:', assessment); // Debug log
    setTakingAssessment(assessment);
    setAssessmentAnswers({});
    setAssessmentSubmitted(false);
    setAssessmentScore(null);
    setShowAssessmentModal(true);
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
    setShowAssessmentModal(false);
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
      addNotification('Appeal submitted successfully!', 'success');
    }
    setShowAppealModal(false);
  };

  const handleOpenNotificationsTab = () => {
    setTab('notifications');
    // Mark all notifications as read
    setStudentNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleDownloadPDF = (type) => {
    addNotification(`${type} downloaded as PDF (simulated)!`, 'success');
  };

  // Filtered data for internships
  const currentInternships = applications.filter(a => ['Pending', 'Finalized', 'Accepted', 'Rejected'].includes(a.status) && (a.title.toLowerCase().includes(internshipSearch.toLowerCase()) || a.company.toLowerCase().includes(internshipSearch.toLowerCase())));
  const pastInternships = applications.filter(a => a.status === 'Finalized' && (a.title.toLowerCase().includes(internshipSearch.toLowerCase()) || a.company.toLowerCase().includes(internshipSearch.toLowerCase())));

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
  const [evalInternship, setEvalInternship] = useState(null);

  // Add state for internship reports CRUD
  const [internshipReports, setInternshipReports] = useState([]);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportForm, setReportForm] = useState({
    title: '',
    introduction: '',
    body: ''
  });

  // Add state for suggested companies
  const suggestedCompanies = [
    { id: 1, name: 'TechCorp', industry: 'Software', logo: '🖥️', reason: 'Popular for Media Engineering students' },
    { id: 2, name: 'Orange Egypt', industry: 'Telecommunications', logo: '📡', reason: 'Top telecom internships' },
    { id: 3, name: 'Siemens', industry: 'Engineering', logo: '🏭', reason: 'Great for engineering majors' },
  ];

  // Add handlers for new functionality
  const handleReportFormSubmit = (e) => {
    e.preventDefault();
    if (selectedReport) {
      const newReport = {
        id: Date.now(),
        internshipId: selectedReport.internshipId,
        internship: selectedReport.internship,
        ...reportForm,
        submissionDate: new Date().toISOString(),
        status: 'Pending',
        company: selectedReport.internship.company,
        details: reportForm.body
      };

      if (selectedReport.id) {
        // Update existing report
        setInternshipReports(prev => prev.map(r => 
          r.id === selectedReport.id ? { ...r, ...reportForm } : r
        ));
        setReports(prev => prev.map(r => 
          r.id === selectedReport.id ? { ...r, ...newReport } : r
        ));
        } else {
        // Add new report
        setInternshipReports(prev => [...prev, newReport]);
        setReports(prev => [...prev, newReport]);
        }
    }
    setShowReportModal(false);
    setSelectedReport(null);
    setReportForm({
      title: '',
      introduction: '',
      body: ''
    });
  };

  const [showWorkshopSimulation, setShowWorkshopSimulation] = useState(false);
  const [showVideoPlayer, setShowVideoPlayer] = useState(false);
  const [currentWorkshop, setCurrentWorkshop] = useState(null);
  const [workshopChat, setWorkshopChat] = useState('');
  const [workshopMessages, setWorkshopMessages] = useState([]);

  const handleSendWorkshopMessage = () => {
    if (workshopChat.trim()) {
      setWorkshopMessages([...workshopMessages, { sender: 'You', text: workshopChat }]);
      setWorkshopChat('');
    }
  };

  const [workshopRating, setWorkshopRating] = useState(0);
  const [workshopFeedback, setWorkshopFeedback] = useState('');
  const [showCertificate, setShowCertificate] = useState(false);

  const handleWorkshopExit = () => {
    if (workshopRating === 0) {
      alert('Please rate the workshop before exiting');
      return;
    }
    if (!workshopFeedback.trim()) {
      alert('Please provide feedback before exiting');
      return;
    }
    setShowCertificate(true);
    setShowWorkshopSimulation(false);
    setNotification('Thank you for your feedback! Your certificate is ready.');
  };

  const [collaborationMode, setCollaborationMode] = useState(false);
  const [collaborationNotes, setCollaborationNotes] = useState('');
  const [sharedDocuments, setSharedDocuments] = useState([]);

  const handleToggleCollaboration = () => {
    setCollaborationMode(!collaborationMode);
    if (!collaborationMode) {
      setNotification('Collaboration mode enabled');
    }
  };

  const handleAddDocument = () => {
    const newDoc = {
      id: Date.now(),
      name: 'Career Plan Document',
      content: '',
      lastEdited: new Date().toISOString()
    };
    setSharedDocuments([...sharedDocuments, newDoc]);
    setNotification('New document added to collaboration');
  };

  const handleUpdateDocument = (docId, content) => {
    setSharedDocuments(prev => prev.map(doc => 
      doc.id === docId ? { ...doc, content, lastEdited: new Date().toISOString() } : doc
    ));
  };

  const [appointmentRequests, setAppointmentRequests] = useState([
    {
      id: 1,
      date: '2024-04-15',
      time: '14:30',
      reason: 'Career Planning Discussion',
      status: 'pending',
      type: 'online',
      requestedBy: 'SCAD Office',
      isOnline: true,
      lastSeen: '2 minutes ago'
    },
    {
      id: 2,
      date: '2024-04-16',
      time: '10:00',
      reason: 'Internship Progress Review',
      status: 'pending',
      type: 'in-person',
      requestedBy: 'SCAD Office',
      isOnline: false,
      lastSeen: '1 hour ago'
    }
  ]);

  const handleBookAppointment = (e) => {
    e.preventDefault();
    const newAppointment = {
      id: Date.now(),
      ...appointmentForm,
      status: 'pending',
      type: appointmentForm.type || 'online'
    };
    setAppointments(prev => [newAppointment, ...prev]);
    setShowAppointmentModal(false);
    setAppointmentForm({ date: '', time: '', reason: '', type: 'online' });
    setNotification('Appointment request submitted successfully!');
  };

  const handleAcceptRequest = (requestId) => {
    setAppointmentRequests(prev => prev.map(req => 
      req.id === requestId ? { ...req, status: 'accepted' } : req
    ));
    setNotification('Appointment request accepted!');
  };

  const handleRejectRequest = (requestId) => {
    setAppointmentRequests(prev => prev.map(req => 
      req.id === requestId ? { ...req, status: 'rejected' } : req
    ));
    setNotification('Appointment request rejected.');
  };

  // Add function to simulate online status changes
  const handleToggleOnlineStatus = (appointmentId, isRequest = false) => {
    if (isRequest) {
      setAppointmentRequests(prev => prev.map(req => 
        req.id === appointmentId ? { ...req, isOnline: !req.isOnline, lastSeen: 'Just now' } : req
      ));
    } else {
      setAppointments(prev => prev.map(app => 
        app.id === appointmentId ? { ...app, isOnline: !app.isOnline, lastSeen: 'Just now' } : app
      ));
    }
  };

  // Add function to handle starting a call from an appointment
  const handleStartAppointmentCall = (appointment) => {
    navigate('/videocall');
  };

  const handleEditProfile = () => {
    setEditProfile({
      name: studentInfo.name,
      email: studentInfo.email,
      major: studentInfo.major,
      semester: studentInfo.semester,
      bio: studentInfo.bio,
      jobInterests: {
        primary: studentInfo.jobInterests?.primary || '',
        secondary: studentInfo.jobInterests?.secondary || '',
        preferredRoles: studentInfo.jobInterests?.preferredRoles || '',
        preferredIndustries: studentInfo.jobInterests?.preferredIndustries || ''
      },
      skills: [...studentInfo.skills],
      languages: [...studentInfo.languages],
      linkedin: studentInfo.linkedin,
      github: studentInfo.github
    });
    setShowEditProfile(true);
  };

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      setEditProfile(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (index) => {
    setEditProfile(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  const handleAddLanguage = () => {
    if (newLanguage.trim()) {
      setEditProfile(prev => ({
        ...prev,
        languages: [...prev.languages, newLanguage.trim()]
      }));
      setNewLanguage('');
    }
  };

  const handleRemoveLanguage = (index) => {
    setEditProfile(prev => ({
      ...prev,
      languages: prev.languages.filter((_, i) => i !== index)
    }));
  };

  // Add these handlers before the return statement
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
    const walk = x - startX; // Remove the multiplier for 1:1 movement
    e.currentTarget.scrollLeft = scrollLeft - walk;
  };

  // Add handlers for editing
  const handleEditInternship = (internship) => {
    setEditingInternship(internship);
    setShowEditInternshipModal(true);
  };

  const handleEditJob = (job) => {
    setEditingJob(job);
    setShowEditJobModal(true);
  };

  const handleEditActivity = (activity) => {
    setEditingActivity(activity);
    setShowEditActivityModal(true);
  };

  const handleAddInternship = () => {
    setEditingInternship({
      company: '',
      role: '',
      duration: '',
      startDate: '',
      endDate: '',
      responsibilities: []
    });
    setShowEditInternshipModal(true);
  };

  const handleAddJob = () => {
    setEditingJob({
      company: '',
      role: '',
      duration: '',
      startDate: '',
      endDate: '',
      responsibilities: []
    });
    setShowEditJobModal(true);
  };

  const handleAddActivity = () => {
    setEditingActivity({
      name: '',
      role: '',
      duration: '',
      startDate: '',
      endDate: '',
      responsibilities: []
    });
    setShowEditActivityModal(true);
  };

  const handleSaveInternship = (e) => {
    e.preventDefault();
    if (editingInternship) {
      setStudentInfo(prev => {
        const updatedInternships = editingInternship.company === '' 
          ? [...prev.internships, editingInternship]
          : prev.internships.map(i => i === editingInternship ? editingInternship : i);
        
        return {
          ...prev,
          internships: updatedInternships
        };
      });
    }
    setShowEditInternshipModal(false);
    setEditingInternship(null);
  };

  const handleSaveJob = (e) => {
    e.preventDefault();
    if (editingJob) {
      setStudentInfo(prev => {
        const updatedJobs = editingJob.company === '' 
          ? [...prev.partTimeJobs, editingJob]
          : prev.partTimeJobs.map(j => j === editingJob ? editingJob : j);
        
        return {
          ...prev,
          partTimeJobs: updatedJobs
        };
      });
    }
    setShowEditJobModal(false);
    setEditingJob(null);
  };

  const handleSaveActivity = (e) => {
    e.preventDefault();
    if (editingActivity) {
      setStudentInfo(prev => {
        const updatedActivities = editingActivity.name === '' 
          ? [...prev.activities, editingActivity]
          : prev.activities.map(a => a === editingActivity ? editingActivity : a);
        
        return {
          ...prev,
          activities: updatedActivities
        };
      });
    }
    setShowEditActivityModal(false);
    setEditingActivity(null);
  };

  const handleAddResponsibility = (type) => {
    if (newResponsibility.trim()) {
      if (type === 'internship' && editingInternship) {
        setEditingInternship(prev => ({
          ...prev,
          responsibilities: [...prev.responsibilities, newResponsibility.trim()]
        }));
      } else if (type === 'job' && editingJob) {
        setEditingJob(prev => ({
          ...prev,
          responsibilities: [...prev.responsibilities, newResponsibility.trim()]
        }));
      } else if (type === 'activity' && editingActivity) {
        setEditingActivity(prev => ({
          ...prev,
          responsibilities: [...prev.responsibilities, newResponsibility.trim()]
        }));
      }
      setNewResponsibility('');
    }
  };

  const handleRemoveResponsibility = (type, index) => {
    if (type === 'internship' && editingInternship) {
      setEditingInternship(prev => ({
        ...prev,
        responsibilities: prev.responsibilities.filter((_, i) => i !== index)
      }));
    } else if (type === 'job' && editingJob) {
      setEditingJob(prev => ({
        ...prev,
        responsibilities: prev.responsibilities.filter((_, i) => i !== index)
      }));
    } else if (type === 'activity' && editingActivity) {
      setEditingActivity(prev => ({
        ...prev,
        responsibilities: prev.responsibilities.filter((_, i) => i !== index)
      }));
    }
  };

  const handleEditProject = (project) => {
    setEditingProject(project);
    setProjectForm({
      name: project.name,
      description: project.description,
      technologies: [...project.technologies],
      github: project.github,
      demo: project.demo
    });
    setShowEditProjectModal(true);
  };

  const handleEditCertification = (certification) => {
    setEditingCertification(certification);
    setCertificationForm({
      name: certification.name,
      issuer: certification.issuer,
      date: certification.date,
      skills: [...certification.skills]
    });
    setShowEditCertificationModal(true);
  };

  const handleProjectFormChange = (e) => {
    const { name, value } = e.target;
    setProjectForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCertificationFormChange = (e) => {
    const { name, value } = e.target;
    setCertificationForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddTechnology = () => {
    if (newTechnology.trim()) {
      setProjectForm(prev => ({
        ...prev,
        technologies: [...prev.technologies, newTechnology.trim()]
      }));
      setNewTechnology('');
    }
  };

  const handleRemoveTechnology = (index) => {
    setProjectForm(prev => ({
      ...prev,
      technologies: prev.technologies.filter((_, i) => i !== index)
    }));
  };

  const handleAddCertificationSkill = () => {
    if (newCertificationSkill.trim()) {
      setCertificationForm(prev => ({
        ...prev,
        skills: [...prev.skills, newCertificationSkill.trim()]
      }));
      setNewCertificationSkill('');
    }
  };

  const handleRemoveCertificationSkill = (index) => {
    setCertificationForm(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  const handleProjectFormSubmit = (e) => {
    e.preventDefault();
    if (editingProject) {
      setProjects(prev => prev.map(p => 
        p.id === editingProject.id ? { ...p, ...projectForm } : p
      ));
    } else {
      setProjects(prev => [...prev, { id: Date.now(), ...projectForm }]);
    }
    setShowEditProjectModal(false);
    setEditingProject(null);
    setProjectForm({
      name: '',
      description: '',
      technologies: [],
      github: '',
      demo: ''
    });
  };

  const handleCertificationFormSubmit = (e) => {
    e.preventDefault();
    if (editingCertification) {
      setCertifications(prev => prev.map(c => 
        c.id === editingCertification.id ? { ...c, ...certificationForm } : c
      ));
    } else {
      setCertifications(prev => [...prev, { id: Date.now(), ...certificationForm }]);
    }
    setShowEditCertificationModal(false);
    setEditingCertification(null);
    setCertificationForm({
      name: '',
      issuer: '',
      date: '',
      skills: []
    });
  };

  const handleDeleteProject = (projectId) => {
    setProjects(prev => prev.filter(p => p.id !== projectId));
  };

  const handleDeleteCertification = (certificationId) => {
    setCertifications(prev => prev.filter(c => c.id !== certificationId));
  };

  const handleDeleteInternship = (internshipId) => {
    setStudentInfo(prev => ({
      ...prev,
      internships: prev.internships.filter(i => i.id !== internshipId)
    }));
  };

  const handleDeleteJob = (jobId) => {
    setStudentInfo(prev => ({
      ...prev,
      partTimeJobs: prev.partTimeJobs.filter(j => j.id !== jobId)
    }));
  };

  const handleDeleteActivity = (activityId) => {
    setStudentInfo(prev => ({
      ...prev,
      activities: prev.activities.filter(a => a.id !== activityId)
    }));
  };

  const [reportEdit, setReportEdit] = useState(null);
  const [selectedCompletedInternshipId, setSelectedCompletedInternshipId] = useState(null);

  const handleEvalFormChange = (e) => {
    const { name, value } = e.target;
    setEvalForm(f => ({ ...f, [name]: value }));
  };

  const handleEvalFormSubmit = (e) => {
    e.preventDefault();
    if (evalEdit && evalEdit.internId) {
      setEvaluations(prev => {
        const exists = prev.find(e => e.internId === evalEdit.internId);
        if (exists) {
          return prev.map(e => e.internId === evalEdit.internId ? { ...e, ...evalForm } : e);
        } else {
          return [...prev, { internId: evalEdit.internId, ...evalForm, intern: evalEdit.internship }];
        }
      });
    }
    setShowEvalModal(false);
  };

  const handleReportFormChange = (e) => {
    const { name, value } = e.target;
    setReportForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Add unread notifications count
  const unreadCount = studentNotifications.filter(n => !n.read).length;

  // Add useEffect to trigger incoming call after 2 minutes
  useEffect(() => {
    const timer = setTimeout(() => {
      // Remove video call simulation
    }, 1 * 60 * 1000); // 2 minutes
    return () => clearTimeout(timer);
  }, []);

  const [shownNotificationIds, setShownNotificationIds] = useState(new Set());
  const [notifications, setNotifications] = useState([]);

  const addNotification = (message, type = 'info') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
  };

  const dismissNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  useEffect(() => {
    if (studentNotifications.length === 0) return;
    const unseen = studentNotifications.filter(n => !shownNotificationIds.has(n.id));
    if (unseen.length === 0) return;

    const showNextNotification = () => {
      const nextUnseen = studentNotifications.filter(n => !shownNotificationIds.has(n.id));
      if (nextUnseen.length === 0) return;
      
      const nextNotification = nextUnseen[0];
      setShownNotificationIds(prev => new Set([...prev, nextNotification.id]));
      addNotification(nextNotification.message, nextNotification.type || 'info');
    };

    // Show first notification
    showNextNotification();
  }, [studentNotifications, shownNotificationIds]);

  // Add state for other caller left popup
  const [showOtherLeftPopup, setShowOtherLeftPopup] = useState(false);
  // Add state for camera popup
  const [showCameraPopup, setShowCameraPopup] = useState(false);
  // Add useEffect to trigger the popup 20 seconds after call starts
  useEffect(() => {
    let timer;
    if (false) { // Remove video call condition
      timer = setTimeout(() => {
        setShowOtherLeftPopup(true);
      }, 20000); // 20 seconds
    }
    return () => clearTimeout(timer);
  }, []);
  // Add useEffect to trigger the camera popup 40 seconds after call starts
  useEffect(() => {
    let timer;
    if (false) { // Remove video call condition
      timer = setTimeout(() => {
        setShowCameraPopup(true);
      }, 40000); // 40 seconds
    }
    return () => clearTimeout(timer);
  }, []);

  // Add these state variables near the other useState declarations
  const [showReportDetails, setShowReportDetails] = useState(null);
  const [filteredReports, setFilteredReports] = useState([]);

  // Add these handlers near the other handler functions
  const handleSubmitReport = (reportId) => {
    setReports(reports.map(r => r.id === reportId ? { ...r, status: 'Submitted', submissionDate: new Date().toISOString().split('T')[0] } : r));
    setNotification('Report submitted successfully!');
  };

  // Add this useEffect to handle filtered reports
  useEffect(() => {
    setFilteredReports(reports.filter(r =>
      (r.title.toLowerCase().includes(searchTerm.toLowerCase()) || r.company.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (statusFilter === '' || r.status === statusFilter)
    ));
  }, [reports, searchTerm, statusFilter]);

  // Handler for file upload
  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setUploadedFiles(prev => [...prev, ...files]);
  };

  const handleRemoveFile = (index) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmitApplication = (e) => {
    e.preventDefault();
    
    // Create new application
    const newApplication = {
      id: Date.now(),
      company: applyInternship.company,
      title: applyInternship.title,
      status: 'Pending',
      appliedDate: new Date().toISOString().split('T')[0],
      lastUpdate: new Date().toISOString().split('T')[0],
      coverLetter: applicationMessage,
      documents: uploadedFiles.map(file => ({
        name: file.name,
        type: file.type,
        size: file.size
      }))
    };

    // Add to applications list
    setApplications(prev => [...prev, newApplication]);

    // Add notification
    addNotification(`Application submitted for ${applyInternship.title} at ${applyInternship.company}`, 'success');

    // Reset form
    setShowApplyModal(false);
    setApplyInternship(null);
    setApplicationMessage('');
    setUploadedFiles([]);
  };

  // Add 3 dummy current and 3 dummy past internships
  const myCurrentInternships = [
    { id: 1, company: 'TechCorp', title: 'Frontend Developer', status: 'Current Intern', startDate: '2024-03-01', endDate: '2024-06-30', mentor: 'John Smith', progress: 80 },
    { id: 2, company: 'Orange Egypt', title: 'DevOps Intern', status: 'Current Intern', startDate: '2024-02-15', endDate: '2024-05-15', mentor: 'Sarah Johnson', progress: 65 },
    { id: 3, company: 'Siemens', title: 'Embedded Systems Intern', status: 'Current Intern', startDate: '2024-01-01', endDate: '2024-04-30', mentor: 'Michael Brown', progress: 90 }
  ];
  const myPastInternships = [
    { id: 4, company: 'Vodafone', title: 'Backend Developer', status: 'Internship Complete', startDate: '2023-07-01', endDate: '2023-09-30', mentor: 'Robert Taylor', finalGrade: 'A' },
    { id: 5, company: 'Amazon', title: 'Data Science Intern', status: 'Internship Complete', startDate: '2023-06-01', endDate: '2023-08-31', mentor: 'Lisa Anderson', finalGrade: 'A+' },
    { id: 6, company: 'Valeo', title: 'AI Research Intern', status: 'Internship Complete', startDate: '2023-05-01', endDate: '2023-07-31', mentor: 'Emily Davis', finalGrade: 'B+' }
  ];

  // Add filter state
  const [internshipTypeFilter, setInternshipTypeFilter] = useState('all');

  // Add state for selected report and evaluation
  const [selectedReport, setSelectedReport] = useState(null);
  const [selectedEvaluation, setSelectedEvaluation] = useState(null);

  // Add these functions near the other handlers
  const handleDeleteReport = (id) => {
    setReports(reports.filter(report => report.id !== id));
  };

  const handleDeleteEvaluation = (id) => {
    setEvaluations(evaluations.filter(evaluation => evaluation.id !== id));
  };

  // Update the tabs array to move internship video to the end and rename it
  const tabs = [
    { id: 'profile', label: '👤 Profile' },
    { id: 'suggested-companies', label: '🏢 Suggested Companies' },
    { id: 'find-internships', label: '🔍 Find Internships' },
    { id: 'my-internships', label: '📋 My Internships' },
    { id: 'certifications', label: '🎓 Certifications' },
    { id: 'guide', label: '📚 Guide' },
    { id: 'internshipVideo', label: '🎥 Internship Video' }
  ];

  // Add this to your JSX where the assessments tab content is rendered
  const renderAssessmentsTab = () => (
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
                <button
                  onClick={() => handleShareScore(assessment)}
                  style={{
                    background: sharedScores.includes(assessment.id) ? '#dc2626' : '#2563eb',
                    color: '#fff',
                    padding: '8px 16px',
                    borderRadius: 8,
                    border: 'none',
                    cursor: 'pointer',
                    marginTop: 12,
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                >
                  {sharedScores.includes(assessment.id) ? (
                    <>
                      <FaTimesCircle /> Remove from Profile
                    </>
                  ) : (
                    <>
                      <FaShare /> Share on Profile
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Assessment Modal */}
      {showAssessmentModal && takingAssessment && (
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
        }}>
          <div style={{
            background: '#fff',
            borderRadius: 16,
            padding: '24px',
            width: '90%',
            maxWidth: 600,
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <h2 style={{ marginBottom: 20 }}>{takingAssessment.title}</h2>
            {!assessmentSubmitted ? (
              <>
                <div style={{ marginBottom: 20 }}>
                  {takingAssessment.questionsData.map((q, qIndex) => (
                    <div key={q.id} style={{ marginBottom: 24 }}>
                      <p style={{ marginBottom: 12, fontWeight: 500 }}>{qIndex + 1}. {q.question}</p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {q.options.map((option, idx) => (
                          <label key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                            <input
                              type="radio"
                              name={`question-${q.id}`}
                              checked={assessmentAnswers[q.id] === idx}
                              onChange={() => handleAssessmentAnswerChange(q.id, idx)}
                            />
                            {option}
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                  <button
                    onClick={handleCloseAssessment}
                    style={{
                      padding: '8px 16px',
                      borderRadius: 8,
                      border: '1px solid #e2e8f0',
                      background: '#fff',
                      cursor: 'pointer'
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSubmitAssessment}
                    style={{
                      padding: '8px 16px',
                      borderRadius: 8,
                      border: 'none',
                      background: '#2563eb',
                      color: '#fff',
                      cursor: 'pointer'
                    }}
                  >
                    Submit
                  </button>
                </div>
              </>
            ) : (
              <div style={{ textAlign: 'center' }}>
                <h3 style={{ marginBottom: 16 }}>Assessment Completed!</h3>
                <p style={{ fontSize: 24, fontWeight: 600, color: '#2563eb', marginBottom: 24 }}>
                  Your Score: {assessmentScore}%
                </p>
                <button
                  onClick={handleCloseAssessment}
                  style={{
                    padding: '8px 16px',
                    borderRadius: 8,
                    border: 'none',
                    background: '#2563eb',
                    color: '#fff',
                    cursor: 'pointer'
                  }}
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );

  // Add this to your tab rendering logic
  const renderTabContent = () => {
    switch (tab) {
      case 'assessments':
        return renderAssessmentsTab();
      // ... other cases ...
      case 'reports':
        return (
          <div style={{ background: '#fff', borderRadius: 20, padding: '30px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', color: '#1e293b' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ fontSize: 24, fontWeight: 700, color: '#1e293b' }}>Reports</h2>
              <div style={{ display: 'flex', gap: 12 }}>
                <select
                  onChange={(e) => setStatusFilter(e.target.value)}
                  value={statusFilter}
                  style={{
                    padding: '8px 16px',
                    borderRadius: 8,
                    border: '1px solid #e2e8f0',
                    background: '#fff',
                    color: '#475569',
                    fontSize: 14
                  }}
                >
                  <option value="">All Statuses</option>
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {reports.length === 0 ? (
                <div style={{ 
                  padding: '32px', 
                  background: '#f8fafc', 
                  borderRadius: 12, 
                  textAlign: 'center',
                  color: '#64748b',
                  border: '1px dashed #cbd5e1'
                }}>
                  <FaFileAlt style={{ fontSize: 32, color: '#94a3b8', marginBottom: 12 }} />
                  <p style={{ fontSize: 16, marginBottom: 8 }}>No reports found</p>
                  <p style={{ fontSize: 14 }}>Reports you submit for your internships will appear here</p>
                </div>
              ) : (
                reports.map(report => (
                  <div key={report.id} style={{
                    background: '#f8fafc',
                    padding: '20px',
                    borderRadius: 12,
                    border: '1px solid #e2e8f0'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                      <div>
                        <h3 style={{ color: '#1e293b', fontSize: 18, fontWeight: 600, marginBottom: 4 }}>{report.title}</h3>
                        <p style={{ color: '#475569', fontSize: 14, marginBottom: 8 }}>
                          <FaBuilding style={{ marginRight: 6 }} /> {report.company}
                        </p>
                      </div>
                      <span style={{
                        background: report.status === 'Pending' ? '#fef3c7' : 
                                   report.status === 'Draft' ? '#f1f5f9' :
                                   report.status === 'Submitted' ? '#e0e7ff' :
                                   report.status === 'Approved' ? '#dcfce7' : '#fee2e2',
                        color: report.status === 'Pending' ? '#d97706' :
                               report.status === 'Draft' ? '#475569' :
                               report.status === 'Submitted' ? '#2563eb' :
                               report.status === 'Approved' ? '#16a34a' : '#dc2626',
                        padding: '4px 12px',
                        borderRadius: 999,
                        fontSize: 12,
                        fontWeight: 500
                      }}>
                        {report.status}
                      </span>
                    </div>
                    
                    <div style={{ display: 'flex', gap: 16, marginBottom: 12, flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <FaCalendarAlt style={{ color: '#64748b' }} />
                        <span style={{ color: '#64748b', fontSize: 14 }}>Submitted: {report.submissionDate ? new Date(report.submissionDate).toLocaleDateString() : 'Not submitted yet'}</span>
                      </div>
                    </div>

                    <div style={{ marginTop: 12 }}>
                      <p style={{ color: '#64748b', fontSize: 14 }}>
                        {report.status === 'Pending' && 'Your report is pending review.'}
                        {report.status === 'Draft' && 'Your report is in draft state. Submit when ready.'}
                        {report.status === 'Submitted' && 'Your report has been submitted and is awaiting review.'}
                        {report.status === 'Approved' && 'Your report has been approved.'}
                        {report.status === 'Rejected' && 'Your report needs revision. Please check the feedback.'}
                      </p>
                      {(report.status === 'Rejected' || report.status === 'Flagged') && (
                        <div style={{ 
                          marginTop: 8, 
                          padding: 12, 
                          background: report.status === 'Rejected' ? '#fee2e2' : '#fef3c7',
                          borderRadius: 6,
                          border: `1px solid ${report.status === 'Rejected' ? '#fecaca' : '#fde68a'}`
                        }}>
                          <p style={{ 
                            color: report.status === 'Rejected' ? '#dc2626' : '#d97706',
                            fontSize: 14,
                            marginBottom: 4,
                            fontWeight: 500
                          }}>
                            {report.status === 'Rejected' ? 'Faculty Comments:' : 'SCAD Comments:'}
                          </p>
                          <p style={{ 
                            color: report.status === 'Rejected' ? '#991b1b' : '#92400e',
                            fontSize: 14,
                            lineHeight: 1.5
                          }}>
                            {report.status === 'Rejected' 
                              ? 'The report lacks sufficient technical details about the implementation process. Please include more information about the technologies used and challenges faced during the internship.'
                              : 'The report needs additional clarification regarding the learning outcomes and their alignment with academic objectives. Please elaborate on how this internship contributed to your academic development.'}
                          </p>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => {
                        setSelectedReport(report);
                        setShowReportModal(true);
                      }}
                      style={{
                        background: '#2563eb',
                        color: '#fff',
                        padding: '8px 16px',
                        borderRadius: 8,
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: 14,
                        fontWeight: 500,
                        marginTop: 16,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        width: 'fit-content'
                      }}
                    >
                      <FaEye /> View Report
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        );
      // ... other cases ...
      default:
        return null;
    }
  };

  const navigate = useNavigate();

  // Add state for incoming call
  const [incomingCall, setIncomingCall] = useState({
    isRinging: false,
    caller: 'SCAD Office',
    reason: 'Career Path Discussion'
  });

  // Add function to handle incoming call
  const handleIncomingCall = () => {
    setIncomingCall(prev => ({ ...prev, isRinging: true }));
  };

  // Add function to handle call acceptance
  const handleAcceptIncomingCall = () => {
    setIncomingCall(prev => ({ ...prev, isRinging: false }));
    navigate('/videocall');
  };

  // Add function to handle call rejection
  const handleRejectIncomingCall = () => {
    setIncomingCall(prev => ({ ...prev, isRinging: false }));
  };

  // Add useEffect to simulate incoming call after 2 minutes
  useEffect(() => {
    const timer = setTimeout(() => {
      handleIncomingCall();
    }, 2 * 60 * 1000); // 2 minutes
    return () => clearTimeout(timer);
  }, []);

  const [myInternshipSearch, setMyInternshipSearch] = useState('');
  const [myInternshipStartDate, setMyInternshipStartDate] = useState('');
  const [myInternshipEndDate, setMyInternshipEndDate] = useState('');

  const [showCoursesModal, setShowCoursesModal] = useState(false);
  const [selectedCoursesForReport, setSelectedCoursesForReport] = useState([]);

  const [showFinalizedReport, setShowFinalizedReport] = useState(false);

  const [showCommentModal, setShowCommentModal] = useState(false);
  const [appealMessage, setAppealMessage] = useState('');

  return (
    <div style={{ 
      minHeight: '100vh',
      width: '100vw',
      display: 'flex',
      background: 'linear-gradient(120deg, #1e3a8a 0%, #2563eb 50%, #7c3aed 100%)',
      fontFamily: 'Segoe UI, Arial, sans-serif',
      padding: '20px',
      position: 'relative'
    }}>
      {/* Left Side: Student Info */}
      <div style={{ 
        width: '400px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        color: '#fff',
        padding: '40px',
        position: 'fixed',
        height: '100vh',
        overflowY: 'auto',
        left: 20,
        top: 20,
        zIndex: 1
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
        <div style={{
          color: 'gold',
          fontWeight: 700,
          fontSize: 13,
          marginBottom: 10,
          textShadow: '0 1px 6px #f59e0b99',
          letterSpacing: 1,
          textAlign: 'center',
          width: '100%'
        }}>
          Congratulations! You've earned PRO Student status by completing a 3+ month internship.
        </div>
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
          <div style={{ marginBottom: 20 }}>
            <h4 style={{ color: '#fff', marginBottom: 10 }}>Job Interests</h4>
            <p><strong>Primary:</strong> {studentInfo.jobInterests.primary}</p>
            <p><strong>Secondary:</strong> {studentInfo.jobInterests.secondary.join(', ')}</p>
            <p><strong>Preferred Roles:</strong> {studentInfo.jobInterests.preferredRoles.join(', ')}</p>
            <p><strong>Preferred Industries:</strong> {studentInfo.jobInterests.preferredIndustries.join(', ')}</p>
          </div>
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
          onClick={handleEditProfile}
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
        width: 'calc(100% - 440px)', // Account for left sidebar (400px) + padding (40px)
        position: 'relative',
        marginLeft: '420px', // Account for left sidebar (400px) + padding (20px)
        zIndex: 1
      }}>
        {/* Navigation Tabs - Fixed at top */}
        <div style={{
          position: 'fixed',
          top: 20,
          left: '445px', // Account for left sidebar (400px) + padding (20px)
          right: '20px',
          zIndex: 1000,
          background: '#fff',
          borderRadius: 20,
          padding: '20px 30px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          width: 'calc(100% - 440px)', // Account for left sidebar (400px) + padding (40px)
          maxWidth: '1200px'
        }}>
          {/* Left Arrow */}
          <button
            onClick={() => {
              const tabsContainer = document.getElementById('tabs-container');
              tabsContainer.scrollBy({ left: -200, behavior: 'smooth' });
            }}
            style={{
              position: 'absolute',
              left: 10,
              top: '50%',
              transform: 'translateY(-50%)',
              background: '#f8fafc',
              border: 'none',
              borderRadius: '50%',
              width: 32,
              height: 32,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 1,
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
          >
            <FaChevronLeft style={{ color: '#64748b' }} />
          </button>

          {/* Right Arrow */}
          <button
            onClick={() => {
              const tabsContainer = document.getElementById('tabs-container');
              tabsContainer.scrollBy({ left: 200, behavior: 'smooth' });
            }}
            style={{
              position: 'absolute',
              right: 10,
              top: '50%',
              transform: 'translateY(-50%)',
              background: '#f8fafc',
              border: 'none',
              borderRadius: '50%',
              width: 32,
              height: 32,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 1,
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
          >
            <FaChevronRight style={{ color: '#64748b' }} />
          </button>

          {/* Tabs Container */}
          <div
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
            {[
              { icon: FaUserGraduate, label: 'Profile', id: 'profile' },
              { icon: FaBuilding, label: 'Suggested Companies', id: 'suggested' },
              { icon: FaSearch, label: 'Find Internships', id: 'find-internships' },
              { icon: FaBookmark, label: 'My Applications', id: 'applications' },
              { icon: FaSyncAlt, label: 'My Internships', id: 'myinternships' },
              { icon: FaFileAlt, label: 'Reports', id: 'reports' },
              { icon: FaChartBar, label: 'Evaluation and Reporting', id: 'completed' },
              { icon: FaBell, label: 'Notifications', id: 'notifications', badge: unreadCount },
              { icon: FaCalendarAlt, label: 'Appointments', id: 'appointments' },
              { icon: FaClipboardCheck, label: 'Assessments', id: 'assessments' },
              { icon: FaUsers, label: 'Workshops', id: 'workshops' },
              { icon: FaEye, label: 'Company Views', id: 'company-views' },
              { icon: FaVideo, label: 'Internship Video', id: 'internshipVideo' }
            ].map(({ icon: Icon, label, id, badge }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 16px',
                  background: tab === id ? '#2563eb' : 'transparent',
                  color: tab === id ? '#fff' : '#64748b',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s',
                  flexShrink: 0,
                  '&:hover': {
                    background: tab === id ? '#2563eb' : '#f8fafc',
                    color: tab === id ? '#fff' : '#1e293b'
                  }
                }}
              >
                <Icon style={{ fontSize: 16 }} />
                {label}
                {badge && <span style={{ background: '#dc2626', color: '#fff', padding: '2px 6px', borderRadius: '50%', fontSize: '12px', marginLeft: '4px' }}>{badge}</span>}
              </button>
            ))}
          </div>
        </div>

        {/* Content Container - Add top margin to account for fixed tabs */}
        <div style={{ marginTop: '100px' }}>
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
              <div style={{ marginBottom: 24 }}>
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

              {/* Certifications Section */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <h3 style={{ color: '#475569' }}>Certifications</h3>
                  <button
                    onClick={() => {
                      setEditingCertification(null);
                      setCertificationForm({
                        name: '',
                        issuer: '',
                        date: '',
                        skills: []
                      });
                      setShowEditCertificationModal(true);
                    }}
                    style={{
                      background: '#2563eb',
                      color: '#fff',
                      border: 'none',
                      padding: '8px 16px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <FaPlus /> Add Certification
                  </button>
                </div>
                <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                  {certifications.map((cert) => (
                    <div key={cert.id} style={{
                      background: '#f8fafc',
                      padding: '20px',
                      borderRadius: 12,
                      flex: '1 1 300px',
                      border: '1px solid #e2e8f0',
                      position: 'relative'
                    }}>
                      <div style={{ position: 'absolute', top: 12, right: 12, display: 'flex', gap: 8 }}>
                        <button
                          onClick={() => handleEditCertification(cert)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#2563eb',
                            cursor: 'pointer',
                            padding: '4px'
                          }}
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDeleteCertification(cert.id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#ef4444',
                            cursor: 'pointer',
                            padding: '4px'
                          }}
                        >
                          <FaTimesCircle />
                        </button>
                      </div>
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

              {/* Projects Section */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <h3 style={{ color: '#475569' }}>Projects</h3>
                  <button
                    onClick={() => {
                      setEditingProject(null);
                      setProjectForm({
                        name: '',
                        description: '',
                        technologies: [],
                        github: '',
                        demo: ''
                      });
                      setShowEditProjectModal(true);
                    }}
                    style={{
                      background: '#2563eb',
                      color: '#fff',
                      border: 'none',
                      padding: '8px 16px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <FaPlus /> Add Project
                  </button>
                </div>
                <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                  {projects.map((project) => (
                    <div key={project.id} style={{
                      background: '#f8fafc',
                      padding: '20px',
                      borderRadius: 12,
                      flex: '1 1 300px',
                      border: '1px solid #e2e8f0',
                      position: 'relative'
                    }}>
                      <div style={{ position: 'absolute', top: 12, right: 12, display: 'flex', gap: 8 }}>
                        <button
                          onClick={() => handleEditProject(project)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#2563eb',
                            cursor: 'pointer',
                            padding: '4px'
                          }}
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDeleteProject(project.id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#ef4444',
                            cursor: 'pointer',
                            padding: '4px'
                          }}
                        >
                          <FaTimesCircle />
                        </button>
                      </div>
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

              {/* Internships Section */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <h3 style={{ color: '#475569' }}>Internships</h3>
                  <button
                    onClick={handleAddInternship}
                    style={{
                      padding: '8px 16px',
                      background: '#2563eb',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <FaPlus /> Add Internship
                  </button>
                </div>
                <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                  {studentInfo.internships.map((internship, index) => (
                    <div key={index} style={{
                      background: '#f8fafc',
                      padding: '20px',
                      borderRadius: 12,
                      flex: '1 1 300px',
                      border: '1px solid #e2e8f0',
                      position: 'relative'
                    }}>
                      <div style={{ position: 'absolute', top: 12, right: 12, display: 'flex', gap: 8 }}>
                        <button
                          onClick={() => handleEditInternship(internship)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#2563eb',
                            cursor: 'pointer',
                            padding: '4px'
                          }}
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDeleteInternship(internship.id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#ef4444',
                            cursor: 'pointer',
                            padding: '4px'
                          }}
                        >
                          <FaTimesCircle />
                        </button>
                      </div>
                      <h3 style={{ color: '#1e293b', marginBottom: 12 }}>{internship.role}</h3>
                      <p style={{ color: '#475569', marginBottom: 8 }}>{internship.company}</p>
                      <p style={{ color: '#64748b', fontSize: 14 }}>Duration: {internship.duration}</p>
                      <div style={{ marginTop: 12 }}>
                        <h4 style={{ color: '#475569', marginBottom: 8 }}>Responsibilities:</h4>
                        <ul style={{ margin: 0, paddingLeft: 20, color: '#64748b' }}>
                          {internship.responsibilities.map((resp, idx) => (
                            <li key={idx}>{resp}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Part-time Jobs Section */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <h3 style={{ color: '#475569' }}>Part-time Jobs</h3>
                  <button
                    onClick={handleAddJob}
                    style={{
                      padding: '8px 16px',
                      background: '#2563eb',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <FaPlus /> Add Job
                  </button>
                </div>
                <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                  {studentInfo.partTimeJobs.map((job, index) => (
                    <div key={index} style={{
                      background: '#f8fafc',
                      padding: '20px',
                      borderRadius: 12,
                      flex: '1 1 300px',
                      border: '1px solid #e2e8f0',
                      position: 'relative'
                    }}>
                      <div style={{ position: 'absolute', top: 12, right: 12, display: 'flex', gap: 8 }}>
                        <button
                          onClick={() => handleEditJob(job)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#2563eb',
                            cursor: 'pointer',
                            padding: '4px'
                          }}
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDeleteJob(job.id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#ef4444',
                            cursor: 'pointer',
                            padding: '4px'
                          }}
                        >
                          <FaTimesCircle />
                        </button>
                      </div>
                      <h3 style={{ color: '#1e293b', marginBottom: 12 }}>{job.role}</h3>
                      <p style={{ color: '#475569', marginBottom: 8 }}>{job.company}</p>
                      <p style={{ color: '#64748b', fontSize: 14 }}>Duration: {job.duration}</p>
                      <div style={{ marginTop: 12 }}>
                        <h4 style={{ color: '#475569', marginBottom: 8 }}>Responsibilities:</h4>
                        <ul style={{ margin: 0, paddingLeft: 20, color: '#64748b' }}>
                          {job.responsibilities.map((resp, idx) => (
                            <li key={idx}>{resp}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Activities Section */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <h3 style={{ color: '#475569' }}>Activities</h3>
                  <button
                    onClick={handleAddActivity}
                    style={{
                      padding: '8px 16px',
                      background: '#2563eb',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <FaPlus /> Add Activity
                  </button>
                </div>
                <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                  {studentInfo.activities.map((activity, index) => (
                    <div key={index} style={{
                      background: '#f8fafc',
                      padding: '20px',
                      borderRadius: 12,
                      flex: '1 1 300px',
                      border: '1px solid #e2e8f0',
                      position: 'relative'
                    }}>
                      <div style={{ position: 'absolute', top: 12, right: 12, display: 'flex', gap: 8 }}>
                        <button
                          onClick={() => handleEditActivity(activity)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#2563eb',
                            cursor: 'pointer',
                            padding: '4px'
                          }}
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDeleteActivity(activity.id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#ef4444',
                            cursor: 'pointer',
                            padding: '4px'
                          }}
                        >
                          <FaTimesCircle />
                        </button>
                      </div>
                      <h3 style={{ color: '#1e293b', marginBottom: 12 }}>{activity.name}</h3>
                      <p style={{ color: '#475569', marginBottom: 8 }}>Role: {activity.role}</p>
                      <p style={{ color: '#64748b', fontSize: 14 }}>Duration: {activity.duration}</p>
                      <div style={{ marginTop: 12 }}>
                        <h4 style={{ color: '#475569', marginBottom: 8 }}>Responsibilities:</h4>
                        <ul style={{ margin: 0, paddingLeft: 20, color: '#64748b' }}>
                          {activity.responsibilities.map((resp, idx) => (
                            <li key={idx}>{resp}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Add Assessment Scores Section */}
              {sharedScores.length > 0 && (
                <div style={{ marginTop: 24 }}>
                  <h3 style={{ marginBottom: 12, color: '#475569' }}>Shared Assessment Scores</h3>
                  <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                    {assessments
                      .filter(assessment => sharedScores.includes(assessment.id))
                      .map(assessment => (
                        <div key={assessment.id} style={{
                          background: '#f8fafc',
                          padding: '20px',
                          borderRadius: 12,
                          flex: '1 1 300px',
                          border: '1px solid #e2e8f0'
                        }}>
                          <h4 style={{ color: '#1e293b', marginBottom: 8 }}>{assessment.title}</h4>
                          <p style={{ color: '#475569', marginBottom: 8 }}>{assessment.company}</p>
                          <div style={{ 
                            background: '#e0e7ff',
                            color: '#2563eb',
                            padding: '8px 16px',
                            borderRadius: 999,
                            fontSize: 16,
                            fontWeight: 600,
                            display: 'inline-block'
                          }}>
                            Score: {assessment.score}%
                          </div>
                          <p style={{ color: '#64748b', fontSize: 14, marginTop: 8 }}>
                            Completed: {assessment.completedDate}
                          </p>
                        </div>
                      ))}
                  </div>
                </div>
              )}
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
                  <FaPlus /> Book New Appointment
                </button>
              </div>

              {/* Appointment Requests Section */}
              <div style={{ marginBottom: 32 }}>
                <h3 style={{ color: '#1e293b', fontSize: 18, marginBottom: 16 }}>Appointment Requests</h3>
                {appointmentRequests.length === 0 ? (
                  <p style={{ color: '#64748b', textAlign: 'center' }}>No pending appointment requests</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {appointmentRequests.map((request) => (
                      <div key={request.id} style={{
                        background: '#f8fafc',
                        padding: '20px',
                        borderRadius: 12,
                        border: '1px solid #e2e8f0'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                              <p style={{ color: '#1e293b', fontWeight: 500 }}>{request.requestedBy}</p>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                <span style={{
                                  width: 8,
                                  height: 8,
                                  borderRadius: '50%',
                                  background: request.isOnline ? '#16a34a' : '#64748b'
                                }} />
                                <span style={{ 
                                  color: request.isOnline ? '#16a34a' : '#64748b',
                                  fontSize: 12
                                }}>
                                  {request.isOnline ? 'Online' : `Last seen ${request.lastSeen}`}
                                </span>
                              </div>
                            </div>
                            <p style={{ color: '#475569' }}>Date: {request.date}</p>
                            <p style={{ color: '#475569' }}>Time: {request.time}</p>
                            <p style={{ color: '#64748b', fontSize: 14 }}>Reason: {request.reason}</p>
                            <p style={{ color: '#64748b', fontSize: 14 }}>Type: {request.type}</p>
                          </div>
                          <div style={{ display: 'flex', gap: 8 }}>
                            {request.status === 'pending' && (
                              <>
                                <button
                                  onClick={() => handleAcceptRequest(request.id)}
                                  style={{
                                    background: '#16a34a',
                                    color: '#fff',
                                    padding: '6px 12px',
                                    borderRadius: 6,
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontSize: 14
                                  }}
                                >
                                  Accept
                                </button>
                                <button
                                  onClick={() => handleRejectRequest(request.id)}
                                  style={{
                                    background: '#dc2626',
                                    color: '#fff',
                                    padding: '6px 12px',
                                    borderRadius: 6,
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontSize: 14
                                  }}
                                >
                                  Reject
                                </button>
                              </>
                            )}
                            <span style={{
                              background: request.status === 'pending' ? '#fef3c7' : 
                                        request.status === 'accepted' ? '#dcfce7' : '#fee2e2',
                              color: request.status === 'pending' ? '#d97706' :
                                    request.status === 'accepted' ? '#16a34a' : '#dc2626',
                              padding: '4px 8px',
                              borderRadius: 999,
                              fontSize: 12,
                              fontWeight: 500
                            }}>
                              {request.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* My Appointments Section */}
              <div>
                <h3 style={{ color: '#1e293b', fontSize: 18, marginBottom: 16 }}>My Appointments</h3>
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
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                              <p style={{ color: '#1e293b', fontWeight: 500 }}>SCAD Office</p>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                <span style={{
                                  width: 8,
                                  height: 8,
                                  borderRadius: '50%',
                                  background: appointment.isOnline ? '#16a34a' : '#64748b'
                                }} />
                                <span style={{ 
                                  color: appointment.isOnline ? '#16a34a' : '#64748b',
                                  fontSize: 12
                                }}>
                                  {appointment.isOnline ? 'Online' : `Last seen ${appointment.lastSeen}`}
                                </span>
                              </div>
                            </div>
                            <p style={{ color: '#475569' }}>Date: {appointment.date}</p>
                          <p style={{ color: '#475569' }}>Time: {appointment.time}</p>
                          <p style={{ color: '#64748b', fontSize: 14 }}>Reason: {appointment.reason}</p>
                            <p style={{ color: '#64748b', fontSize: 14 }}>Type: {appointment.type}</p>
                        </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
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
                            {appointment.status === 'accepted' && appointment.type === 'online' && (
                              <button
                                onClick={() => handleStartAppointmentCall(appointment)}
                                style={{
                                  background: '#2563eb',
                                  color: '#fff',
                                  padding: '8px 16px',
                                  borderRadius: 8,
                                  border: 'none',
                                  cursor: 'pointer',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 8,
                                  fontSize: 14,
                                  fontWeight: 500
                                }}
                              >
                                <FaVideo /> Start Call
                              </button>
                            )}
                        </div>
                      </div>
                    </div>
                  ))}
                  </div>
                )}
              </div>

              {/* Appointment Booking Modal */}
              {showAppointmentModal && (
                <div style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'rgba(0, 0, 0, 0.8)',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  zIndex: 1000
                }}>
                  <div style={{
                    background: '#fff',
                    padding: '30px',
                    borderRadius: 12,
                    width: '90%',
                    maxWidth: '500px'
                  }}>
                    <h3 style={{ color: '#1e293b', fontSize: 20, marginBottom: 20 }}>Book New Appointment</h3>
                    <form onSubmit={handleBookAppointment}>
                      <div style={{ marginBottom: 16 }}>
                        <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Date</label>
                        <input
                          type="date"
                          name="date"
                          value={appointmentForm.date}
                          onChange={handleAppointmentFormChange}
                          required
                          style={{
                            width: '100%',
                            padding: '8px',
                            borderRadius: 6,
                            border: '1px solid #e2e8f0'
                          }}
                        />
                      </div>
                      <div style={{ marginBottom: 16 }}>
                        <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Time</label>
                        <input
                          type="time"
                          name="time"
                          value={appointmentForm.time}
                          onChange={handleAppointmentFormChange}
                          required
                          style={{
                            width: '100%',
                            padding: '8px',
                            borderRadius: 6,
                            border: '1px solid #e2e8f0'
                          }}
                        />
                      </div>
                      <div style={{ marginBottom: 16 }}>
                        <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Reason</label>
                        <textarea
                          name="reason"
                          value={appointmentForm.reason}
                          onChange={handleAppointmentFormChange}
                          required
                          style={{
                            width: '100%',
                            padding: '8px',
                            borderRadius: 6,
                            border: '1px solid #e2e8f0',
                            minHeight: '100px'
                          }}
                          placeholder="Please describe the reason for your appointment..."
                        />
                      </div>
                      <div style={{ marginBottom: 24 }}>
                        <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Appointment Type</label>
                        <select
                          name="type"
                          value={appointmentForm.type}
                          onChange={handleAppointmentFormChange}
                          style={{
                            width: '100%',
                            padding: '8px',
                            borderRadius: 6,
                            border: '1px solid #e2e8f0'
                          }}
                        >
                          <option value="online">Online</option>
                          <option value="in-person">In-person</option>
                        </select>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
                        <button
                          type="button"
                          onClick={() => setShowAppointmentModal(false)}
                          style={{
                            background: '#64748b',
                            color: '#fff',
                            padding: '8px 16px',
                            borderRadius: 6,
                            border: 'none',
                            cursor: 'pointer'
                          }}
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          style={{
                            background: '#2563eb',
                            color: '#fff',
                            padding: '8px 16px',
                            borderRadius: 6,
                            border: 'none',
                            cursor: 'pointer'
                          }}
                        >
                          Book Appointment
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === 'assessments' && (
            renderAssessmentsTab()
          )}

          {tab === 'workshops' && (
            <div style={{ background: '#fff', borderRadius: 20, padding: '30px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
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

          {tab === 'internshipVideo' && (
            <div style={{ background: '#fff', borderRadius: 20, padding: '30px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
              <h2 style={{ marginBottom: 24, color: '#1e293b', fontSize: 24 }}>Internship Video</h2>
              <p style={{ marginBottom: 16, color: '#475569' }}>
                Watch this short video to learn about the kinds of internships that count towards your internship requirement based on your major.
              </p>
              <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', maxWidth: '100%', marginBottom: 16 }}>
                <iframe
                  src="https://www.youtube.com/embed/6y74uab34wg?si=wSFAA-AuV6WpiQ28"
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                  allowFullScreen
                  title="Internship Video"
                />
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
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              marginBottom: 32
            }}>
              <div style={{ marginBottom: 18, display: 'flex', gap: 10 }}>
                <input style={{
                    flex: -1,
                    minWidth: '200px',
                    padding: '10px 16px',
                    borderRadius: 8,
                    border: '1px solid #e2e8f0',
                    fontSize: 14,
                    color: '#1e293b',
                    background: '#f8fafc'
                  }} className="explore-pill" placeholder="Search reports" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                <select style={{
                    padding: '10px 16px',
                    borderRadius: 8,
                    border: '1px solid #e2e8f0',
                    fontSize: 14,
                    color: '#1e293b',
                    background: '#f8fafc',
                    minWidth: '150px'
                  }}className="explore-pill" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                  <option value=''>All Statuses</option>
                  <option value='Submitted'>Submitted</option>
                  <option value='Draft'>Draft</option>
                </select>
              </div>
              <ul className="student-card-list" style={{ padding: 0, margin: 0 }}>
                {filteredReports.map(r => (
                  <li key={r.id} className={`report-card ${r.status.toLowerCase()}`} style={{
                    background: r.status === 'Rejected' ? '#fef2f2' : r.status === 'Flagged' ? '#fffbeb' : '#f8fafc',
                    borderLeft: r.status === 'Rejected' ? '4px solid #ef4444' : r.status === 'Flagged' ? '4px solid #fbbf24' : '1.5px solid #e0e7ff',
                    borderRadius: 14,
                    boxShadow: '0 2px 8px #2563eb11',
                    padding: '22px 28px',
                    marginBottom: 28,
                    color: '#1e293b',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    transition: 'box-shadow 0.2s',
                    position: 'relative'
                  }}>
                    <div className="report-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <div>
                        <div className="report-title" style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', marginBottom: 2 }}>{r.title}</div>
                        <div className="report-meta" style={{ color: '#475569', fontSize: 14, marginBottom: 4 }}>
                          <FaBuilding style={{ marginRight: 6 }} /> {r.company} &nbsp; | &nbsp;
                          <FaCalendarAlt style={{ marginRight: 6 }} /> Submitted: {r.submissionDate ? new Date(r.submissionDate).toLocaleDateString() : 'N/A'}
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className={`status-badge ${r.status.toLowerCase()}`} style={{
                          fontSize: 14,
                          padding: '6px 16px',
                          borderRadius: 8,
                          fontWeight: 600,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          background: r.status === 'Rejected' ? '#fee2e2' : r.status === 'Flagged' ? '#fef3c7' : '#f1f5f9',
                          color: r.status === 'Rejected' ? '#ef4444' : r.status === 'Flagged' ? '#f59e42' : '#475569',
                          boxShadow: r.status === 'Rejected' || r.status === 'Flagged' ? '0 0 0 2px #fff' : undefined
                        }}>
                          {r.status === 'Rejected' && <FaTimesCircle style={{ color: '#ef4444' }} />}
                          {r.status === 'Flagged' && <FaExclamationTriangle style={{ color: '#f59e42' }} />}
                          {r.status}
                        </div>
                        <button
                          onClick={() => {
                            const content = `Title: ${r.title}\nCompany: ${r.company}\nSubmission Date: ${r.submissionDate ? new Date(r.submissionDate).toLocaleDateString() : 'N/A'}\nStatus: ${r.status}\n\nDetails:\n${r.details}`;
                            const blob = new Blob([content], { type: 'application/pdf' });
                            const link = document.createElement('a');
                            link.href = URL.createObjectURL(blob);
                            link.download = `${r.title || 'report'}.pdf`;
                            link.click();
                          }}
                          style={{
                            background: '#2563eb',
                            color: '#fff',
                            border: 'none',
                            borderRadius: 6,
                            padding: '8px 14px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                            fontWeight: 500
                          }}
                          title="Download as PDF"
                        >
                          <FaDownload /> PDF
                        </button>
                        {(r.status === 'Rejected' || r.status === 'Flagged') && (
                          <button
                            onClick={() => {
                              setSelectedReport(r);
                              setShowAppealModal(true);
                            }}
                            style={{
                              background: '#f59e0b',
                              color: '#fff',
                              border: 'none',
                              borderRadius: 6,
                              padding: '8px 14px',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: 6,
                              fontWeight: 500
                            }}
                            title="Appeal Report"
                          >
                            <FaGavel /> Appeal
                          </button>
                        )}
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', gap: 16, marginBottom: 12, flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <FaCalendarAlt style={{ color: '#64748b' }} />
                        <span style={{ color: '#64748b', fontSize: 14 }}>Submitted: {r.submissionDate ? new Date(r.submissionDate).toLocaleDateString() : 'Not submitted yet'}</span>
                      </div>
                    </div>

                    <div style={{ marginTop: 12 }}>
                      <p style={{ color: '#64748b', fontSize: 14 }}>
                        {r.status === 'Pending' && 'Your report is pending review.'}
                        {r.status === 'Draft' && 'Your report is in draft state. Submit when ready.'}
                        {r.status === 'Submitted' && 'Your report has been submitted and is awaiting review.'}
                        {r.status === 'Approved' && 'Your report has been approved.'}
                        {r.status === 'Rejected' && 'Your report needs revision. Please check the feedback.'}
                      </p>
                      {(r.status === 'Rejected' || r.status === 'Flagged') && (
                        <div style={{ 
                          marginTop: 8, 
                          padding: 12, 
                          background: r.status === 'Rejected' ? '#fee2e2' : '#fef3c7',
                          borderRadius: 6,
                          border: `1px solid ${r.status === 'Rejected' ? '#fecaca' : '#fde68a'}`
                        }}>
                          <p style={{ 
                            color: r.status === 'Rejected' ? '#dc2626' : '#d97706',
                            fontSize: 14,
                            marginBottom: 4,
                            fontWeight: 500
                          }}>
                            {r.status === 'Rejected' ? 'Faculty Comments:' : 'SCAD Comments:'}
                          </p>
                          <p style={{ 
                            color: r.status === 'Rejected' ? '#991b1b' : '#92400e',
                            fontSize: 14,
                            lineHeight: 1.5
                          }}>
                            {r.status === 'Rejected' 
                              ? 'The report lacks sufficient technical details about the implementation process. Please include more information about the technologies used and challenges faced during the internship.'
                              : 'The report needs additional clarification regarding the learning outcomes and their alignment with academic objectives. Please elaborate on how this internship contributed to your academic development.'}
                          </p>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => {
                        setSelectedReport(r);
                        setShowReportModal(true);
                      }}
                      style={{
                        background: '#2563eb',
                        color: '#fff',
                        padding: '8px 16px',
                        borderRadius: 8,
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: 14,
                        fontWeight: 500,
                        marginTop: 16,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        width: 'fit-content'
                      }}
                    >
                      <FaEye /> View Report
                    </button>
                  </li>
                ))}
              </ul>
              <style>{`
                .report-card:hover { box-shadow: 0 4px 16px #2563eb22; }
                .status-badge.rejected { color: #ef4444 !important; background: #fee2e2 !important; }
                .status-badge.flagged { color: #f59e42 !important; background: #fef3c7 !important; }
                .button-group .btn { transition: background 0.2s, box-shadow 0.2s; }
                .button-group .btn:active { box-shadow: 0 2px 8px #2563eb33; }
              `}</style>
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
                {studentNotifications.length === 0 && <div style={{ color: '#64748b' }}>No notifications yet.</div>}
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
                {/* Show report status notifications if any */}
                {reportStatusNotifications.map(n => (
                  <div key={n.id} style={{ background: '#f8fafc', padding: '20px', borderRadius: 12, borderLeft: n.status === 'accepted' ? '6px solid #059669' : n.status === 'flagged' ? '6px solid #fbbf24' : '6px solid #dc2626', border: '1px solid #e2e8f0', marginTop: 8 }}>
                    <div style={{ fontWeight: 600, fontSize: 16, color: n.status === 'accepted' ? '#059669' : n.status === 'flagged' ? '#fbbf24' : '#dc2626', marginBottom: 4 }}>{n.message}</div>
                    <div style={{ fontSize: 13, color: '#64748b' }}>{n.date}</div>
                    {n.comment && (['flagged', 'rejected'].includes(n.status)) && (
                      <div style={{ fontSize: 14, color: '#dc2626', marginTop: 6 }}><b>Faculty Comments:</b> {n.comment}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'suggested' && (
            <div style={{
              background: '#fff',
              borderRadius: 20,
              padding: '30px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}>
              <h2 style={{ marginBottom: 24, color: '#1e293b', fontSize: 24 }}>Suggested Companies</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {suggestedCompanies.map(company => (
                  <div key={company.id} style={{
                    background: '#f8fafc',
                    padding: '20px',
                    borderRadius: 12,
                    border: '1px solid #e2e8f0'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
                      <div style={{ 
                        fontSize: 32, 
                        background: '#e0e7ff', 
                        padding: '12px', 
                        borderRadius: 12,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 56,
                        height: 56
                      }}>
                        {company.logo}
                      </div>
                      <div>
                        <h3 style={{ color: '#1e293b', fontSize: 18, fontWeight: 600, marginBottom: 4 }}>{company.name}</h3>
                        <p style={{ color: '#475569', fontSize: 14 }}>{company.industry}</p>
                      </div>
                    </div>
                    <p style={{ color: '#64748b', fontSize: 14 }}>{company.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'find-internships' && (
            <div style={{
              background: '#fff',
              borderRadius: 20,
              padding: '30px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}>
              <h2 style={{ marginBottom: 24, color: '#1e293b', fontSize: 24 }}>Available Internships</h2>
              {/* Search and Filter Section */}
              <div style={{ marginBottom: 18, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <input
                  style={{
                    flex: 1,
                    minWidth: '200px',
                    padding: '10px 16px',
                    borderRadius: 8,
                    border: '1px solid #e2e8f0',
                    fontSize: 14,
                    color: '#1e293b',
                    background: '#f8fafc'
                  }}
                  placeholder="Search internships..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                />
                <select
                  style={{
                    padding: '10px 16px',
                    borderRadius: 8,
                    border: '1px solid #e2e8f0',
                    fontSize: 14,
                    color: '#1e293b',
                    background: '#f8fafc',
                    minWidth: '150px'
                  }}
                  value={industryFilter}
                  onChange={e => setIndustryFilter(e.target.value)}
                >
                  <option value=''>All Industries</option>
                  <option value='Software'>Software</option>
                  <option value='Telecommunications'>Telecommunications</option>
                  <option value='Engineering'>Engineering</option>
                </select>
                <select
                  style={{
                    padding: '10px 16px',
                    borderRadius: 8,
                    border: '1px solid #e2e8f0',
                    fontSize: 14,
                    color: '#1e293b',
                    background: '#f8fafc',
                    minWidth: '150px'
                  }}
                  value={durationFilter}
                  onChange={e => setDurationFilter(e.target.value)}
                >
                  <option value=''>All Durations</option>
                  <option value='2 months'>2 months</option>
                  <option value='3 months'>3 months</option>
                  <option value='4 months'>4 months</option>
                </select>
                <select
                  style={{
                    padding: '10px 16px',
                    borderRadius: 8,
                    border: '1px solid #e2e8f0',
                    fontSize: 14,
                    color: '#1e293b',
                    background: '#f8fafc',
                    minWidth: '150px'
                  }}
                  value={paidFilter}
                  onChange={e => setPaidFilter(e.target.value)}
                >
                  <option value=''>Paid or Unpaid</option>
                  <option value='paid'>Paid</option>
                  <option value='unpaid'>Unpaid</option>
                </select>
              </div>

              {/* Internships List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {filteredAvailableInternships.map(i => (
                  <div key={i.id} style={{
                    background: '#f8fafc',
                    padding: '20px',
                    borderRadius: 12,
                    border: '1px solid #e2e8f0',
                    cursor: 'pointer',
                    boxShadow: selectedInternship && selectedInternship.id === i.id ? '0 0 0 2px #2563eb' : undefined
                  }}
                  onClick={() => setSelectedInternship(i)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                      <div>
                        <h3 style={{ color: '#1e293b', fontSize: 18, fontWeight: 600, marginBottom: 4 }}>{i.title}</h3>
                        <p style={{ color: '#475569', fontSize: 14, marginBottom: 8 }}>
                          <FaBuilding style={{ marginRight: 6 }} /> {i.company}
                        </p>
                      </div>
                      <span style={{
                        background: i.status === 'Open' ? '#dcfce7' : '#fee2e2',
                        color: i.status === 'Open' ? '#16a34a' : '#dc2626',
                        padding: '4px 12px',
                        borderRadius: 999,
                        fontSize: 12,
                        fontWeight: 500
                      }}>
                        {i.status}
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: 16, marginBottom: 12, flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <FaClock style={{ color: '#64748b' }} />
                        <span style={{ color: '#64748b', fontSize: 14 }}>{i.duration}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <FaCalendarAlt style={{ color: '#64748b' }} />
                        <span style={{ color: '#64748b', fontSize: 14 }}>Start: {i.startDate}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <FaBuilding style={{ color: '#64748b' }} />
                        <span style={{ color: '#64748b', fontSize: 14 }}>{i.location} ({i.type})</span>
                      </div>
                    </div>

                    <div style={{ marginBottom: 16 }}>
                      <p style={{ color: '#475569', fontSize: 14, marginBottom: 4 }}><strong>Requirements:</strong></p>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        {i.requirements.split(', ').map((req, index) => (
                          <span key={index} style={{
                            background: '#e0e7ff',
                            color: '#2563eb',
                            padding: '4px 12px',
                            borderRadius: 999,
                            fontSize: 12,
                            fontWeight: 500
                          }}>
                            {req}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {/* Internship Details Modal */}
              {selectedInternship && (
                <div style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  width: '100vw',
                  height: '100vh',
                  background: 'rgba(0,0,0,0.3)',
                  zIndex: 2000,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }} onClick={() => setSelectedInternship(null)}>
                  <div style={{
                    background: '#fff',
                    borderRadius: 16,
                    padding: 32,
                    minWidth: 320,
                    maxWidth: 400,
                    width: '90%',
                    boxShadow: '0 8px 32px #0005',
                    position: 'relative'
                  }} onClick={e => e.stopPropagation()}>
                    <h2 style={{ color: '#2563eb', marginBottom: 16 }}>{selectedInternship.title}</h2>
                    <p><b>Company:</b> {selectedInternship.company}</p>
                    <p><b>Duration:</b> {selectedInternship.duration}</p>
                    <p><b>Paid:</b> {selectedInternship.paid ? 'Yes' : 'No'}</p>
                    <p><b>Location:</b> {selectedInternship.location} ({selectedInternship.type})</p>
                    <p><b>Requirements:</b> {selectedInternship.requirements}</p>
                    <p><b>Description:</b> {selectedInternship.description}</p>
                    
                    <div style={{ marginTop: 24 }}>
                      <h3 style={{ color: '#1e293b', marginBottom: 12 }}>Upload Documents</h3>
                      <div style={{ marginBottom: 16 }}>
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={handleFileUpload}
                          style={{
                            display: 'none'
                          }}
                          id="document-upload"
                        />
                        <label
                          htmlFor="document-upload"
                          style={{
                            display: 'inline-block',
                            padding: '8px 16px',
                            background: '#e0e7ff',
                            color: '#2563eb',
                            borderRadius: 8,
                            cursor: 'pointer',
                            fontSize: 14,
                            fontWeight: 500
                          }}
                        >
                          <FaDownload style={{ marginRight: 8 }} />
                          Upload CV/Resume
                        </label>
                      </div>
                      
                      {uploadedFiles.length > 0 && (
                        <div style={{ marginBottom: 16 }}>
                          <p style={{ color: '#475569', fontSize: 14, marginBottom: 8 }}>Uploaded Documents:</p>
                          {uploadedFiles.map((file, index) => (
                            <div key={index} style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 8,
                              background: '#f8fafc',
                              padding: '8px 12px',
                              borderRadius: 6,
                              marginBottom: 8
                            }}>
                              <FaFileAlt style={{ color: '#64748b' }} />
                              <span style={{ color: '#475569', fontSize: 14 }}>{file.name}</span>
                              <button
                                onClick={() => handleRemoveFile(index)}
                                style={{
                                  marginLeft: 'auto',
                                  background: 'none',
                                  border: 'none',
                                  color: '#ef4444',
                                  cursor: 'pointer',
                                  padding: 4
                                }}
                              >
                                <FaTimesCircle />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div style={{ marginTop: 24, display: 'flex', gap: 12 }}>
                      <button
                        onClick={() => {
                          setShowApplyModal(true);
                          setApplyInternship(selectedInternship);
                        }}
                        style={{
                          background: '#2563eb',
                          color: '#fff',
                          padding: '10px 20px',
                          borderRadius: 8,
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: 14,
                          fontWeight: 500,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8
                        }}
                      >
                        <FaCheckCircle /> Apply Now
                      </button>
                      <button
                        onClick={() => setSelectedInternship(null)}
                        style={{
                          background: '#f1f5f9',
                          color: '#475569',
                          padding: '10px 20px',
                          borderRadius: 8,
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: 14,
                          fontWeight: 500
                        }}
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === 'applications' && (
            <div style={{
              background: '#fff',
              borderRadius: 20,
              padding: '30px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}>
              <h2 style={{ marginBottom: 24, color: '#1e293b', fontSize: 24 }}>My Applications</h2>
              
              {/* Applications List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {applications.map(application => (
                  <div key={application.id} style={{
                    background: '#f8fafc',
                    padding: '20px',
                    borderRadius: 12,
                    border: '1px solid #e2e8f0'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                      <div>
                        <h3 style={{ color: '#1e293b', fontSize: 18, fontWeight: 600, marginBottom: 4 }}>{application.title}</h3>
                        <p style={{ color: '#475569', fontSize: 14, marginBottom: 8 }}>
                          <FaBuilding style={{ marginRight: 6 }} /> {application.company}
                        </p>
                      </div>
                      <span style={{
                        background: application.status === 'Pending' ? '#fef3c7' : 
                                   application.status === 'Finalized' ? '#e0e7ff' :
                                   application.status === 'Accepted' ? '#dcfce7' : '#fee2e2',
                        color: application.status === 'Pending' ? '#d97706' :
                               application.status === 'Finalized' ? '#2563eb' :
                               application.status === 'Accepted' ? '#16a34a' : '#dc2626',
                        padding: '4px 12px',
                        borderRadius: 999,
                        fontSize: 12,
                        fontWeight: 500
                      }}>
                        {application.status}
                      </span>
                    </div>
                    
                    <div style={{ display: 'flex', gap: 16, marginBottom: 12, flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <FaCalendarAlt style={{ color: '#64748b' }} />
                        <span style={{ color: '#64748b', fontSize: 14 }}>Applied: {application.appliedDate}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <FaClock style={{ color: '#64748b' }} />
                        <span style={{ color: '#64748b', fontSize: 14 }}>Last Update: {application.lastUpdate}</span>
                      </div>
                    </div>

                    <div style={{ marginTop: 12 }}>
                      <p style={{ color: '#64748b', fontSize: 14 }}>
                        {application.status === 'Pending' && 'Your application is pending review.'}
                        {application.status === 'Finalized' && 'Your application is being considered as one of the top applicants.'}
                        {application.status === 'Accepted' && 'Congratulations! Your application has been accepted.'}
                        {application.status === 'Rejected' && 'Your application was not selected for this position.'}
                      </p>
                    </div>

                    <button
                      onClick={() => setShowApplicationDetails(application)}
                      style={{
                        background: '#2563eb',
                        color: '#fff',
                        padding: '8px 16px',
                        borderRadius: 8,
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: 14,
                        fontWeight: 500,
                        marginTop: 16,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8
                      }}
                    >
                      <FaInfoCircle /> View Details
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'statistics' && (
            <div style={{
              background: '#fff',
              borderRadius: 20,
              padding: '30px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}>
              <h2 style={{ marginBottom: 24, color: '#1e293b', fontSize: 24 }}>My Statistics</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ background: '#f8fafc', padding: '20px', borderRadius: 12, border: '1px solid #e2e8f0' }}>
                  <div style={{ marginBottom: 10 }}><FaBookmark style={{ marginRight: 6 }} /> <strong>Total Applications:</strong> {statistics.totalApplications}</div>
                  <div style={{ marginBottom: 10 }}><FaClock style={{ marginRight: 6, color: '#b45309' }} /> <strong>Active Applications:</strong> {statistics.activeApplications}</div>
                  <div style={{ marginBottom: 10 }}><FaCalendarAlt style={{ marginRight: 6, color: '#2563eb' }} /> <strong>Interviews Scheduled:</strong> {statistics.interviewsScheduled}</div>
                  <div style={{ marginBottom: 10 }}><FaCheckCircle style={{ marginRight: 6, color: '#059669' }} /> <strong>Accepted Offers:</strong> {statistics.acceptedOffers}</div>
                  <div style={{ marginBottom: 10 }}><FaHistory style={{ marginRight: 6, color: '#2563eb' }} /> <strong>Completed Internships:</strong> {statistics.completedInternships}</div>
                  <div style={{ marginBottom: 10 }}><FaFileAlt style={{ marginRight: 6, color: '#059669' }} /> <strong>Reports Submitted:</strong> {statistics.reportsSubmitted}</div>
                  <div style={{ marginBottom: 10 }}><FaFileAlt style={{ marginRight: 6, color: '#b45309' }} /> <strong>Reports Pending:</strong> {statistics.reportsPending}</div>
                </div>
                <button
                  onClick={() => handleDownloadPDF('Statistics')}
                  style={{
                    background: '#2563eb',
                    color: '#fff',
                    padding: '6px 12px',
                    borderRadius: 8,
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: 12,
                    fontWeight: 500,
                    display: 'inline-block',
                    alignItems: 'center',
                    gap: 6,
                    transition: 'background 0.2s',
                    ':hover': {
                      background: '#1d4ed8'
                    }
                  }}
                >
                  <FaDownload /> Download Statistics
                </button>
              </div>
            </div>
          )}

          {tab === 'myinternships' && (
            <div style={{ background: '#fff', borderRadius: 20, padding: '30px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
              <h2 style={{ marginBottom: 24, color: '#1e293b', fontSize: 24 }}>My Internships</h2>
              <div style={{ marginBottom: 18, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <input
                  style={{ padding: '10px 16px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14, color: '#1e293b', background: '#f8fafc', minWidth: 180 }}
                  placeholder="Search..."
                  value={myInternshipSearch}
                  onChange={e => setMyInternshipSearch(e.target.value)}
                />
                <input
                  type="date"
                  style={{ padding: '10px 16px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14, color: '#1e293b', background: '#f8fafc', minWidth: 150 }}
                  value={myInternshipStartDate}
                  onChange={e => setMyInternshipStartDate(e.target.value)}
                />
                <input
                  type="date"
                  style={{ padding: '10px 16px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14, color: '#1e293b', background: '#f8fafc', minWidth: 150 }}
                  value={myInternshipEndDate}
                  onChange={e => setMyInternshipEndDate(e.target.value)}
                />
                <select style={{ padding: '10px 16px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14, color: '#1e293b', background: '#f8fafc', minWidth: '150px' }} className="explore-pill" value={internshipTypeFilter} onChange={e => setInternshipTypeFilter(e.target.value)}>
                  <option value="all">All</option>
                  <option value="current">Current Internships</option>
                  <option value="past">Past Internships</option>
                </select>
              </div>
              {(internshipTypeFilter === 'all' || internshipTypeFilter === 'current') && (
                <>
                  <div style={{ fontWeight: 600, color: '#059669', marginBottom: 8 }}>Current Internships</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {myCurrentInternships.filter(a =>
                      (a.title.toLowerCase().includes(myInternshipSearch.toLowerCase()) || a.company.toLowerCase().includes(myInternshipSearch.toLowerCase())) &&
                      (!myInternshipStartDate || new Date(a.startDate) >= new Date(myInternshipStartDate)) &&
                      (!myInternshipEndDate || new Date(a.endDate) <= new Date(myInternshipEndDate))
                    ).map(a => (
                      <div key={a.id} style={{ background: '#f8fafc', padding: '20px', borderRadius: 12, border: '1px solid #e2e8f0', marginBottom: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', marginBottom: 8 }}>{a.title}</div>
                        <div style={{ color: '#475569', marginBottom: 4 }}><FaBuilding style={{ marginRight: 6 }} /> {a.company}</div>
                        <div style={{ color: '#64748b', fontSize: 14, marginBottom: 4 }}><FaCalendarAlt style={{ marginRight: 6 }} /> Start: {a.startDate}</div>
                        <div style={{ color: '#64748b', fontSize: 14, marginBottom: 4 }}><FaClock style={{ marginRight: 6 }} /> End: {a.endDate}</div>
                        <div style={{ color: '#64748b', fontSize: 14, marginBottom: 4 }}><FaUser style={{ marginRight: 6 }} /> Mentor: {a.mentor}</div>
                        <div style={{ marginTop: 8 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                            <span style={{ fontSize: 14, color: '#64748b' }}>Progress</span>
                            <span style={{ fontSize: 14, color: '#64748b' }}>{a.progress}%</span>
                          </div>
                          <div style={{ height: 8, background: '#e2e8f0', borderRadius: 4, overflow: 'hidden' }}>
                            <div style={{ width: `${a.progress}%`, height: '100%', background: '#2563eb', borderRadius: 4 }} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
              <div style={{ fontWeight: 600, color: '#2563eb', margin: '24px 0 8px 0' }}>Past Internships</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {myPastInternships.filter(a =>
                  (a.title.toLowerCase().includes(myInternshipSearch.toLowerCase()) || a.company.toLowerCase().includes(myInternshipSearch.toLowerCase())) &&
                  (!myInternshipStartDate || new Date(a.startDate) >= new Date(myInternshipStartDate)) &&
                  (!myInternshipEndDate || new Date(a.endDate) <= new Date(myInternshipEndDate))
                ).map(a => (
                  <div key={a.id} style={{ background: '#f8fafc', padding: '20px', borderRadius: 12, border: '1px solid #e2e8f0', marginBottom: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', marginBottom: 8 }}>{a.title}</div>
                    <div style={{ color: '#475569', marginBottom: 4 }}><FaBuilding style={{ marginRight: 6 }} /> {a.company}</div>
                    <div style={{ color: '#64748b', fontSize: 14, marginBottom: 4 }}><FaCalendarAlt style={{ marginRight: 6 }} /> Start: {a.startDate}</div>
                    <div style={{ color: '#64748b', fontSize: 14, marginBottom: 4 }}><FaClock style={{ marginRight: 6 }} /> End: {a.endDate}</div>
                    <div style={{ color: '#64748b', fontSize: 14, marginBottom: 4 }}><FaUser style={{ marginRight: 6 }} /> Mentor: {a.mentor}</div>
                    <div style={{ marginTop: 8, fontSize: 14, color: '#64748b' }}>
                      Final Grade: <span style={{ color: '#16a34a', fontWeight: 600 }}>{a.finalGrade}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'completed' && (
            <div style={{ background: '#fff', borderRadius: 20, padding: '30px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', color: '#1e293b' }}>
              <div style={{ fontWeight: 700, fontSize: 24, color: '#2563eb', marginBottom: 24 }}>Evaluation and Reporting</div>
              
              {/* Completed Internships Section */}
              <div style={{ marginBottom: 32 }}>
                <h3 style={{ fontSize: 18, color: '#1e293b', marginBottom: 16 }}>Completed Internships</h3>
                <div style={{ display: 'grid', gap: '16px', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
                  {filteredPastInternships.length === 0 ? (
                    <div style={{ padding: '20px', background: '#f8fafc', borderRadius: 12, textAlign: 'center', color: '#64748b' }}>
                      No completed internships found.
                    </div>
                  ) : (
                    filteredPastInternships.map(internship => {
                      const existingReport = internshipReports.find(r => r.internshipId === internship.id);
                      return (
                        <div key={internship.id} style={{ 
                          background: '#f8fafc', 
                          padding: '20px', 
                          borderRadius: 12,
                          border: '1px solid #e2e8f0'
                        }}>
                          <h4 style={{ color: '#1e293b', marginBottom: 12, fontSize: 16 }}>{internship.title}</h4>
                          <div style={{ color: '#475569', marginBottom: 8 }}><FaBuilding style={{ marginRight: 6 }} /> {internship.company}</div>
                          <div style={{ color: '#64748b', fontSize: 14, marginBottom: 16 }}>
                            <FaCalendarAlt style={{ marginRight: 6 }} /> {internship.startDate} - {internship.endDate}
              </div>
                          <div style={{ display: 'flex', gap: 8 }}>
                            {existingReport ? (
                              <>
                                <button 
                                  onClick={() => {
                                    setSelectedReport(existingReport);
                                    setShowReportModal(true);
                                  }}
                                  style={{ 
                                    background: '#2563eb',
                                    color: '#fff',
                                    padding: '8px 16px',
                                    borderRadius: 6,
                                    border: 'none',
                                    cursor: 'pointer',
                                    flex: 1,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: 8
                                  }}
                                >
                                  <FaEdit /> Edit Report
                                </button>
                                <button
                                  onClick={() => {
                                    setEvalInternship(internship);
                                    setShowEvalModal(true);
                                  }}
                                  style={{
                                    background: '#059669',
                                    color: '#fff',
                                    padding: '8px 16px',
                                    borderRadius: 6,
                                    border: 'none',
                                    cursor: 'pointer',
                                    flex: 1,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: 8
                                  }}
                                >
                                  <FaChartBar /> Evaluate
                                </button>
                              </>
                            ) : (
                              <button 
                                onClick={() => {
                                  setSelectedReport({ internshipId: internship.id, internship });
                                  setShowReportModal(true);
                                }}
                                style={{ 
                                  background: '#2563eb',
                                  color: '#fff',
                                  padding: '8px 16px',
                                  borderRadius: 6,
                                  border: 'none',
                                  cursor: 'pointer',
                                  width: '100%',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  gap: 8
                                }}
                              >
                                <FaFileAlt /> Add Report
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Report Modal */}
              {showReportModal && (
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
                }}>
                <div style={{ 
                      background: '#fff',
                      borderRadius: 12,
                    padding: '24px',
                    width: '90%',
                    maxWidth: '600px',
                    maxHeight: '90vh',
                    overflowY: 'auto'
                    }}>
                    <h3 style={{ fontSize: 20, color: '#1e293b', marginBottom: 20 }}>
                      {selectedReport.id ? 'Edit Report' : 'Add Report'}
                    </h3>
                    
                    <form onSubmit={handleReportFormSubmit}>
                      <div style={{ marginBottom: 16 }}>
                        <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Title</label>
                        <input
                          type="text"
                          name="title"
                          value={reportForm.title}
                          onChange={handleReportFormChange}
                          style={{
                            width: '100%',
                            padding: '8px 12px',
                            borderRadius: 6,
                            border: '1px solid #e2e8f0',
                            fontSize: 14
                          }}
                          required
                        />
                        </div>

                      <div style={{ marginBottom: 16 }}>
                        <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Introduction</label>
                        <textarea
                          name="introduction"
                          value={reportForm.introduction}
                          onChange={handleReportFormChange}
                          style={{
                            width: '100%',
                            padding: '8px 12px',
                            borderRadius: 6,
                            border: '1px solid #e2e8f0',
                            fontSize: 14,
                            minHeight: '100px',
                            resize: 'vertical'
                          }}
                          required
                        />
                      </div>

                      <div style={{ marginBottom: 24 }}>
                        <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Body</label>
                        <textarea
                          name="body"
                          value={reportForm.body}
                          onChange={handleReportFormChange}
                          style={{
                            width: '100%',
                            padding: '8px 12px',
                            borderRadius: 6,
                            border: '1px solid #e2e8f0',
                            fontSize: 14,
                            minHeight: '200px',
                            resize: 'vertical'
                          }}
                          required
                        />
                      </div>

                      <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
                        <button type="button" onClick={() => setShowCoursesModal(true)} style={{ background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 16px', cursor: 'pointer' }}>Select Courses That Helped</button>
                        <button type="button" onClick={() => setShowFinalizedReport(true)} style={{ background: '#059669', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 16px', cursor: 'pointer' }}>Preview Finalized Report</button>
                      </div>

                      <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                          <button 
                          type="button"
                          onClick={() => setShowReportModal(false)}
                            style={{ 
                              padding: '8px 16px',
                              borderRadius: 6,
                            border: '1px solid #e2e8f0',
                            background: '#f8fafc',
                            color: '#475569',
                            cursor: 'pointer'
                            }}
                          >
                          Cancel
                          </button>
                          <button 
                          type="submit"
                            style={{ 
                              padding: '8px 16px',
                              borderRadius: 6,
                            border: 'none',
                            background: '#2563eb',
                            color: '#fff',
                            cursor: 'pointer'
                            }}
                          >
                          {selectedReport.id ? 'Update Report' : 'Submit Report'}
                          </button>
                        </div>
                    </form>
                      </div>
                    </div>
              )}
              {/* Evaluation Modal */}
              {showEvalModal && evalInternship && (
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
                }}>
                  <div style={{
                    background: '#fff',
                    borderRadius: 12,
                    padding: '24px',
                    width: '90%',
                    maxWidth: '400px',
                    maxHeight: '90vh',
                    overflowY: 'auto',
                    position: 'relative'
                  }}>
                    <h3 style={{ fontSize: 20, color: '#1e293b', marginBottom: 20 }}>Evaluate Internship</h3>
                    <p style={{ color: '#475569', marginBottom: 12 }}><b>{evalInternship.title}</b> at <b>{evalInternship.company}</b></p>
                    <form onSubmit={e => {
                      e.preventDefault();
                      setShowEvalModal(false);
                      setEvalForm({ rating: '', comments: '', recommend: 'yes' });
                      // Here you can handle saving the evaluation
                      addNotification('Evaluation submitted!', 'success');
                    }}>
                      <div style={{ marginBottom: 16 }}>
                        <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Rating</label>
                        <select
                          value={evalForm.rating}
                          onChange={e => setEvalForm(f => ({ ...f, rating: e.target.value }))}
                          required
                          style={{ width: '100%', padding: '8px', borderRadius: 6, border: '1px solid #e2e8f0', fontSize: 14 }}
                        >
                          <option value=''>Select rating</option>
                          <option value='5'>Excellent</option>
                          <option value='4'>Very Good</option>
                          <option value='3'>Good</option>
                          <option value='2'>Fair</option>
                          <option value='1'>Poor</option>
                        </select>
                      </div>
                      <div style={{ marginBottom: 16 }}>
                        <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Comments</label>
                        <textarea
                          value={evalForm.comments}
                          onChange={e => setEvalForm(f => ({ ...f, comments: e.target.value }))}
                          style={{ width: '100%', padding: '8px', borderRadius: 6, border: '1px solid #e2e8f0', fontSize: 14, minHeight: 60 }}
                          placeholder='Share your experience...'
                        />
                      </div>
                      <div style={{ marginBottom: 16 }}>
                        <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Would you recommend this internship to other students?</label>
                        <select
                          value={evalForm.recommend}
                          onChange={e => setEvalForm(f => ({ ...f, recommend: e.target.value }))}
                          required
                          style={{ width: '100%', padding: '8px', borderRadius: 6, border: '1px solid #e2e8f0', fontSize: 14 }}
                        >
                          <option value='yes'>Yes</option>
                          <option value='no'>No</option>
                        </select>
                      </div>
                      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                        <button type='button' onClick={() => setShowEvalModal(false)} style={{ background: '#e2e8f0', color: '#1e293b', border: 'none', borderRadius: 8, padding: '8px 16px', cursor: 'pointer' }}>Cancel</button>
                        <button type='submit' style={{ background: '#059669', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 16px', cursor: 'pointer' }}>Submit</button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Guide Tab Content */}
          {tab === 'guide' && (
            <div style={{ padding: '20px' }}>
              <h2 style={{ fontSize: 24, fontWeight: 700, color: '#1e40af', marginBottom: 20 }}>Internship Guide</h2>
              
              <div style={{ 
                background: '#f8fafc', 
                padding: '24px', 
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                marginBottom: '24px'
              }}>
                <h3 style={{ fontSize: 20, fontWeight: 600, color: '#1e293b', marginBottom: 16 }}>Choosing the Right Internship</h3>
                <p style={{ 
                  fontSize: 16, 
                  lineHeight: 1.6, 
                  color: '#334155',
                  marginBottom: 16 
                }}>
                  When selecting an internship, it's crucial to ensure it aligns with your academic major and career goals. 
                  An internship that complements your field of study will provide you with relevant experience and skills 
                  that directly contribute to your professional development.
                </p>
                <p style={{ 
                  fontSize: 16, 
                  lineHeight: 1.6, 
                  color: '#334155',
                  marginBottom: 16 
                }}>
                  Technical work experience is particularly valuable in today's competitive job market. 
                  Hands-on technical experience not only enhances your practical skills but also demonstrates 
                  your ability to apply theoretical knowledge in real-world scenarios. This combination of 
                  academic alignment and technical proficiency will significantly strengthen your resume and 
                  increase your employability.
                </p>
              </div>

              {/* Video Section */}
              <div style={{ 
                background: '#f8fafc', 
                padding: '24px', 
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }}>
                <h3 style={{ fontSize: 20, fontWeight: 600, color: '#1e293b', marginBottom: 16 }}>Internship Success Tips</h3>
                <div style={{ 
                  position: 'relative',
                  paddingBottom: '56.25%', // 16:9 aspect ratio
                  height: 0,
                  overflow: 'hidden',
                  borderRadius: '8px'
                }}>
                  <iframe
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      border: 'none'
                    }}
                    src="https://www.youtube.com/embed/your-video-id"
                    title="Internship Guide Video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Workshop Simulation Modal */}
      {showWorkshopSimulation && currentWorkshop && (
    <div style={{ 
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: '#fff',
            padding: '20px',
            borderRadius: '12px',
            width: '80%',
            maxWidth: '1000px',
            maxHeight: '80vh',
            overflow: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ margin: 0 }}>{currentWorkshop.title}</h2>
              <button
                onClick={handleWorkshopExit}
                style={{
                  background: '#dc2626',
                  color: '#fff',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                Exit Workshop
              </button>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
              <div>
                <div style={{
                  background: '#000',
                  aspectRatio: '16/9',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  color: '#fff',
                  marginBottom: '20px'
                }}>
                  Live Workshop Stream
                </div>
                
                <div style={{ marginBottom: '20px' }}>
                  <h3>Take Notes</h3>
                  <textarea
                    value={workshopNotes}
                    onChange={(e) => setWorkshopNotes(e.target.value)}
                    style={{
                      width: '100%',
                      height: '150px',
                      padding: '10px',
                      borderRadius: '8px',
                      border: '1px solid #e2e8f0'
                    }}
                    placeholder="Write your notes here..."
                  />
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <h3>Rate the Workshop</h3>
                  <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setWorkshopRating(star)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: '24px',
                          color: star <= workshopRating ? '#fbbf24' : '#e2e8f0'
                        }}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                  <textarea
                    value={workshopFeedback}
                    onChange={(e) => setWorkshopFeedback(e.target.value)}
                    style={{
                      width: '100%',
                      height: '100px',
                      padding: '10px',
                      borderRadius: '8px',
                      border: '1px solid #e2e8f0',
                      marginTop: '10px'
                    }}
                    placeholder="Share your feedback about the workshop..."
                  />
                </div>
              </div>
              
              <div>
                <h3>Chat with Attendees</h3>
                <div style={{
                  height: '300px',
                  overflowY: 'auto',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '10px',
                  marginBottom: '10px'
                }}>
                  {workshopMessages.map((msg, i) => (
                    <div key={i} style={{ marginBottom: '8px' }}>
                      <strong>{msg.sender}:</strong> {msg.text}
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <input
                    value={workshopChat}
                    onChange={(e) => setWorkshopChat(e.target.value)}
                    style={{
                      flex: 1,
                      padding: '8px',
                      borderRadius: '8px',
                      border: '1px solid #e2e8f0'
                    }}
                    placeholder="Type a message..."
                  />
                  <button
                    onClick={handleSendWorkshopMessage}
                    style={{
                      background: '#2563eb',
                      color: '#fff',
                      border: 'none',
                      padding: '8px 16px',
                      borderRadius: '8px',
                      cursor: 'pointer'
                    }}
                  >
                    Send
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Video Player Modal */}
      {showVideoPlayer && currentWorkshop && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: '#fff',
            padding: '20px',
            borderRadius: '12px',
            width: '80%',
            maxWidth: '1000px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ margin: 0 }}>{currentWorkshop.title}</h2>
              <button
                onClick={() => setShowVideoPlayer(false)}
                style={{
                  background: '#dc2626',
                  color: '#fff',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                Close
              </button>
            </div>
            
            <div style={{
              background: '#000',
              aspectRatio: '16/9',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              color: '#fff',
              marginBottom: '20px'
            }}>
              Workshop Recording
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                style={{
                  background: '#2563eb',
                  color: '#fff',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                {isPlaying ? 'Pause' : 'Play'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Certificate Modal */}
      {showCertificate && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: '#fff',
            padding: '40px',
            borderRadius: '12px',
            width: '80%',
            maxWidth: '800px',
            textAlign: 'center'
          }}>
            <div style={{
              border: '2px solid #2563eb',
              padding: '40px',
              borderRadius: '8px',
              background: '#f8fafc'
            }}>
              <img src={scadLogo} alt="SCAD Logo" style={{ width: '100px', marginBottom: '20px' }} />
              <h2 style={{ color: '#1e293b', marginBottom: '20px' }}>Certificate of Attendance</h2>
              <p style={{ fontSize: '18px', color: '#475569', marginBottom: '10px' }}>This is to certify that</p>
              <h3 style={{ color: '#2563eb', fontSize: '24px', marginBottom: '20px' }}>{studentInfo.name}</h3>
              <p style={{ fontSize: '16px', color: '#475569', marginBottom: '20px' }}>
                has successfully attended the workshop
              </p>
              <h4 style={{ color: '#1e293b', fontSize: '20px', marginBottom: '20px' }}>{currentWorkshop.title}</h4>
              <p style={{ fontSize: '16px', color: '#475569', marginBottom: '20px' }}>
                on {currentWorkshop.date} at {currentWorkshop.time}
              </p>
              <div style={{ marginTop: '40px', display: 'flex', justifyContent: 'space-between', padding: '0 40px' }}>
                <div>
                  <div style={{ borderTop: '1px solid #64748b', paddingTop: '10px' }}>Workshop Speaker</div>
                  <div style={{ color: '#475569' }}>{currentWorkshop.speaker}</div>
                </div>
                <div>
                  <div style={{ borderTop: '1px solid #64748b', paddingTop: '10px' }}>Date</div>
                  <div style={{ color: '#475569' }}>{currentWorkshop.date}</div>
                </div>
              </div>
            </div>
            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '10px' }}>
              <button
                onClick={() => {
                  setShowCertificate(false);
                  setWorkshopRating(0);
                  setWorkshopFeedback('');
                }}
                style={{
                  background: '#2563eb',
                  color: '#fff',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                Download Certificate
              </button>
              <button
                onClick={() => {
                  setShowCertificate(false);
                  setWorkshopRating(0);
                  setWorkshopFeedback('');
                }}
                style={{
                  background: '#64748b',
                  color: '#fff',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {showEditProfile && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: '#fff',
            padding: '30px',
            borderRadius: 12,
            width: '90%',
            maxWidth: '800px',
            maxHeight: '90vh',
            overflow: 'auto'
          }}>
            <h2 style={{ color: '#1e293b', fontSize: 24, marginBottom: 24 }}>Edit Profile</h2>
            <form onSubmit={handleEditProfileSave}>
              {/* Basic Information */}
              <div style={{ marginBottom: 24 }}>
                <h3 style={{ color: '#475569', fontSize: 18, marginBottom: 16 }}>Basic Information</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Name</label>
                    <input
                      type="text"
                      name="name"
                      value={editProfile.name}
                      onChange={handleEditProfileChange}
                      style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: 6,
                        border: '1px solid #e2e8f0'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Email</label>
                    <input
                      type="email"
                      name="email"
                      value={editProfile.email}
                      onChange={handleEditProfileChange}
                      style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: 6,
                        border: '1px solid #e2e8f0'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Major</label>
                    <select
                      name="major"
                      value={editProfile.major}
                      onChange={handleEditProfileChange}
                      style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: 6,
                        border: '1px solid #e2e8f0'
                      }}
                    >
                      <option value="">Select Major</option>
                      {availableMajors.map((major) => (
                        <option key={major} value={major}>{major}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Semester</label>
                    <select
                      name="semester"
                      value={editProfile.semester}
                      onChange={handleEditProfileChange}
                      style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: 6,
                        border: '1px solid #e2e8f0'
                      }}
                    >
                      <option value="">Select Semester</option>
                      {[...Array(10)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>Semester {i + 1}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Bio */}
              <div style={{ marginBottom: 24 }}>
                <h3 style={{ color: '#475569', fontSize: 18, marginBottom: 16 }}>Bio</h3>
                <textarea
                  name="bio"
                  value={editProfile.bio}
                  onChange={handleEditProfileChange}
                  style={{
                    width: '100%',
                    padding: '8px',
                    borderRadius: 6,
                    border: '1px solid #e2e8f0',
                    minHeight: '100px'
                  }}
                />
              </div>

              {/* Job Interests */}
              <div style={{ marginBottom: 24 }}>
                <h3 style={{ color: '#475569', fontSize: 18, marginBottom: 16 }}>Job Interests</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Primary Interest</label>
                    <input
                      type="text"
                      name="jobInterests.primary"
                      value={editProfile.jobInterests?.primary || ''}
                      onChange={handleEditProfileChange}
                      style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: 6,
                        border: '1px solid #e2e8f0'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Secondary Interest</label>
                    <input
                      type="text"
                      name="jobInterests.secondary"
                      value={editProfile.jobInterests?.secondary || ''}
                      onChange={handleEditProfileChange}
                      style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: 6,
                        border: '1px solid #e2e8f0'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Preferred Roles</label>
                    <input
                      type="text"
                      name="jobInterests.preferredRoles"
                      value={editProfile.jobInterests?.preferredRoles || ''}
                      onChange={handleEditProfileChange}
                      placeholder="e.g., Frontend Developer, Data Scientist"
                      style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: 6,
                        border: '1px solid #e2e8f0'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Preferred Industries</label>
                    <input
                      type="text"
                      name="jobInterests.preferredIndustries"
                      value={editProfile.jobInterests?.preferredIndustries || ''}
                      onChange={handleEditProfileChange}
                      placeholder="e.g., Tech, Finance, Healthcare"
                      style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: 6,
                        border: '1px solid #e2e8f0'
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div style={{ marginBottom: 24 }}>
                <h3 style={{ color: '#475569', fontSize: 18, marginBottom: 16 }}>Skills</h3>
                <div>
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    placeholder="Add a skill"
                    style={{
                      width: '100%',
                      padding: '8px',
                      borderRadius: 6,
                      border: '1px solid #e2e8f0',
                      marginBottom: 8
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleAddSkill}
                    style={{
                      background: '#2563eb',
                      color: '#fff',
                      padding: '8px 16px',
                      borderRadius: 6,
                      border: 'none',
                      cursor: 'pointer',
                      marginBottom: 16
                    }}
                  >
                    Add Skill
                  </button>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {editProfile.skills.map((skill, index) => (
                      <span key={index} style={{
                        background: '#e0e7ff',
                        color: '#2563eb',
                        padding: '6px 12px',
                        borderRadius: 999,
                        fontSize: 14,
                        fontWeight: 500,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8
                      }}>
                        {skill}
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(index)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#2563eb',
                            cursor: 'pointer',
                            padding: 0,
                            fontSize: 16
                          }}
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Languages */}
              <div style={{ marginBottom: 24 }}>
                <h3 style={{ color: '#475569', fontSize: 18, marginBottom: 16 }}>Languages</h3>
                <div>
                  <input
                    type="text"
                    value={newLanguage}
                    onChange={(e) => setNewLanguage(e.target.value)}
                    placeholder="Add a language"
                    style={{
                      width: '100%',
                      padding: '8px',
                      borderRadius: 6,
                      border: '1px solid #e2e8f0',
                      marginBottom: 8
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleAddLanguage}
                    style={{
                      background: '#2563eb',
                      color: '#fff',
                      padding: '8px 16px',
                      borderRadius: 6,
                      border: 'none',
                      cursor: 'pointer',
                      marginBottom: 16
                    }}
                  >
                    Add Language
                  </button>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {editProfile.languages.map((language, index) => (
                      <span key={index} style={{
                        background: '#e0e7ff',
                        color: '#2563eb',
                        padding: '6px 12px',
                        borderRadius: 999,
                        fontSize: 14,
                        fontWeight: 500,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8
                      }}>
                        {language}
                        <button
                          type="button"
                          onClick={() => handleRemoveLanguage(index)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#2563eb',
                            cursor: 'pointer',
                            padding: 0,
                            fontSize: 16
                          }}
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div style={{ marginBottom: 24 }}>
                <h3 style={{ color: '#475569', fontSize: 18, marginBottom: 16 }}>Social Links</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>LinkedIn</label>
                    <input
                      type="url"
                      name="linkedin"
                      value={editProfile.linkedin}
                      onChange={handleEditProfileChange}
                      style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: 6,
                        border: '1px solid #e2e8f0'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>GitHub</label>
                    <input
                      type="url"
                      name="github"
                      value={editProfile.github}
                      onChange={handleEditProfileChange}
                      style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: 6,
                        border: '1px solid #e2e8f0'
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Form Actions */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
                <button
                  type="button"
                  onClick={() => setShowEditProfile(false)}
                  style={{
                    background: '#64748b',
                    color: '#fff',
                    padding: '8px 16px',
                    borderRadius: 6,
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    background: '#2563eb',
                    color: '#fff',
                    padding: '8px 16px',
                    borderRadius: 6,
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Internship Modal */}
      {showEditInternshipModal && (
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
        }}>
          <div style={{
            background: '#fff',
            padding: '24px',
            borderRadius: '12px',
            width: '500px',
            maxWidth: '90%'
          }}>
            <h3 style={{ marginBottom: '20px', color: '#1e293b' }}>Edit Internship</h3>
            <form onSubmit={handleSaveInternship}>
              <input
                type="text"
                placeholder="Company"
                value={editingInternship?.company || ''}
                onChange={e => setEditingInternship(prev => ({ ...prev, company: e.target.value }))}
                style={{ width: '100%', marginBottom: '12px', padding: '8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
              />
              <input
                type="text"
                placeholder="Role"
                value={editingInternship?.role || ''}
                onChange={e => setEditingInternship(prev => ({ ...prev, role: e.target.value }))}
                style={{ width: '100%', marginBottom: '12px', padding: '8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
              />
              <input
                type="text"
                placeholder="Duration"
                value={editingInternship?.duration || ''}
                onChange={e => setEditingInternship(prev => ({ ...prev, duration: e.target.value }))}
                style={{ width: '100%', marginBottom: '12px', padding: '8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
              />
              <input
                type="month"
                placeholder="Start Date"
                value={editingInternship?.startDate || ''}
                onChange={e => setEditingInternship(prev => ({ ...prev, startDate: e.target.value }))}
                style={{ width: '100%', marginBottom: '12px', padding: '8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
              />
              <input
                type="month"
                placeholder="End Date"
                value={editingInternship?.endDate || ''}
                onChange={e => setEditingInternship(prev => ({ ...prev, endDate: e.target.value }))}
                style={{ width: '100%', marginBottom: '12px', padding: '8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
              />
              <div style={{ marginBottom: '12px' }}>
                <h4 style={{ marginBottom: '8px', color: '#475569' }}>Responsibilities</h4>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                  <input
                    type="text"
                    placeholder="Add responsibility"
                    value={newResponsibility}
                    onChange={e => setNewResponsibility(e.target.value)}
                    style={{ flex: 1, padding: '8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
                  />
                  <button
                    type="button"
                    onClick={() => handleAddResponsibility('internship')}
                    style={{
                      padding: '8px 16px',
                      background: '#2563eb',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer'
                    }}
                  >
                    Add
                  </button>
                </div>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {editingInternship?.responsibilities.map((resp, index) => (
                    <li key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <span style={{ flex: 1 }}>{resp}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveResponsibility('internship', index)}
                        style={{
                          padding: '4px 8px',
                          background: '#ef4444',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => {
                    setShowEditInternshipModal(false);
                    setEditingInternship(null);
                    setNewResponsibility('');
                  }}
                  style={{
                    padding: '8px 16px',
                    background: '#e2e8f0',
                    color: '#475569',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    padding: '8px 16px',
                    background: '#2563eb',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Job Modal */}
      {showEditJobModal && (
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
        }}>
          <div style={{
            background: '#fff',
            padding: '24px',
            borderRadius: '12px',
            width: '500px',
            maxWidth: '90%'
          }}>
            <h3 style={{ marginBottom: '20px', color: '#1e293b' }}>Edit Job</h3>
            <form onSubmit={handleSaveJob}>
              <input
                type="text"
                placeholder="Company"
                value={editingJob?.company || ''}
                onChange={e => setEditingJob(prev => ({ ...prev, company: e.target.value }))}
                style={{ width: '100%', marginBottom: '12px', padding: '8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
              />
              <input
                type="text"
                placeholder="Role"
                value={editingJob?.role || ''}
                onChange={e => setEditingJob(prev => ({ ...prev, role: e.target.value }))}
                style={{ width: '100%', marginBottom: '12px', padding: '8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
              />
              <input
                type="text"
                placeholder="Duration"
                value={editingJob?.duration || ''}
                onChange={e => setEditingJob(prev => ({ ...prev, duration: e.target.value }))}
                style={{ width: '100%', marginBottom: '12px', padding: '8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
              />
              <input
                type="month"
                placeholder="Start Date"
                value={editingJob?.startDate || ''}
                onChange={e => setEditingJob(prev => ({ ...prev, startDate: e.target.value }))}
                style={{ width: '100%', marginBottom: '12px', padding: '8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
              />
              <input
                type="month"
                placeholder="End Date"
                value={editingJob?.endDate || ''}
                onChange={e => setEditingJob(prev => ({ ...prev, endDate: e.target.value }))}
                style={{ width: '100%', marginBottom: '12px', padding: '8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
              />
              <div style={{ marginBottom: '12px' }}>
                <h4 style={{ marginBottom: '8px', color: '#475569' }}>Responsibilities</h4>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                  <input
                    type="text"
                    placeholder="Add responsibility"
                    value={newResponsibility}
                    onChange={e => setNewResponsibility(e.target.value)}
                    style={{ flex: 1, padding: '8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
                  />
                  <button
                    type="button"
                    onClick={() => handleAddResponsibility('job')}
                    style={{
                      padding: '8px 16px',
                      background: '#2563eb',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer'
                    }}
                  >
                    Add
                  </button>
                </div>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {editingJob?.responsibilities.map((resp, index) => (
                    <li key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <span style={{ flex: 1 }}>{resp}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveResponsibility('job', index)}
                        style={{
                          padding: '4px 8px',
                          background: '#ef4444',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => {
                    setShowEditJobModal(false);
                    setEditingJob(null);
                    setNewResponsibility('');
                  }}
                  style={{
                    padding: '8px 16px',
                    background: '#e2e8f0',
                    color: '#475569',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    padding: '8px 16px',
                    background: '#2563eb',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Activity Modal */}
      {showEditActivityModal && (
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
        }}>
          <div style={{
            background: '#fff',
            padding: '24px',
            borderRadius: '12px',
            width: '500px',
            maxWidth: '90%'
          }}>
            <h3 style={{ marginBottom: '20px', color: '#1e293b' }}>Edit Activity</h3>
            <form onSubmit={handleSaveActivity}>
              <input
                type="text"
                placeholder="Activity Name"
                value={editingActivity?.name || ''}
                onChange={e => setEditingActivity(prev => ({ ...prev, name: e.target.value }))}
                style={{ width: '100%', marginBottom: '12px', padding: '8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
              />
              <input
                type="text"
                placeholder="Role"
                value={editingActivity?.role || ''}
                onChange={e => setEditingActivity(prev => ({ ...prev, role: e.target.value }))}
                style={{ width: '100%', marginBottom: '12px', padding: '8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
              />
              <input
                type="text"
                placeholder="Duration"
                value={editingActivity?.duration || ''}
                onChange={e => setEditingActivity(prev => ({ ...prev, duration: e.target.value }))}
                style={{ width: '100%', marginBottom: '12px', padding: '8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
              />
              <input
                type="month"
                placeholder="Start Date"
                value={editingActivity?.startDate || ''}
                onChange={e => setEditingActivity(prev => ({ ...prev, startDate: e.target.value }))}
                style={{ width: '100%', marginBottom: '12px', padding: '8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
              />
              <input
                type="month"
                placeholder="End Date"
                value={editingActivity?.endDate || ''}
                onChange={e => setEditingActivity(prev => ({ ...prev, endDate: e.target.value }))}
                style={{ width: '100%', marginBottom: '12px', padding: '8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
              />
              <div style={{ marginBottom: '12px' }}>
                <h4 style={{ marginBottom: '8px', color: '#475569' }}>Responsibilities</h4>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                  <input
                    type="text"
                    placeholder="Add responsibility"
                    value={newResponsibility}
                    onChange={e => setNewResponsibility(e.target.value)}
                    style={{ flex: 1, padding: '8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
                  />
                  <button
                    type="button"
                    onClick={() => handleAddResponsibility('activity')}
                    style={{
                      padding: '8px 16px',
                      background: '#2563eb',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer'
                    }}
                  >
                    Add
                  </button>
                </div>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {editingActivity?.responsibilities.map((resp, index) => (
                    <li key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <span style={{ flex: 1 }}>{resp}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveResponsibility('activity', index)}
                        style={{
                          padding: '4px 8px',
                          background: '#ef4444',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => {
                    setShowEditActivityModal(false);
                    setEditingActivity(null);
                    setNewResponsibility('');
                  }}
                  style={{
                    padding: '8px 16px',
                    background: '#e2e8f0',
                    color: '#475569',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    padding: '8px 16px',
                    background: '#2563eb',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Project Modal */}
      {showEditProjectModal && (
        <div style={{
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
        }}>
          <div style={{
            background: '#fff',
            padding: '24px',
            borderRadius: '12px',
            width: '90%',
            maxWidth: '600px'
          }}>
            <h2 style={{ marginBottom: '20px', color: '#1e293b' }}>
              {editingProject ? 'Edit Project' : 'Add New Project'}
            </h2>
            <form onSubmit={handleProjectFormSubmit}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#475569' }}>Project Name</label>
                <input
                  type="text"
                  name="name"
                  value={projectForm.name}
                  onChange={handleProjectFormChange}
                  required
                  style={{
                    width: '100%',
                    padding: '8px',
                    borderRadius: '6px',
                    border: '1px solid #e2e8f0'
                  }}
                />
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#475569' }}>Description</label>
                <textarea
                  name="description"
                  value={projectForm.description}
                  onChange={handleProjectFormChange}
                  required
                  style={{
                    width: '100%',
                    padding: '8px',
                    borderRadius: '6px',
                    border: '1px solid #e2e8f0',
                    minHeight: '100px'
                  }}
                />
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#475569' }}>Technologies</label>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                  <input
                    type="text"
                    value={newTechnology}
                    onChange={(e) => setNewTechnology(e.target.value)}
                    placeholder="Add technology"
                    style={{
                      flex: 1,
                      padding: '8px',
                      borderRadius: '6px',
                      border: '1px solid #e2e8f0'
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleAddTechnology}
                    style={{
                      background: '#2563eb',
                      color: '#fff',
                      border: 'none',
                      padding: '8px 16px',
                      borderRadius: '6px',
                      cursor: 'pointer'
                    }}
                  >
                    Add
                  </button>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {projectForm.technologies.map((tech, index) => (
                    <span key={index} style={{
                      background: '#e0e7ff',
                      color: '#2563eb',
                      padding: '4px 8px',
                      borderRadius: '999px',
                      fontSize: '14px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      {tech}
                      <button
                        type="button"
                        onClick={() => handleRemoveTechnology(index)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#2563eb',
                          cursor: 'pointer',
                          padding: '0 4px'
                        }}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#475569' }}>GitHub URL</label>
                <input
                  type="url"
                  name="github"
                  value={projectForm.github}
                  onChange={handleProjectFormChange}
                  required
                  style={{
                    width: '100%',
                    padding: '8px',
                    borderRadius: '6px',
                    border: '1px solid #e2e8f0'
                  }}
                />
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#475569' }}>Demo URL</label>
                <input
                  type="url"
                  name="demo"
                  value={projectForm.demo}
                  onChange={handleProjectFormChange}
                  required
                  style={{
                    width: '100%',
                    padding: '8px',
                    borderRadius: '6px',
                    border: '1px solid #e2e8f0'
                  }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <button
                  type="button"
                  onClick={() => setShowEditProjectModal(false)}
                  style={{
                    background: '#64748b',
                    color: '#fff',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    background: '#2563eb',
                    color: '#fff',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  {editingProject ? 'Save Changes' : 'Add Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Certification Modal */}
      {showEditCertificationModal && (
        <div style={{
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
        }}>
          <div style={{
            background: '#fff',
            padding: '24px',
            borderRadius: '12px',
            width: '90%',
            maxWidth: '600px'
          }}>
            <h2 style={{ marginBottom: '20px', color: '#1e293b' }}>
              {editingCertification ? 'Edit Certification' : 'Add New Certification'}
            </h2>
            <form onSubmit={handleCertificationFormSubmit}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#475569' }}>Certification Name</label>
                <input
                  type="text"
                  name="name"
                  value={certificationForm.name}
                  onChange={handleCertificationFormChange}
                  required
                  style={{
                    width: '100%',
                    padding: '8px',
                    borderRadius: '6px',
                    border: '1px solid #e2e8f0'
                  }}
                />
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#475569' }}>Issuing Organization</label>
                <input
                  type="text"
                  name="issuer"
                  value={certificationForm.issuer}
                  onChange={handleCertificationFormChange}
                  required
                  style={{
                    width: '100%',
                    padding: '8px',
                    borderRadius: '6px',
                    border: '1px solid #e2e8f0'
                  }}
                />
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#475569' }}>Issue Date</label>
                <input
                  type="date"
                  name="date"
                  value={certificationForm.date}
                  onChange={handleCertificationFormChange}
                  required
                  style={{
                    width: '100%',
                    padding: '8px',
                    borderRadius: '6px',
                    border: '1px solid #e2e8f0'
                  }}
                />
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#475569' }}>Skills</label>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                  <input
                    type="text"
                    value={newCertificationSkill}
                    onChange={(e) => setNewCertificationSkill(e.target.value)}
                    placeholder="Add skill"
                    style={{
                      flex: 1,
                      padding: '8px',
                      borderRadius: '6px',
                      border: '1px solid #e2e8f0'
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleAddCertificationSkill}
                    style={{
                      background: '#2563eb',
                      color: '#fff',
                      border: 'none',
                      padding: '8px 16px',
                      borderRadius: '6px',
                      cursor: 'pointer'
                    }}
                  >
                    Add
                  </button>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {certificationForm.skills.map((skill, index) => (
                    <span key={index} style={{
                      background: '#e0e7ff',
                      color: '#2563eb',
                      padding: '4px 8px',
                      borderRadius: '999px',
                      fontSize: '14px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      {skill}
                      <button
                        type="button"
                        onClick={() => handleRemoveCertificationSkill(index)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#2563eb',
                          cursor: 'pointer',
                          padding: '0 4px'
                        }}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <button
                  type="button"
                  onClick={() => setShowEditCertificationModal(false)}
                  style={{
                    background: '#64748b',
                    color: '#fff',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    background: '#2563eb',
                    color: '#fff',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  {editingCertification ? 'Save Changes' : 'Add Certification'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {showEvalModal && (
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
        }}>
          <div style={{
            background: '#fff',
            borderRadius: 12,
            padding: '30px',
            minWidth: 320,
            maxWidth: 400,
            width: '90%',
            boxShadow: '0 8px 32px #0005',
            fontSize: 17,
            fontWeight: 500,
            color: '#1e293b',
            position: 'relative'
          }} onClick={e => e.stopPropagation()}>
            <h3 style={{ color: '#2563eb', fontSize: 22, marginBottom: 18 }}>{evalEdit && evaluations.find(e => e.internId === evalEdit.internId) ? 'Edit' : 'Add'} Evaluation</h3>
            <form onSubmit={handleEvalFormSubmit}>
              <label style={{ fontWeight: 600 }}>Rating (1-5):</label>
              <input name="rating" type="number" min="1" max="5" value={evalForm.rating} onChange={handleEvalFormChange} style={{ width: '100%', marginBottom: 10 }} required />
              <label style={{ fontWeight: 600 }}>Comments:</label>
              <textarea name="comments" value={evalForm.comments} onChange={handleEvalFormChange} style={{ width: '100%', marginBottom: 10 }} required />
              <label style={{ fontWeight: 600 }}>Recommend to other students?</label>
              <select name="recommend" value={evalForm.recommend} onChange={handleEvalFormChange} style={{ width: '100%', marginBottom: 10 }} required>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button className="company-tab-btn" style={{ background: '#2563eb', color: '#fff', marginTop: 10 }} type="submit">Save</button>
                <button className="company-tab-btn" style={{ marginTop: 10, marginLeft: 10 }} type="button" onClick={() => setShowEvalModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {showReportModal && (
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
        }}>
          <div style={{ 
            background: '#fff',
            borderRadius: 12,
            padding: '24px',
            width: '90%',
            maxWidth: '600px',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <h3 style={{ fontSize: 20, color: '#1e293b', marginBottom: 20 }}>
              {selectedReport.id ? 'Edit Report' : 'Add Report'}
            </h3>
            
              <form onSubmit={handleReportFormSubmit}>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Title</label>
                <input
                  type="text"
                  name="title"
                  value={reportForm.title}
                  onChange={handleReportFormChange}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: 6,
                    border: '1px solid #e2e8f0',
                    fontSize: 14
                  }}
                  required
                />
                </div>

              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Introduction</label>
                <textarea
                  name="introduction"
                  value={reportForm.introduction}
                  onChange={handleReportFormChange}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: 6,
                    border: '1px solid #e2e8f0',
                    fontSize: 14,
                    minHeight: '100px',
                    resize: 'vertical'
                  }}
                  required
                />
              </div>

              <div style={{ marginBottom: 24 }}>
                <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Body</label>
                <textarea
                  name="body"
                  value={reportForm.body}
                  onChange={handleReportFormChange}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: 6,
                    border: '1px solid #e2e8f0',
                    fontSize: 14,
                    minHeight: '200px',
                    resize: 'vertical'
                  }}
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
                <button type="button" onClick={() => setShowCoursesModal(true)} style={{ background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 16px', cursor: 'pointer' }}>Select Courses That Helped</button>
                <button type="button" onClick={() => setShowFinalizedReport(true)} style={{ background: '#059669', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 16px', cursor: 'pointer' }}>Preview Finalized Report</button>
              </div>

              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => setShowReportModal(false)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: 6,
                    border: '1px solid #e2e8f0',
                    background: '#f8fafc',
                    color: '#475569',
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    padding: '8px 16px',
                    borderRadius: 6,
                    border: 'none',
                    background: '#2563eb',
                    color: '#fff',
                    cursor: 'pointer'
                  }}
                >
                  {selectedReport.id ? 'Update Report' : 'Submit Report'}
                </button>
                </div>
              </form>
          </div>
        </div>
      )}
      {/* Other Caller Left Popup */}
      {showOtherLeftPopup && (
        <div style={{
          position: 'fixed',
          top: 40,
          left: '50%',
          transform: 'translateX(-50%)',
          background: '#2563eb',
          color: '#fff',
          padding: '18px 32px',
          borderRadius: 12,
          boxShadow: '0 4px 16px #0003',
          zIndex: 4000,
          fontSize: 17,
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: 16
        }}>
          Ahmed Tamer has left the call 
          <button onClick={() => setShowOtherLeftPopup(false)} style={{ marginLeft: 18, background: 'none', border: 'none', color: '#fff', fontSize: 22, cursor: 'pointer' }}>&times;</button>
        </div>
      )}
      {/* Camera Popup */}
      {showCameraPopup && (
        <div style={{
          position: 'fixed',
          top: 90,
          left: '50%',
          transform: 'translateX(-50%)',
          background: '#2563eb',
          color: '#fff',
          padding: '18px 32px',
          borderRadius: 12,
          boxShadow: '0 4px 16px #0003',
          zIndex: 4000,
          fontSize: 17,
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: 16
        }}>
          Abdelrahman : Please turn on your camera
          <button onClick={() => setShowCameraPopup(false)} style={{ marginLeft: 18, background: 'none', border: 'none', color: '#fff', fontSize: 22, cursor: 'pointer' }}>&times;</button>
        </div>
      )}
      {showAppealModal && (
        <div style={modalStyles.modalBackground} onClick={() => setShowAppealModal(false)}>
          <div style={modalStyles.modal} onClick={e => e.stopPropagation()}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
              gap: 16, 
              marginBottom: 24 
            }}>
              <FaFileAlt style={{ fontSize: 32, color: '#2563eb', background: '#e0e7ff', borderRadius: 8, padding: 6 }} />
              <div>
                <h3 style={{ 
                  fontSize: 24, 
                  fontWeight: 700, 
                  color: '#1e293b', 
                  margin: 0 
                }}>
                  Appeal Decision
                </h3>
                <p style={{ 
                  color: '#64748b', 
                  marginTop: 8, 
                  fontSize: 14 
                }}>
                  Please provide a detailed explanation for your appeal
                </p>
              </div>
            </div>

            <form onSubmit={handleAppealFormSubmit}>
          <div style={{
                background: '#f8fafc', 
                padding: 20, 
            borderRadius: 12,
                marginBottom: 24
              }}>
                <label style={{ 
                  display: 'block',
            color: '#1e293b',
                  fontWeight: 600,
                  marginBottom: 12,
                  fontSize: 15
                }}>
                  Your Message
                </label>
                <textarea 
                  value={appealForm.message} 
                  onChange={handleAppealFormChange} 
                  style={{ 
                    width: '100%',
                    minHeight: '120px',
                    padding: '12px',
                    borderRadius: 8,
                    border: '1px solid #e2e8f0',
                    fontSize: 14,
                    color: '#1e293b',
                    background: '#fff',
                    resize: 'vertical'
                  }} 
                  placeholder="Explain why you believe this decision should be reconsidered..."
                  required 
                />
              </div>

              <div style={{ 
                display: 'flex', 
                gap: 12, 
                justifyContent: 'flex-end' 
              }}>
                <button 
                  className="student-tab-btn"
                  style={{
                    padding: '10px 20px',
                    fontSize: 14,
                    background: '#f1f5f9',
                    color: '#1e293b',
                    border: 'none',
                    borderRadius: 8,
                    cursor: 'pointer',
                    transition: 'background 0.2s'
                  }}
                  type="button" 
                  onClick={() => setShowAppealModal(false)}
                >
                  Cancel
                </button>
                <button 
                  className="student-tab-btn"
                  style={{
                    padding: '10px 20px',
                    fontSize: 14,
                    background: '#2563eb',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 8,
                    cursor: 'pointer',
                    transition: 'background 0.2s'
                  }}
                  type="submit"
                >
                  Submit Appeal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Application Modal */}
      {showApplyModal && applyInternship && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0,0,0,0.3)',
          zIndex: 2000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div style={{
            background: '#fff',
            borderRadius: 16,
            padding: 32,
            minWidth: 320,
            maxWidth: 500,
            width: '90%',
            boxShadow: '0 8px 32px #0005',
            position: 'relative'
          }}>
            <h2 style={{ color: '#2563eb', fontSize: 22, marginBottom: 18 }}>Apply for {applyInternship.title}</h2>
            
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', color: '#475569', marginBottom: 8 }}>Cover Letter</label>
                <textarea
                  value={applicationMessage}
                  onChange={e => setApplicationMessage(e.target.value)}
                placeholder="Write a brief cover letter explaining why you're interested in this position..."
                style={{
                  width: '100%',
                  minHeight: 120,
                  padding: 12,
                  borderRadius: 8,
                  border: '1px solid #e2e8f0',
                  fontSize: 14,
                  color: '#1e293b',
                  background: '#f8fafc',
                  resize: 'vertical'
                }}
                />
              </div>

            <div style={{ marginBottom: 24 }}>
              <p style={{ color: '#475569', marginBottom: 8 }}>Uploaded Documents:</p>
              {uploadedFiles.length === 0 ? (
                <p style={{ color: '#64748b', fontSize: 14 }}>No documents uploaded yet</p>
              ) : (
                uploadedFiles.map((file, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    background: '#f8fafc',
                    padding: '8px 12px',
                    borderRadius: 6,
                    marginBottom: 8
                  }}>
                    <FaFileAlt style={{ color: '#64748b' }} />
                    <span style={{ color: '#475569', fontSize: 14 }}>{file.name}</span>
                    <button
                      onClick={() => handleRemoveFile(index)}
                      style={{
                        marginLeft: 'auto',
                        background: 'none',
                        border: 'none',
                        color: '#ef4444',
                        cursor: 'pointer',
                        padding: 4
                      }}
                    >
                      <FaTimesCircle />
                    </button>
                    </div>
                ))
              )}
                </div>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
              <button
                onClick={() => {
                  setShowApplyModal(false);
                  setApplyInternship(null);
                  setApplicationMessage('');
                  setUploadedFiles([]);
                }}
                style={{
                  background: '#f1f5f9',
                  color: '#475569',
                  padding: '10px 20px',
                  borderRadius: 8,
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: 14,
                  fontWeight: 500
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitApplication}
                style={{
                  background: '#2563eb',
                  color: '#fff',
                  padding: '10px 20px',
                  borderRadius: 8,
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: 14,
                  fontWeight: 500,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8
                }}
              >
                <FaCheckCircle /> Submit Application
              </button>
              </div>
          </div>
        </div>
      )}
      {/* Application Details Modal */}
      {showApplicationDetails && (
        <div style={modalStyles.modalBackground} onClick={() => setShowApplicationDetails(null)}>
          <div style={modalStyles.modal} onClick={e => e.stopPropagation()}>
            <h3 style={{ color: '#2563eb', fontSize: 22, marginBottom: 18 }}>Application Details</h3>
            <div style={{ marginBottom: 16 }}>
              <p style={{ marginBottom: 12 }}><strong>Position:</strong> {showApplicationDetails.title}</p>
              <p style={{ marginBottom: 12 }}><strong>Company:</strong> {showApplicationDetails.company}</p>
              <p style={{ marginBottom: 12 }}><strong>Status:</strong> {showApplicationDetails.status}</p>
              <p style={{ marginBottom: 12 }}><strong>Applied Date:</strong> {showApplicationDetails.appliedDate}</p>
              <p style={{ marginBottom: 12 }}><strong>Last Update:</strong> {showApplicationDetails.lastUpdate}</p>
            </div>
            <button 
              className="student-tab-btn" 
              style={{ 
                background: '#2563eb',
                color: '#fff',
                padding: '10px 20px',
                borderRadius: 8,
                border: 'none',
                cursor: 'pointer',
                fontSize: 14,
                fontWeight: 500,
                marginTop: 16,
                width: '100%'
              }} 
              onClick={() => setShowApplicationDetails(null)}
            >
              Close
            </button>
          </div>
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
      <NotificationContainer 
        notifications={notifications} 
        onDismiss={dismissNotification}
      />
      {/* Add the incoming call interface */}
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
                  onClick={handleAcceptIncomingCall}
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
                  onClick={handleRejectIncomingCall}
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
      {/* Courses Modal */}
      {showCoursesModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.3)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center'
        }} onClick={() => setShowCoursesModal(false)}>
          <div style={{ background: '#fff', borderRadius: 16, padding: 32, minWidth: 320, maxWidth: 400, width: '90%', boxShadow: '0 8px 32px #0005', position: 'relative' }} onClick={e => e.stopPropagation()}>
            <h3 style={{ color: '#2563eb', marginBottom: 16 }}>Select Courses That Helped</h3>
            <div style={{ maxHeight: 300, overflowY: 'auto', marginBottom: 16 }}>
              {courses.map(course => (
                <div key={course.id} style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                  <input
                    type="checkbox"
                    checked={selectedCoursesForReport.includes(course.id)}
                    onChange={() => setSelectedCoursesForReport(prev => prev.includes(course.id) ? prev.filter(id => id !== course.id) : [...prev, course.id])}
                    id={`course-${course.id}`}
                  />
                  <label htmlFor={`course-${course.id}`} style={{ marginLeft: 8 }}>{course.name}</label>
                </div>
              ))}
            </div>
            <button onClick={() => setShowCoursesModal(false)} style={{ background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 16px', cursor: 'pointer', marginTop: 8 }}>Done</button>
          </div>
        </div>
      )}
      {showFinalizedReport && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.3)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setShowFinalizedReport(false)}>
          <div style={{ background: '#fff', borderRadius: 16, padding: 32, minWidth: 320, maxWidth: 600, width: '90%', boxShadow: '0 8px 32px #0005', position: 'relative' }} onClick={e => e.stopPropagation()}>
            <h2 style={{ color: '#2563eb', marginBottom: 16 }}>{reportForm.title}</h2>
            <p><b>Introduction:</b></p>
            <p style={{ color: '#334155' }}>{reportForm.introduction}</p>
            <p><b>Body:</b></p>
            <p style={{ color: '#334155' }}>{reportForm.body}</p>
            <p><b>Courses That Helped:</b></p>
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {selectedCoursesForReport.length === 0 && <li style={{ color: '#64748b' }}>None selected yet.</li>}
              {selectedCoursesForReport.map(id => {
                const course = courses.find(c => c.id === id);
                return <li key={id}>{course ? course.name : ''}</li>;
              })}
            </ul>
            <div style={{ display: 'flex', gap: 10, marginTop: 24, justifyContent: 'flex-end' }}>
              <button onClick={() => setShowFinalizedReport(false)} style={{ background: '#e2e8f0', color: '#1e293b', border: 'none', borderRadius: 8, padding: '8px 16px', cursor: 'pointer' }}>Close</button>
              <button onClick={() => {
                // Download as PDF logic
                const content = `Title: ${reportForm.title}\n\nIntroduction: ${reportForm.introduction}\n\nBody: ${reportForm.body}\n\nCourses That Helped: ${selectedCoursesForReport.map(id => { const course = courses.find(c => c.id === id); return course ? course.name : ''; }).join(', ')}`;
                const blob = new Blob([content], { type: 'application/pdf' });
                const link = document.createElement('a');
                link.href = URL.createObjectURL(blob);
                link.download = `${reportForm.title || 'report'}.pdf`;
                link.click();
              }} style={{ background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 16px', cursor: 'pointer' }}>Download as PDF</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProStudentDashboard;

import React, { useState, useEffect } from 'react'; 
import { FaCalendarAlt, FaChartBar, FaCheckCircle, FaDownload, FaInfoCircle, FaBriefcase, FaClock, FaSearch, FaBookmark, FaFileAlt, FaBuilding, FaHistory, FaBell, FaLinkedin, FaGithub, FaUser } from 'react-icons/fa';
import ElSayedImg from '../assets/El-Sayed.jpg';

function StudentDashboard() {
  // Tabs
  const [tab, setTab] = useState('profile');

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

  // Dummy data
  const [studentInfo, setStudentInfo] = useState({
    name: 'El-Sayed Nabil',
    major: 'Media Engineering',
    semester: 6,
    email: 'ziad@guc.com',
    gpa: 3.8,
    avatar: ElSayedImg,
    status: 'Active',
    graduationYear: 2025,
    jobInterests: 'Frontend Development, AI',
    internships: 'TechCorp (Frontend, 2023)',
    partTimeJobs: 'GUC Labs (Assistant, 2022)',
    activities: 'GUC Robotics Club',
    bio: 'Passionate about technology and eager to gain real-world experience through internships.',
    skills: ['React', 'TypeScript', 'CSS'],
    languages: ['English', 'Arabic'],
    linkedin: 'https://www.linkedin.com/in/el-sayed-nabil',
    github: 'https://github.com/el-sayed-nabil'
  });

  const [availableInternships] = useState([
    { id: 1, company: 'TechCorp', title: 'Frontend Developer', duration: '3 months', status: 'Open', startDate: '2024-06-01', endDate: '2024-08-31', requirements: 'React, TypeScript, CSS', location: 'Cairo', type: 'On-site', industry: 'Software', paid: true },
    { id: 2, company: 'Orange Egypt', title: 'DevOps Intern', duration: '2 months', status: 'Open', startDate: '2024-06-01', endDate: '2024-07-31', requirements: 'Docker, Kubernetes, AWS', location: 'Remote', type: 'Remote', industry: 'Telecommunications', paid: false },
    { id: 3, company: 'Siemens', title: 'Embedded Systems Intern', duration: '4 months', status: 'Open', startDate: '2024-06-01', endDate: '2024-09-30', requirements: 'C++, Embedded Systems, RTOS', location: 'Cairo', type: 'Hybrid', industry: 'Engineering', paid: true }
  ]);

  const [applications, setApplications] = useState([
    { id: 1, company: 'TechCorp', title: 'Frontend Developer', status: 'Pending', appliedDate: '2024-03-15', lastUpdate: '2024-03-15' },
    { id: 2, company: 'Orange Egypt', title: 'DevOps Intern', status: 'Finalized', appliedDate: '2024-03-10', lastUpdate: '2024-03-20' },
    { id: 3, company: 'Siemens', title: 'Embedded Systems Intern', status: 'Accepted', appliedDate: '2024-02-01', lastUpdate: '2024-02-15' },
    { id: 4, company: 'Vodafone', title: 'Backend Developer', status: 'Rejected', appliedDate: '2023-07-01', lastUpdate: '2023-09-30' },
    { id: 5, company: 'Microsoft', title: 'Cloud Solutions Intern', status: 'Pending', appliedDate: '2023-06-01', lastUpdate: '2023-08-31' },
    { id: 6, company: 'Valeo', title: 'Embedded Software Intern', status: 'Finalized', appliedDate: '2022-12-01', lastUpdate: '2023-02-28' }
  ]);

  const [reports, setReports] = useState([
    { id: 1, company: 'Siemens', title: 'Embedded Systems Project', status: 'Submitted', submissionDate: '2024-02-25', details: 'Developed RTOS-based control system for industrial automation.' },
    { id: 2, company: 'TechCorp', title: 'Frontend Development Report', status: 'Draft', submissionDate: null, details: 'Building responsive UI components with React and TypeScript.' },
    // Dummy rejected report
    { id: 3, company: 'Vodafone', title: 'Backend API Report', status: 'Rejected', submissionDate: '2024-03-10', details: 'Built RESTful APIs for backend systems.', comment: 'The report lacks sufficient technical depth and documentation.' },
    // Dummy flagged report
    { id: 4, company: 'Valeo', title: 'Embedded Software Report', status: 'Flagged', submissionDate: '2024-03-15', details: 'Worked on embedded software for automotive systems.', comment: 'Please clarify your individual contribution to the project.' }
  ]);

  const [statistics] = useState({
    totalApplications: 5,
    activeApplications: 2,
    interviewsScheduled: 1,
    acceptedOffers: 1,
    completedInternships: 1,
    reportsSubmitted: 1,
    reportsPending: 1
  });

  // State for modals and notifications
  const [showInternshipDetails, setShowInternshipDetails] = useState(null);
  const [showApplicationDetails, setShowApplicationDetails] = useState(null);
  const [showReportDetails, setShowReportDetails] = useState(null);
  const [notification, setNotification] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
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
    github: '',
    internships: [],
    partTimeJobs: [],
    activities: []
  });
  const [newSkill, setNewSkill] = useState('');
  const [newLanguage, setNewLanguage] = useState('');
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [applyInternship, setApplyInternship] = useState(null);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [internshipSearch, setInternshipSearch] = useState('');

  // Add state for internship filters
  const [internshipStatusFilter, setInternshipStatusFilter] = useState('all');
  const [internshipStartDate, setInternshipStartDate] = useState('');
  const [internshipEndDate, setInternshipEndDate] = useState('');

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

  // Add state for courses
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

  // Dummy suggested companies logic
  const suggestedCompanies = [
    { id: 1, name: 'TechCorp', industry: 'Software', logo: '🖥️', reason: 'Popular for Media Engineering students' },
    { id: 2, name: 'Orange Egypt', industry: 'Telecommunications', logo: '📡', reason: 'Top telecom internships' },
    { id: 3, name: 'Siemens', industry: 'Engineering', logo: '🏭', reason: 'Great for engineering majors' },
  ];

  // Set currentInternships to 2 dummy entries
  const currentInternships = [
    { id: 1, company: 'TechCorp', title: 'Frontend Developer', status: 'Current Intern', startDate: '2024-03-01', endDate: '2024-06-30', mentor: 'John Smith', progress: 75 },
    { id: 2, company: 'Orange Egypt', title: 'DevOps Intern', status: 'Current Intern', startDate: '2024-02-15', endDate: '2024-05-15', mentor: 'Sarah Johnson', progress: 60 }
  ];

  // Set pastInternships to 2 dummy entries
  const pastInternships = [
    { id: 3, company: 'Vodafone', title: 'Backend Developer', status: 'Internship Complete', startDate: '2023-07-01', endDate: '2023-09-30', mentor: 'Robert Taylor', finalGrade: 'A' },
    { id: 4, company: 'Amazon', title: 'Data Science Intern', status: 'Internship Complete', startDate: '2023-06-01', endDate: '2023-08-31', mentor: 'Lisa Anderson', finalGrade: 'A+' }
  ];

  // Use these arrays for rendering
  const filteredCurrentInternships = currentInternships;
  const filteredPastInternships = pastInternships;

  // Add state for notifications tab
  const [studentNotifications, setStudentNotifications] = useState([
    { id: 1, message: 'A new internship cycle will begin soon. Get ready to apply!', date: '2024-06-01', read: false },
    { id: 2, message: 'The new internship cycle has started! Check out the latest opportunities.', date: '2024-06-10', read: false },
    { id: 3, message: 'Your internship report status has been updated to "Accepted".', date: '2024-06-15', read: false },
    { id: 4, message: 'Your internship report has been flagged. Please review the comments and make necessary changes.', date: '2024-06-20', read: false }
  ]);
  const [notificationsTabOpen, setNotificationsTabOpen] = useState(false);

  // Add state for report status notifications and comments
  const [reportStatusNotifications, setReportStatusNotifications] = useState([]);

  // Add state for report appeals
  const [reportAppeals, setReportAppeals] = useState([]);
  const [showAppealModal, setShowAppealModal] = useState(false);
  const [appealEdit, setAppealEdit] = useState(null);
  const [appealForm, setAppealForm] = useState({ message: '' });

  // Dummy: is PRO student (in real app, this would come from user data)
  const isPROStudent = studentInfo.name === 'Ziad Khaled' || studentInfo.isPRO;

  // Calculate total months of internships (dummy logic: each accepted/current/past internship = 1 month)
  const totalInternshipMonths = applications.filter(a => ['Accepted', 'Current Intern', 'Internship Complete'].includes(a.status)).length;
  const hasPROBadge = isPROStudent && totalInternshipMonths >= 3;

  // Add state for appointments
  const [appointments, setAppointments] = useState([]);
  const [showAppointmentModal, setShowAppointmentModal] = useState(false);
  const [appointmentForm, setAppointmentForm] = useState({ date: '', time: '', reason: '' });

  // Add state for report edit
  const [reportEdit, setReportEdit] = useState(null);

  // Add state for selected completed internship
  const [selectedCompletedInternshipId, setSelectedCompletedInternshipId] = useState(null);

  const [shownNotificationIds, setShownNotificationIds] = useState(new Set());
  const [activeNotificationIndex, setActiveNotificationIndex] = useState(null);
  const [showNotificationPopup, setShowNotificationPopup] = useState(false);

  // Add new state for managing items
  const [newInternship, setNewInternship] = useState({ company: '', role: '', duration: '', responsibilities: '' });
  const [newPartTimeJob, setNewPartTimeJob] = useState({ company: '', role: '', duration: '', responsibilities: '' });
  const [newActivity, setNewActivity] = useState({ name: '', role: '', duration: '', description: '' });

  // Add filter state
  const [industryFilter, setIndustryFilter] = useState('');
  const [durationFilter, setDurationFilter] = useState('');
  const [paidFilter, setPaidFilter] = useState('');

  // Add state for application message
  const [applicationMessage, setApplicationMessage] = useState('');

  // Add handlers for managing items
  const handleAddInternship = () => {
    if (newInternship.company && newInternship.role) {
      setEditProfile(prev => ({
        ...prev,
        internships: [...prev.internships, { ...newInternship, id: Date.now() }]
      }));
      setNewInternship({ company: '', role: '', duration: '', responsibilities: '' });
    }
  };

  const handleRemoveInternship = (id) => {
    setEditProfile(prev => ({
      ...prev,
      internships: prev.internships.filter(i => i.id !== id)
    }));
  };

  const handleAddPartTimeJob = () => {
    if (newPartTimeJob.company && newPartTimeJob.role) {
      setEditProfile(prev => ({
        ...prev,
        partTimeJobs: [...prev.partTimeJobs, { ...newPartTimeJob, id: Date.now() }]
      }));
      setNewPartTimeJob({ company: '', role: '', duration: '', responsibilities: '' });
    }
  };

  const handleRemovePartTimeJob = (id) => {
    setEditProfile(prev => ({
      ...prev,
      partTimeJobs: prev.partTimeJobs.filter(j => j.id !== id)
    }));
  };

  const handleAddActivity = () => {
    if (newActivity.name) {
      setEditProfile(prev => ({
        ...prev,
        activities: [...prev.activities, { ...newActivity, id: Date.now() }]
      }));
      setNewActivity({ name: '', role: '', duration: '', description: '' });
    }
  };

  const handleRemoveActivity = (id) => {
    setEditProfile(prev => ({
      ...prev,
      activities: prev.activities.filter(a => a.id !== id)
    }));
  };

  useEffect(() => {
    if (studentNotifications.length === 0) return;
    const unseen = studentNotifications.filter(n => !shownNotificationIds.has(n.id));
    if (unseen.length === 0) return;
    setActiveNotificationIndex(studentNotifications.findIndex(n => n.id === unseen[0].id));
    setShowNotificationPopup(true);
    const interval = setInterval(() => {
      const nextUnseen = studentNotifications.filter(n => !shownNotificationIds.has(n.id));
      if (nextUnseen.length === 0) {
        setShowNotificationPopup(false);
        clearInterval(interval);
        return;
      }
      const nextId = nextUnseen[0].id;
      setActiveNotificationIndex(studentNotifications.findIndex(n => n.id === nextId));
      setShowNotificationPopup(true);
    }, 20000);
    return () => clearInterval(interval);
  }, [studentNotifications, shownNotificationIds]);

  const handleDismissNotificationPopup = () => {
    if (activeNotificationIndex !== null && studentNotifications[activeNotificationIndex]) {
      setShownNotificationIds(prev => new Set([...prev, studentNotifications[activeNotificationIndex].id]));
    }
    setShowNotificationPopup(false);
  };

  // Handlers
  const handleApply = (internship) => {
    setApplyInternship(internship);
    setShowApplyModal(true);
    setApplicationMessage('');
    setUploadedFiles([]);
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setUploadedFiles(prev => [...prev, ...files]);
  };

  const handleRemoveFile = (index) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmitApplication = (e) => {
    e.preventDefault();
    if (!applyInternship) return;
    setApplications([...applications, {
      id: applications.length + 1,
      company: applyInternship.company,
      title: applyInternship.title,
      status: 'Applied',
      appliedDate: new Date().toISOString().split('T')[0],
      lastUpdate: new Date().toISOString().split('T')[0],
      files: uploadedFiles.map(f => ({ name: f.name, type: f.type })),
      message: applicationMessage
    }]);
    setNotification(`Application submitted for ${applyInternship.title} at ${applyInternship.company}!`);
    setShowApplyModal(false);
    setApplyInternship(null);
    setUploadedFiles([]);
    setApplicationMessage('');
  };

  const handleSubmitReport = (reportId) => {
    setReports(reports.map(r => r.id === reportId ? { ...r, status: 'Submitted', submissionDate: new Date().toISOString().split('T')[0] } : r));
    setNotification('Report submitted successfully!');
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
    setStudentInfo(editProfile);
    setShowEditProfile(false);
  };

  const handleAddSkill = () => {
    if (newSkill && !editProfile.skills.includes(newSkill)) {
      setEditProfile(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill]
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
    if (newLanguage && !editProfile.languages.includes(newLanguage)) {
      setEditProfile(prev => ({
        ...prev,
        languages: [...prev.languages, newLanguage]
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

  // Filtered data
  const filteredInternships = availableInternships.filter(i =>
    (i.title.toLowerCase().includes(searchTerm.toLowerCase()) || i.company.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (statusFilter === '' || i.status === statusFilter) &&
    (locationFilter === '' || i.location === locationFilter) &&
    (industryFilter === '' || i.industry === industryFilter) &&
    (durationFilter === '' || i.duration === durationFilter) &&
    (paidFilter === '' || (paidFilter === 'paid' ? i.paid : !i.paid))
  );

  const filteredApplications = applications.filter(a =>
    (a.title.toLowerCase().includes(searchTerm.toLowerCase()) || a.company.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (statusFilter === '' || a.status === statusFilter)
  );

  const filteredReports = reports.filter(r =>
    (r.title.toLowerCase().includes(searchTerm.toLowerCase()) || r.company.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (statusFilter === '' || r.status === statusFilter)
  );

  // Evaluation handlers
  const handleOpenEvalModal = (internship) => {
    const existing = evaluations.find(e => e.internId === internship.id);
    if (existing) {
      setEvalEdit(existing);
      setEvalForm({ rating: existing.rating, comments: existing.comments, recommend: existing.recommend });
    } else {
      setEvalEdit({ internId: internship.id, internship });
      setEvalForm({ rating: '', comments: '', recommend: 'yes' });
    }
    setShowEvalModal(true);
  };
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
          return [...prev, { internId: evalEdit.internId, ...evalForm, intern: evalEdit.intern }];
        }
      });
    }
    setShowEvalModal(false);
  };
  const handleDeleteEval = (internshipId) => {
    setEvaluations(prev => prev.filter(e => e.internId !== internshipId));
  };

  // Report handlers
  const handleOpenReportModal = () => {};
  const handleDeleteReport = () => {};
  const handleFinalizeReport = () => {};
  const handleShowFinalizedReport = () => {};
  const handleSimulateReportStatus = () => {};
  const handleReportFormChange = (e) => {
    const { name, value } = e.target;
    setReportForm(f => ({ ...f, [name]: value }));
  };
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

  const handleCourseToggle = (courseId) => {
    setSelectedCourses(prev =>
      prev.includes(courseId) ? prev.filter(id => id !== courseId) : [...prev, courseId]
    );
  };

  // Add handler for simulated PDF download
  const handleDownloadPDF = (type) => {
    setNotification(`${type} downloaded as PDF (simulated)!`);
  };

  const handleOpenNotificationsTab = () => {
    setTab('notifications');
    setStudentNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };
  const unreadCount = studentNotifications.filter(n => !n.read).length;

  // Simulate status change and comments (in a real app, this would come from backend/faculty)
  // For demo, add a button to simulate status change for a report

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

  // Add handlers for profile tab
  const handleEditProfile = () => {
    setEditProfile({
      ...studentInfo,
      internships: Array.isArray(studentInfo.internships)
        ? studentInfo.internships
        : (typeof studentInfo.internships === 'string' && studentInfo.internships.trim() !== ''
            ? studentInfo.internships.split(';').map((s, idx) => ({ id: Date.now() + idx, company: s, role: '', duration: '', responsibilities: '' }))
            : []),
      partTimeJobs: Array.isArray(studentInfo.partTimeJobs)
        ? studentInfo.partTimeJobs
        : (typeof studentInfo.partTimeJobs === 'string' && studentInfo.partTimeJobs.trim() !== ''
            ? studentInfo.partTimeJobs.split(';').map((s, idx) => ({ id: Date.now() + idx, company: s, role: '', duration: '', responsibilities: '' }))
            : []),
      activities: Array.isArray(studentInfo.activities)
        ? studentInfo.activities
        : (typeof studentInfo.activities === 'string' && studentInfo.activities.trim() !== ''
            ? studentInfo.activities.split(';').map((s, idx) => ({ id: Date.now() + idx, name: s, role: '', duration: '', description: '' }))
            : [])
    });
    setShowEditProfile(true);
  };

  return (
    <>
      <style>{`
        @media (max-width: 900px) {
          .student-split-root { flex-direction: column !important; }
          .student-split-left, .student-split-right { min-width: 0 !important; width: 100% !important; max-width: 100vw !important; min-height: unset !important; height: auto !important; justify-content: flex-start !important; padding: 32px 0 !important; }
          .student-split-left { align-items: center !important; padding-bottom: 0 !important; }
          .student-card { margin-top: 0 !important; }
        }
        .student-split-left, .student-split-right { animation: fadeInSplit 1.2s cubic-bezier(.39,.575,.56,1.000) 1; }
        @keyframes fadeInSplit { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: none; } }
        .student-card input:focus, .student-card select:focus { outline: 2px solid #2563eb; box-shadow: 0 0 0 2px #c7d2fe; }
        .student-about-box { box-shadow: 0 4px 32px #1e3a8a33; transition: box-shadow 0.3s; }
        .student-tabs { display: flex; gap: 10px; margin-bottom: 24px; }
        .student-tab-btn { background: #f1f5f9; color: #2563eb; border: none; border-radius: 999px; padding: 10px 22px; font-weight: 700; font-size: 15px; cursor: pointer; transition: background 0.2s, color 0.2s; }
        .student-tab-btn.active, .student-tab-btn:focus { background: #2563eb; color: #fff; outline: none; }
        .student-section { width: 100%; min-height: 320px; }
        .student-card-list { display: flex; flex-direction: column; gap: 18px; margin: 0; padding: 0; list-style: none; }
        .student-card-item { background: #f9fafb; border-radius: 16px; box-shadow: 0 2px 16px #c7d2fe22; padding: 22px 28px; border: 1.5px solid #e0e7ff; display: flex; flex-direction: column; gap: 8px; }
        .student-card-item .actions { margin-top: 8px; display: flex; gap: 10px; }
        .student-status-badge { display: inline-block; border-radius: 8px; padding: 2px 10px; font-size: 13px; font-weight: 600; margin-left: 8px; }
        .student-status-badge.Open { background: #bbf7d0; color: #059669; }
        .student-status-badge.Closed { background: #fee2e2; color: #dc2626; }
        .student-status-badge.Applied { background: #fef9c3; color: #b45309; }
        .student-status-badge.Interviewed { background: #e0e7ff; color: #2563eb; }
        .student-status-badge.Accepted { background: #bbf7d0; color: #059669; }
        .student-status-badge.Rejected { background: #fee2e2; color: #dc2626; }
        .student-status-badge.Submitted { background: #bbf7d0; color: #059669; }
        .student-status-badge.Draft { background: #fef9c3; color: #b45309; }
        .student-modal-bg { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.18); z-index: 9999; display: flex; align-items: center; justify-content: center; }
        .student-modal { background: #fff; border-radius: 16px; padding: 2rem 2.5rem; min-width: 320px; box-shadow: 0 8px 32px #0005; font-size: 17px; font-weight: 500; outline: 3px solid #2563eb; color: #1e293b; }
        .student-toast { position: fixed; top: 32px; right: 32px; background: #bbf7d0; color: #059669; border-radius: 8px; padding: 14px 28px; font-weight: 700; font-size: 16px; box-shadow: 0 2px 8px #05966922; z-index: 9999; display: flex; align-items: center; gap: 10px; }
      `}</style>
      <div className="student-split-root" style={{ minHeight: '100vh', width: '100vw', display: 'flex', flexDirection: 'row', background: 'linear-gradient(120deg, #1e3a8a 0%, #2563eb 50%, #7c3aed 100%)', fontFamily: 'Segoe UI, Arial, sans-serif' }}>
        {/* Left Side: Student Info */}
        <div className="student-split-left" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', background: 'none', minWidth: 0, position: 'relative', overflow: 'hidden', padding: '0 0 0 0' }}>
          <img src={studentInfo.avatar} alt={studentInfo.name} style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover', marginBottom: 32 }} />
          <span style={{ fontWeight: 800, fontSize: 38, letterSpacing: 1.2, textShadow: '0 2px 8px #7c3aed55', marginBottom: 14 }}>
            {studentInfo.name} {hasPROBadge && <span style={{ background: '#fbbf24', color: '#fff', borderRadius: 8, padding: '4px 12px', fontWeight: 700, fontSize: 18, marginLeft: 10 }}>⭐ PRO</span>}
          </span>
          <span style={{ fontSize: 19, fontWeight: 600, color: '#e0e7ff', textShadow: '0 2px 8px #1e3a8a55', marginBottom: 22 }}>
            {studentInfo.major} • Semester {studentInfo.semester} • GPA {studentInfo.gpa}
          </span>
          <div className="student-about-box" style={{ maxWidth: 370, color: '#e0e7ff', fontSize: 16, textAlign: 'center', lineHeight: 1.7, background: 'rgba(30,58,138,0.18)', borderRadius: 12, padding: '20px 22px', marginBottom: 0 }}>
            Expected graduation in {studentInfo.graduationYear}. Passionate about technology and eager to gain real-world experience through internships.<br/>
            <b>Job Interests:</b> {studentInfo.jobInterests}<br/>
            <b>Internships:</b> {studentInfo.internships}<br/>
            <b>Part-time Jobs:</b> {studentInfo.partTimeJobs}<br/>
            <b>Activities:</b> {studentInfo.activities}
          </div>
          <div style={{ marginTop: 32, color: '#e0e7ff', fontSize: 15, fontStyle: 'italic', textAlign: 'center', maxWidth: 340 }}>
            &quot;Leadership is not a position or a title, it is action and example.&quot;
          </div>
          <button className="student-tab-btn" style={{ marginTop: 18, background: '#2563eb', color: '#fff' }} onClick={() => { setEditProfile({ ...studentInfo }); setShowEditProfile(true); }}>Edit Profile</button>
        </div>
        {/* Right Side: Dashboard Card */}
        <div className="student-split-right" style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.04)', padding: '0 0 0 0' }}>
          <section className="student-card" aria-label="Student Dashboard Card" style={{ background: '#fff', borderRadius: 20, boxShadow: '0 8px 32px 0 rgba(30,58,138,0.13)', padding: '3.2rem 2.5rem', minWidth: 340, maxWidth: 650, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#1e293b', position: 'relative', zIndex: 2, marginTop: 0 }}>
            {/* Tabs */}
            <div className="student-tabs">
              <button className={`student-tab-btn${tab === 'profile' ? ' active' : ''}`} onClick={() => setTab('profile')}>Profile</button>
              <button className={`student-tab-btn${tab === 'suggested' ? ' active' : ''}`} onClick={() => setTab('suggested')}>🏢 Suggested Companies</button>
              <button className={`student-tab-btn${tab === 'internships' ? ' active' : ''}`} onClick={() => setTab('internships')}><FaSearch style={{ marginRight: 6 }} /> Find Internships</button>
              <button className={`student-tab-btn${tab === 'applications' ? ' active' : ''}`} onClick={() => setTab('applications')}><FaBookmark style={{ marginRight: 6 }} /> My Applications</button>
              <button className={`student-tab-btn${tab === 'reports' ? ' active' : ''}`} onClick={() => setTab('reports')}><FaFileAlt style={{ marginRight: 6 }} /> Reports</button>
              <button className={`student-tab-btn${tab === 'statistics' ? ' active' : ''}`} onClick={() => setTab('statistics')}><FaChartBar style={{ marginRight: 6 }} /> Statistics</button>
              <button className={`student-tab-btn${tab === 'my-internships' ? ' active' : ''}`} onClick={() => setTab('my-internships')}>🗂️ My Internships</button>
              <button className={`student-tab-btn${tab === 'courses' ? ' active' : ''}`} onClick={() => setTab('courses')}>📚 Courses</button>
              <button className={`student-tab-btn${tab === 'videos' ? ' active' : ''}`} onClick={() => setTab('videos')}>🎥 Videos</button>
              <button className={`student-tab-btn${tab === 'notifications' ? ' active' : ''}`} onClick={() => setTab('notifications')}>
                <span role="img" aria-label="bell">🔔</span> Notifications
                {unreadCount > 0 && <span style={{ background: '#dc2626', color: '#fff', borderRadius: '50%', padding: '2px 8px', fontSize: 13, marginLeft: 6 }}>{unreadCount}</span>}
      </button>
              {isPROStudent && (
                <button className={`student-tab-btn${tab === 'appointments' ? ' active' : ''}`} onClick={() => setTab('appointments')}>📅 Appointments</button>
              )}
              <button className={`student-tab-btn${tab === 'completed' ? ' active' : ''}`} onClick={() => setTab('completed')}>📝 Evaluation and Reporting</button>
            </div>
            <div className="student-section">
              {/* Profile Tab */}
              {tab === 'profile' && (
                <>
                  <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', marginBottom: 18 }}>Profile</div>
                  <div style={{ marginBottom: 10 }}><b>Name:</b> {studentInfo.name}</div>
                  <div style={{ marginBottom: 10 }}><b>Email:</b> {studentInfo.email}</div>
                  <div style={{ marginBottom: 10 }}><b>Major:</b> {studentInfo.major}</div>
                  <div style={{ marginBottom: 10 }}><b>Semester:</b> {studentInfo.semester}</div>
                  <div style={{ marginBottom: 10 }}><b>GPA:</b> {studentInfo.gpa}</div>
                  <div style={{ marginBottom: 10 }}><b>Status:</b> {studentInfo.status}</div>
                  <div style={{ marginBottom: 10 }}><b>Graduation Year:</b> {studentInfo.graduationYear}</div>
                  <div style={{ marginBottom: 10 }}><b>Job Interests:</b> {studentInfo.jobInterests}</div>
                  <div style={{ marginBottom: 10 }}><b>Internships:</b> {studentInfo.internships}</div>
                  <div style={{ marginBottom: 10 }}><b>Part-time Jobs:</b> {studentInfo.partTimeJobs}</div>
                  <div style={{ marginBottom: 10 }}><b>Activities:</b> {studentInfo.activities}</div>
                  <div style={{ marginBottom: 10 }}><b>Bio:</b> {studentInfo.bio}</div>
                  <div style={{ marginBottom: 10 }}><b>Skills:</b> {studentInfo.skills.join(', ')}</div>
                  <div style={{ marginBottom: 10 }}><b>Languages:</b> {studentInfo.languages.join(', ')}</div>
                  <div style={{ marginBottom: 10 }}><b>LinkedIn:</b> <a href={studentInfo.linkedin} target="_blank" rel="noopener noreferrer">{studentInfo.linkedin}</a></div>
                  <div style={{ marginBottom: 10 }}><b>GitHub:</b> <a href={studentInfo.github} target="_blank" rel="noopener noreferrer">{studentInfo.github}</a></div>
                  <button className="student-tab-btn" style={{ background: '#2563eb', color: '#fff', marginTop: 10 }} onClick={handleEditProfile}>Edit Profile</button>
                </>
              )}
              {/* Suggested Companies Tab */}
              {tab === 'suggested' && (
                <>
                  <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', marginBottom: 18 }}>Suggested Companies</div>
                  <ul className="student-card-list">
                    {suggestedCompanies.map(c => (
                      <li key={c.id} className="student-card-item">
                        <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', display: 'flex', alignItems: 'center', gap: 8 }}>{c.logo} {c.name}</div>
                        <div style={{ color: '#64748b', fontWeight: 500 }}>{c.industry}</div>
                        <div style={{ marginTop: 6, fontSize: 15 }}>{c.reason}</div>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {/* Internships Tab */}
              {tab === 'internships' && (
                <>
                  <div style={{ marginBottom: 18, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <input className="explore-pill" placeholder="Search internships" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                    <select className="explore-pill" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                      <option value=''>All Statuses</option>
                      <option value='Closed'>Closed</option>
                    </select>
                    <select className="explore-pill" value={locationFilter} onChange={e => setLocationFilter(e.target.value)}>
                      <option value=''>All Locations</option>
                      <option value='Cairo'>Cairo</option>
                      <option value='Remote'>Remote</option>
                      <option value='Hybrid'>Hybrid</option>
                    </select>
                    <select className="explore-pill" value={industryFilter} onChange={e => setIndustryFilter(e.target.value)}>
                      <option value=''>All Industries</option>
                      <option value='Software'>Software</option>
                      <option value='Telecommunications'>Telecommunications</option>
                      <option value='Engineering'>Engineering</option>
                    </select>
                    <select className="explore-pill" value={durationFilter} onChange={e => setDurationFilter(e.target.value)}>
                      <option value=''>All Durations</option>
                      <option value='2 months'>2 months</option>
                      <option value='3 months'>3 months</option>
                      <option value='4 months'>4 months</option>
                    </select>
                    <select className="explore-pill" value={paidFilter} onChange={e => setPaidFilter(e.target.value)}>
                      <option value=''>Paid or Unpaid</option>
                      <option value='paid'>Paid</option>
                      <option value='unpaid'>Unpaid</option>
                    </select>
                  </div>
                  <ul className="student-card-list">
                    {filteredInternships.map(i => (
                      <li key={i.id} className="student-card-item">
                        <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb' }}>{i.title} <span className={`student-status-badge ${i.status}`}>{i.status}</span></div>
                        <div><FaBuilding style={{ marginRight: 6 }} /> {i.company}</div>
                        <div><FaCalendarAlt style={{ marginRight: 6 }} /> {i.duration} • {i.startDate} to {i.endDate}</div>
                        <div><FaBriefcase style={{ marginRight: 6 }} /> {i.type} • {i.location}</div>
                        <div><b>Requirements:</b> {i.requirements}</div>
                        <div className="actions">
                          <button className="student-tab-btn" style={{ background: '#2563eb', color: '#fff' }} onClick={() => handleApply(i)}>Apply Now</button>
                          <button className="student-tab-btn" onClick={() => setShowInternshipDetails(i)}>View Details</button>
                        </div>
    </li>
  ))}
</ul>
                  {/* Application Modal */}
                  {showApplyModal && applyInternship && (
                    <div className="student-modal-bg" style={{ zIndex: 2000 }}>
                      <div className="student-modal" style={{ maxWidth: 500, width: '90%' }}>
                        <h2 style={{ color: '#2563eb', fontSize: 22, marginBottom: 18 }}>Apply for {applyInternship.title} at {applyInternship.company}</h2>
                        <form onSubmit={handleSubmitApplication}>
                          <div style={{ marginBottom: 18 }}>
                            <label style={{ color: '#475569', fontWeight: 600, marginBottom: 6, display: 'block' }}>Cover Letter / Message</label>
                            <textarea
                              value={applicationMessage}
                              onChange={e => setApplicationMessage(e.target.value)}
                              placeholder="Write a message or cover letter..."
                              style={{ width: '100%', minHeight: 80, borderRadius: 8, border: '1px solid #e2e8f0', padding: 10 }}
                              required
                            />
                          </div>
                          <div style={{ marginBottom: 18 }}>
                            <label style={{ color: '#475569', fontWeight: 600, marginBottom: 6, display: 'block' }}>Upload Documents (CV, certificates, etc.)</label>
                            <input
                              type="file"
                              multiple
                              onChange={handleFileChange}
                              style={{ marginBottom: 10 }}
                            />
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                              {uploadedFiles.map((file, idx) => (
                                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                  <span style={{ color: '#2563eb', fontSize: 15 }}>{file.name}</span>
                                  <button type="button" onClick={() => handleRemoveFile(idx)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: 16 }}>×</button>
                                </div>
                              ))}
                            </div>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
                            <button type="button" onClick={() => { setShowApplyModal(false); setApplyInternship(null); setApplicationMessage(''); setUploadedFiles([]); }} style={{ background: '#64748b', color: '#fff', padding: '8px 16px', borderRadius: 6, border: 'none', cursor: 'pointer' }}>Cancel</button>
                            <button type="submit" style={{ background: '#2563eb', color: '#fff', padding: '8px 16px', borderRadius: 6, border: 'none', cursor: 'pointer' }}>Submit Application</button>
                          </div>
                        </form>
                      </div>
                    </div>
                  )}
                  {showInternshipDetails && (
                    <div className="student-modal-bg" onClick={() => setShowInternshipDetails(null)}>
                      <div className="student-modal" onClick={e => e.stopPropagation()}>
                        <h3>Internship Details</h3>
                        <p><strong>Title:</strong> {showInternshipDetails.title}</p>
                        <p><strong>Company:</strong> {showInternshipDetails.company}</p>
                        <p><strong>Duration:</strong> {showInternshipDetails.duration}</p>
                        <p><strong>Type:</strong> {showInternshipDetails.type}</p>
                        <p><strong>Location:</strong> {showInternshipDetails.location}</p>
                        <p><strong>Start Date:</strong> {showInternshipDetails.startDate}</p>
                        <p><strong>End Date:</strong> {showInternshipDetails.endDate}</p>
                        <p><strong>Requirements:</strong> {showInternshipDetails.requirements}</p>
                        <button className="student-tab-btn" style={{ background: '#2563eb', color: '#fff', marginTop: 10 }} onClick={() => handleApply(showInternshipDetails)}>Apply Now</button>
                        <button className="student-tab-btn" style={{ marginTop: 10 }} onClick={() => setShowInternshipDetails(null)}>Close</button>
                      </div>
                    </div>
                  )}
                </>
              )}
              {/* Applications Tab */}
              {tab === 'applications' && (
                <>
                  <div style={{ marginBottom: 18, display: 'flex', gap: 10 }}>
                    <input className="explore-pill" placeholder="Search applications" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                    <select className="explore-pill" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                      <option value=''>All Statuses</option>
                      <option value='Applied'>Applied</option>
                      <option value='Interviewed'>Interviewed</option>
                      <option value='Accepted'>Accepted</option>
                      <option value='Rejected'>Rejected</option>
                    </select>
                  </div>
                  <ul className="student-card-list">
                    {filteredApplications.map(a => (
                      <li key={a.id} className="student-card-item">
                        <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb' }}>{a.title} 
                          <span style={{
                            background: a.status === 'Accepted' ? '#dcfce7' : 
                                       a.status === 'Rejected' ? '#fee2e2' :
                                       a.status === 'Finalized' ? '#e0e7ff' : '#fef3c7',
                            color: a.status === 'Accepted' ? '#16a34a' :
                                   a.status === 'Rejected' ? '#dc2626' :
                                   a.status === 'Finalized' ? '#2563eb' : '#d97706',
                            padding: '4px 12px',
                            borderRadius: 999,
                            fontSize: 12,
                            fontWeight: 500,
                            marginLeft: 8
                          }}>
                            {a.status}
                          </span>
                        </div>
                        <div><FaBuilding style={{ marginRight: 6 }} /> {a.company}</div>
                        <div><FaCalendarAlt style={{ marginRight: 6 }} /> Applied: {a.appliedDate}</div>
                        <div><FaClock style={{ marginRight: 6 }} /> Last Update: {a.lastUpdate}</div>
                        {a.files && a.files.length > 0 && (
                          <div style={{ marginTop: 8, fontSize: 15 }}><b>Uploaded Files:</b>
                            <ul style={{ margin: 0, paddingLeft: 18 }}>
                              {a.files.map((f, idx) => <li key={idx}>{f.name} ({f.type || 'file'})</li>)}
                            </ul>
                          </div>
                        )}
                        <div className="actions">
                          <button className="student-tab-btn" onClick={() => setShowApplicationDetails(a)}>View Details</button>
                        </div>
                      </li>
                    ))}
      </ul>
                  {showApplicationDetails && (
                    <div className="student-modal-bg" onClick={() => setShowApplicationDetails(null)}>
                      <div className="student-modal" onClick={e => e.stopPropagation()}>
                        <h3>Application Details</h3>
                        <p><strong>Position:</strong> {showApplicationDetails.title}</p>
                        <p><strong>Company:</strong> {showApplicationDetails.company}</p>
                        <p><strong>Status:</strong> {showApplicationDetails.status}</p>
                        <p><strong>Applied Date:</strong> {showApplicationDetails.appliedDate}</p>
                        <p><strong>Last Update:</strong> {showApplicationDetails.lastUpdate}</p>
                        <button className="student-tab-btn" style={{ marginTop: 10 }} onClick={() => setShowApplicationDetails(null)}>Close</button>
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
                      <option value='Submitted'>Submitted</option>
                      <option value='Draft'>Draft</option>
                    </select>
                  </div>
                  <ul className="student-card-list">
                    {filteredReports.map(r => (
                      <li key={r.id} className="student-card-item">
                        <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb' }}>{r.title} <span className={`student-status-badge ${r.status}`}>{r.status}</span></div>
                        <div><FaBuilding style={{ marginRight: 6 }} /> {r.company}</div>
                        <div><FaCalendarAlt style={{ marginRight: 6 }} /> {r.submissionDate ? `Submitted: ${r.submissionDate}` : 'Not submitted yet'}</div>
                        <div><b>Details:</b> {r.details}</div>
                        <div className="actions">
                          {r.status === 'Draft' && (
                            <button className="student-tab-btn" style={{ background: '#2563eb', color: '#fff' }} onClick={() => handleSubmitReport(r.id)}>Submit Report</button>
                          )}
                          <button className="student-tab-btn" onClick={() => setShowReportDetails(r)}>View Details</button>
                        </div>
                        {['rejected', 'flagged'].includes((r.status || '').toLowerCase()) && (
                          <button
                            className="student-tab-btn"
                            style={{ background: '#2563eb', color: '#fff', marginTop: 8 }}
                            onClick={() => handleOpenAppealModal(r)}
                          >
                            Appeal
                          </button>
                        )}
          </li>
        ))}
      </ul>
                  {showReportDetails && (
                    <div className="student-modal-bg" onClick={() => setShowReportDetails(null)}>
                      <div className="student-modal" onClick={e => e.stopPropagation()}>
                        <h3>Report Details</h3>
                        <p><strong>Title:</strong> {showReportDetails.title}</p>
                        <p><strong>Company:</strong> {showReportDetails.company}</p>
                        <p><strong>Status:</strong> {showReportDetails.status}</p>
                        <p><strong>Submission Date:</strong> {showReportDetails.submissionDate || 'Not submitted yet'}</p>
                        <p><strong>Details:</strong> {showReportDetails.details}</p>
                        {showReportDetails.status === 'Draft' && (
                          <button className="student-tab-btn" style={{ background: '#2563eb', color: '#fff', marginTop: 10 }} onClick={() => handleSubmitReport(showReportDetails.id)}>Submit Report</button>
                        )}
                        <button className="student-tab-btn" style={{ marginTop: 10 }} onClick={() => setShowReportDetails(null)}>Close</button>
                      </div>
                    </div>
                  )}
                </>
              )}
              {/* Statistics Tab */}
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
                  <button className="student-tab-btn" style={{ background: '#2563eb', color: '#fff', marginTop: 18 }} onClick={() => setNotification('📊 Statistics downloaded (simulated)!')}><FaDownload style={{ marginRight: 8 }} />Download Statistics</button>
                </>
              )}
              {/* My Internships Tab */}
              {tab === 'my-internships' && (
                <>
                  <div style={{ marginBottom: 18, display: 'flex', gap: 10 }}>
                    <input className="explore-pill" placeholder="Search internships" value={internshipSearch} onChange={e => setInternshipSearch(e.target.value)} />
                    <select className="explore-pill" value={internshipStatusFilter} onChange={e => setInternshipStatusFilter(e.target.value)}>
                      <option value='all'>All Statuses</option>
                      <option value='Current Intern'>Current Internships</option>
                      <option value='Internship Complete'>Completed Internships</option>
                    </select>
                    <input type="date" className="explore-pill" value={internshipStartDate} onChange={e => setInternshipStartDate(e.target.value)} />
                    <input type="date" className="explore-pill" value={internshipEndDate} onChange={e => setInternshipEndDate(e.target.value)} />
                  </div>

                  {/* Current Internships */}
                  <div style={{ fontWeight: 600, color: '#059669', marginBottom: 8 }}>Current Internships</div>
                  <ul className="student-card-list">
                    {filteredCurrentInternships.length === 0 && <li className="student-card-item">No current internships found.</li>}
                    {filteredCurrentInternships.map(a => (
                        <li key={a.id} className="student-card-item">
                        <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb' }}>{a.title} 
                          <span style={{
                            background: '#dcfce7',
                            color: '#16a34a',
                            padding: '4px 12px',
                            borderRadius: 999,
                            fontSize: 12,
                            fontWeight: 500,
                            marginLeft: 8
                          }}>
                            {a.status}
                          </span>
                        </div>
                          <div><FaBuilding style={{ marginRight: 6 }} /> {a.company}</div>
                        <div><FaCalendarAlt style={{ marginRight: 6 }} /> Start: {a.startDate}</div>
                        <div><FaClock style={{ marginRight: 6 }} /> End: {a.endDate}</div>
                        <div><FaUser style={{ marginRight: 6 }} /> Mentor: {a.mentor}</div>
                        {a.progress && (
                          <div style={{ marginTop: 8 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                              <span style={{ fontSize: 14, color: '#64748b' }}>Progress</span>
                              <span style={{ fontSize: 14, color: '#64748b' }}>{a.progress}%</span>
                          </div>
                            <div style={{ height: 8, background: '#e2e8f0', borderRadius: 4, overflow: 'hidden' }}>
                              <div style={{ width: `${a.progress}%`, height: '100%', background: '#2563eb', borderRadius: 4 }} />
                            </div>
                            </div>
                          )}
                        </li>
                    ))}
                  </ul>

                  {/* Past Internships */}
                  <div style={{ fontWeight: 600, color: '#2563eb', margin: '24px 0 8px 0' }}>Past Internships</div>
                  <ul className="student-card-list">
                    {filteredPastInternships.length === 0 && <li className="student-card-item">No past internships found.</li>}
                    {filteredPastInternships.map(a => (
                        <li key={a.id} className="student-card-item">
                        <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb' }}>{a.title} 
                          <span style={{
                            background: '#e0e7ff',
                            color: '#2563eb',
                            padding: '4px 12px',
                            borderRadius: 999,
                            fontSize: 12,
                            fontWeight: 500,
                            marginLeft: 8
                          }}>
                            {a.status}
                          </span>
                        </div>
                          <div><FaBuilding style={{ marginRight: 6 }} /> {a.company}</div>
                        <div><FaCalendarAlt style={{ marginRight: 6 }} /> Start: {a.startDate}</div>
                        <div><FaClock style={{ marginRight: 6 }} /> End: {a.endDate}</div>
                        <div><FaUser style={{ marginRight: 6 }} /> Mentor: {a.mentor}</div>
                        {a.finalGrade && (
                          <div style={{ marginTop: 8, fontSize: 14, color: '#64748b' }}>
                            Final Grade: <span style={{ color: '#16a34a', fontWeight: 600 }}>{a.finalGrade}</span>
                            </div>
                          )}
                        </li>
                    ))}
                  </ul>
                </>
              )}
              {/* Courses Tab */}
              {tab === 'courses' && (
                <>
                  <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', marginBottom: 18 }}>Courses in {studentInfo.major}</div>
                  <ul className="student-card-list">
                    {courses.map(course => (
                      <li key={course.id} className="student-card-item" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <input
                          type="checkbox"
                          checked={selectedCourses.includes(course.id)}
                          onChange={() => handleCourseToggle(course.id)}
                          id={`course-${course.id}`}
                        />
                        <label htmlFor={`course-${course.id}`} style={{ fontSize: 16, color: '#1e293b', fontWeight: 500 }}>{course.name}</label>
          </li>
        ))}
      </ul>
                  <div style={{ marginTop: 18, color: '#059669', fontWeight: 600 }}>
                    Selected Courses that helped during your internship:
                    <ul style={{ margin: 0, paddingLeft: 18 }}>
                      {selectedCourses.length === 0 && <li style={{ color: '#64748b' }}>None selected yet.</li>}
                      {selectedCourses.map(id => {
                        const course = courses.find(c => c.id === id);
                        return <li key={id}>{course ? course.name : ''}</li>;
                      })}
                    </ul>
                  </div>
                </>
              )}
              {/* Videos Tab */}
              {tab === 'videos' && (
                <>
                  <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', marginBottom: 18 }}>Internship Requirement Video</div>
                  <div style={{ marginBottom: 16, color: '#475569', fontSize: 16 }}>
                    Watch this short video to learn what kinds of internships count towards your internship requirement as a {studentInfo.major} major.
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <iframe width="420" height="236" src="https://www.youtube.com/embed/6y74uab34wg?si=wSFAA-AuV6WpiQ28" title="Internship Requirement Video" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                  </div>
                </>
              )}
              {/* Notifications Tab */}
              {tab === 'notifications' && (
                <>
                  <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', marginBottom: 18 }}>Notifications</div>
                  <ul className="student-card-list">
                    {studentNotifications.length === 0 && <li className="student-card-item">No notifications yet.</li>}
                    {studentNotifications.map(n => (
                      <li key={n.id} className="student-card-item">
                        <div style={{ fontWeight: 600, fontSize: 16, color: '#1e293b', marginBottom: 4 }}>{n.message}</div>
                        <div style={{ fontSize: 13, color: '#64748b' }}>{n.date}</div>
                      </li>
                    ))}
                    {/* Show report status notifications */}
                    {reportStatusNotifications.map(n => (
                      <li key={n.id} className="student-card-item" style={{ borderLeft: n.status === 'accepted' ? '6px solid #059669' : n.status === 'flagged' ? '6px solid #fbbf24' : '6px solid #dc2626' }}>
                        <div style={{ fontWeight: 600, fontSize: 16, color: n.status === 'accepted' ? '#059669' : n.status === 'flagged' ? '#fbbf24' : '#dc2626', marginBottom: 4 }}>{n.message}</div>
                        <div style={{ fontSize: 13, color: '#64748b' }}>{n.date}</div>
                        {n.comment && (['flagged', 'rejected'].includes(n.status)) && (
                          <div style={{ fontSize: 14, color: '#dc2626', marginTop: 6 }}><b>Faculty Comments:</b> {n.comment}</div>
                        )}
          </li>
        ))}
      </ul>
                </>
              )}
              {/* Completed Internships Tab */}
              {tab === 'completed' && (
                <div style={{ background: '#fff', borderRadius: 20, padding: '30px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', color: '#1e293b' }}>
                  <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', marginBottom: 18 }}>Evaluation and Reporting</div>
                  <ul className="student-card-list">
                    {filteredPastInternships.length === 0 && <li className="student-card-item">No completed internships found.</li>}
                    {filteredPastInternships.map(a => (
                      <li key={a.id} className="student-card-item" style={{ cursor: 'pointer', background: selectedCompletedInternshipId === a.id ? '#e0e7ff' : undefined }} onClick={() => setSelectedCompletedInternshipId(a.id)}>
                        <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb' }}>{a.title} <span className={`student-status-badge ${a.status}`}>{a.status}</span></div>
                        <div><FaBuilding style={{ marginRight: 6 }} /> {a.company}</div>
                        <div><FaCalendarAlt style={{ marginRight: 6 }} /> Start: {a.appliedDate}</div>
                        <div><FaClock style={{ marginRight: 6 }} /> Last Update: {a.lastUpdate}</div>
                      </li>
                    ))}
                  </ul>
                  {selectedCompletedInternshipId ? (() => {
                    const a = filteredPastInternships.find(i => i.id === selectedCompletedInternshipId);
                    const reportObj = internshipReports.find(r => r.internshipId === a.id);
                    const evalObj = evaluations.find(e => e.internId === a.id);
                    return (
                      <div style={{ marginTop: 24, background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 2px 12px #2563eb22' }}>
                        {/* Evaluation Section */}
                        <div style={{ marginTop: 12, marginBottom: 12 }}>
                          <b>Company Evaluation:</b>
                          {evalObj ? (
                            <div>
                              <div>Rating: {evalObj.rating} ★</div>
                              <div>Comments: {evalObj.comments}</div>
                              <div>Recommend: {evalObj.recommend === 'yes' ? 'Yes' : 'No'}</div>
                              <button className="student-tab-btn" onClick={() => { setEvalEdit(a); setShowEvalModal(true); }}>Edit</button>
                              <button className="student-tab-btn" style={{ background: '#dc2626', color: '#fff' }} onClick={() => setEvaluations(prev => prev.filter(e => e.internId !== a.id))}>Delete</button>
                          </div>
                          ) : (
                            <button className="student-tab-btn" style={{ background: '#2563eb', color: '#fff' }} onClick={() => { setEvalEdit(a); setShowEvalModal(true); }}>Add Evaluation</button>
                          )}
                          <div style={{ fontSize: 13, color: '#64748b' }}>This can only be done once.</div>
                              </div>
                        {/* Report Section */}
                        <div style={{ marginTop: 12, marginBottom: 12 }}>
                          <b>Internship Report:</b>
                          {reportObj && reportObj.finalized ? (
                            <div>
                              <div><b>Title:</b> {reportObj.title}</div>
                              <div><b>Introduction:</b> {reportObj.intro}</div>
                              <div><b>Body:</b> {reportObj.body}</div>
                              <div style={{ color: '#059669', fontWeight: 600 }}>Finalized</div>
                              </div>
                          ) : (
                            <button className="student-tab-btn" style={{ background: '#2563eb', color: '#fff' }} onClick={() => { setReportEdit(a); setShowReportModal(true); }}>Add/Edit Report</button>
                              )}
                          {reportObj && !reportObj.finalized && (
                            <button className="student-tab-btn" style={{ background: '#059669', color: '#fff', marginLeft: 10 }} onClick={() => setInternshipReports(prev => prev.map(r => r.internshipId === a.id ? { ...r, finalized: true } : r))}>Finalize Report</button>
                          )}
                        </div>
                        {/* Courses Section */}
                        <div style={{ marginTop: 12, marginBottom: 12 }}>
                          <b>Courses that helped during internship:</b>
                              <ul style={{ margin: 0, paddingLeft: 18 }}>
                            {courses.map(course => (
                              <li key={course.id} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <input
                                  type="checkbox"
                                  checked={selectedCourses.includes(course.id)}
                                  onChange={() => setSelectedCourses(prev => prev.includes(course.id) ? prev.filter(id => id !== course.id) : [...prev, course.id])}
                                  disabled={reportObj && reportObj.finalized}
                                />
                                <span>{course.name}</span>
                        </li>
                            ))}
                  </ul>
                      </div>
                    </div>
                    );
                  })() : <div style={{ marginTop: 24, color: '#64748b', fontWeight: 500 }}>Select a completed internship to view and submit your evaluation, report, and courses.</div>}
                </div>
              )}
              {/* Appointments Tab */}
              {tab === 'appointments' && isPROStudent && (
                <>
                  <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', marginBottom: 18 }}>Appointments for Video Call</div>
                  <button className="student-tab-btn" style={{ background: '#2563eb', color: '#fff', marginBottom: 18 }} onClick={handleOpenAppointmentModal}>Request Appointment</button>
                  <ul className="student-card-list">
                    {appointments.length === 0 && <li className="student-card-item">No appointments yet.</li>}
                    {appointments.map(a => (
                      <li key={a.id} className="student-card-item">
                        <div><b>Date:</b> {a.date} <b>Time:</b> {a.time}</div>
                        <div><b>Reason:</b> {a.reason}</div>
                        <div><b>Status:</b> <span style={{ color: a.status === 'accepted' ? '#059669' : a.status === 'rejected' ? '#dc2626' : '#fbbf24', fontWeight: 600 }}>{a.status}</span></div>
                        <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                          {a.status === 'pending' && <button className="student-tab-btn" style={{ background: '#059669', color: '#fff' }} onClick={() => handleSimulateAccept(a.id)}>Simulate Accept</button>}
                          {a.status === 'pending' && <button className="student-tab-btn" style={{ background: '#dc2626', color: '#fff' }} onClick={() => handleSimulateReject(a.id)}>Simulate Reject</button>}
                          {a.status === 'accepted' && <button className="student-tab-btn" style={{ background: a.online ? '#059669' : '#64748b', color: '#fff' }} onClick={() => handleSimulateOnline(a.id)}>{a.online ? 'SCAD Office is Online' : 'Check if SCAD Office is Online'}</button>}
                        </div>
                      </li>
        ))}
      </ul>
                  {showAppointmentModal && (
                    <div className="student-modal-bg" onClick={() => setShowAppointmentModal(false)}>
                      <div className="student-modal" onClick={e => e.stopPropagation()}>
                        <h3>Request Appointment</h3>
                        <form onSubmit={handleAppointmentFormSubmit}>
                          <label style={{ fontWeight: 600 }}>Date:</label>
                          <input name="date" type="date" value={appointmentForm.date} onChange={handleAppointmentFormChange} style={{ width: '100%', marginBottom: 10 }} required />
                          <label style={{ fontWeight: 600 }}>Time:</label>
                          <input name="time" type="time" value={appointmentForm.time} onChange={handleAppointmentFormChange} style={{ width: '100%', marginBottom: 10 }} required />
                          <label style={{ fontWeight: 600 }}>Reason:</label>
                          <textarea name="reason" value={appointmentForm.reason} onChange={handleAppointmentFormChange} style={{ width: '100%', marginBottom: 10 }} required />
                          <button className="student-tab-btn" style={{ background: '#2563eb', color: '#fff', marginTop: 10 }} type="submit">Submit</button>
                          <button className="student-tab-btn" style={{ marginTop: 10, marginLeft: 10 }} type="button" onClick={() => setShowAppointmentModal(false)}>Cancel</button>
                        </form>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </section>
        </div>
      </div>
      {/* Toast for notifications */}
      {notification && (
        <div className="student-toast"><FaInfoCircle /> {notification}</div>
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

              {/* Job Interests */}
              <div style={{ marginBottom: 24 }}>
                <h3 style={{ color: '#475569', fontSize: 18, marginBottom: 16 }}>Job Interests</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Primary Interest</label>
                    <input
                      type="text"
                      name="jobInterests.primary"
                      value={editProfile.jobInterests.primary}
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
                      value={editProfile.jobInterests.secondary}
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
                      value={editProfile.jobInterests.preferredRoles}
                      onChange={handleEditProfileChange}
                      placeholder="Comma-separated roles"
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
                      value={editProfile.jobInterests.preferredIndustries}
                      onChange={handleEditProfileChange}
                      placeholder="Comma-separated industries"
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

              {/* Skills and Languages */}
              <div style={{ marginBottom: 24 }}>
                <h3 style={{ color: '#475569', fontSize: 18, marginBottom: 16 }}>Skills & Languages</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Skills</label>
                    <input
                      type="text"
                      name="skills"
                      value={editProfile.skills.join(', ')}
                      onChange={handleEditProfileChange}
                      placeholder="Comma-separated skills"
                      style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: 6,
                        border: '1px solid #e2e8f0'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Languages</label>
                    <input
                      type="text"
                      name="languages"
                      value={editProfile.languages.join(', ')}
                      onChange={handleEditProfileChange}
                      placeholder="Comma-separated languages"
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

              {/* Internships Section */}
              <div style={{ marginBottom: 24 }}>
                <h3 style={{ color: '#475569', fontSize: 18, marginBottom: 16 }}>Previous Internships</h3>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 12 }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Company</label>
                      <input
                        type="text"
                        value={newInternship.company}
                        onChange={e => setNewInternship(prev => ({ ...prev, company: e.target.value }))}
                        placeholder="Company name"
                        style={{
                          width: '100%',
                          padding: '8px',
                          borderRadius: 6,
                          border: '1px solid #e2e8f0'
                        }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Role</label>
                      <input
                        type="text"
                        value={newInternship.role}
                        onChange={e => setNewInternship(prev => ({ ...prev, role: e.target.value }))}
                        placeholder="Your role"
                        style={{
                          width: '100%',
                          padding: '8px',
                          borderRadius: 6,
                          border: '1px solid #e2e8f0'
                        }}
                      />
                    </div>
                  </div>
                  <div style={{ marginBottom: 12 }}>
                    <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Duration</label>
                    <input
                      type="text"
                      value={newInternship.duration}
                      onChange={e => setNewInternship(prev => ({ ...prev, duration: e.target.value }))}
                      placeholder="e.g., Summer 2023, 3 months"
                      style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: 6,
                        border: '1px solid #e2e8f0'
                      }}
                    />
                  </div>
                  <div style={{ marginBottom: 12 }}>
                    <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Responsibilities</label>
                    <textarea
                      value={newInternship.responsibilities}
                      onChange={e => setNewInternship(prev => ({ ...prev, responsibilities: e.target.value }))}
                      placeholder="Describe your responsibilities and achievements"
                      style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: 6,
                        border: '1px solid #e2e8f0',
                        minHeight: '80px'
                      }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleAddInternship}
                    style={{
                      background: '#2563eb',
                      color: '#fff',
                      padding: '8px 16px',
                      borderRadius: 6,
                      border: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    Add Internship
                  </button>
                </div>
                {Array.isArray(editProfile.internships) && editProfile.internships.map(internship => (
                  <div key={internship.id} style={{ background: '#f8fafc', padding: 12, borderRadius: 6, marginBottom: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <div style={{ fontWeight: 600 }}>{internship.role} at {internship.company}</div>
                        <div style={{ color: '#64748b', fontSize: 14 }}>{internship.duration}</div>
                        <div style={{ marginTop: 4, fontSize: 14 }}>{internship.responsibilities}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveInternship(internship.id)}
                        style={{
                          background: '#ef4444',
                          color: '#fff',
                          padding: '4px 8px',
                          borderRadius: 4,
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: 12
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Part-time Jobs Section */}
              <div style={{ marginBottom: 24 }}>
                <h3 style={{ color: '#475569', fontSize: 18, marginBottom: 16 }}>Part-time Jobs</h3>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 12 }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Company</label>
                      <input
                        type="text"
                        value={newPartTimeJob.company}
                        onChange={e => setNewPartTimeJob(prev => ({ ...prev, company: e.target.value }))}
                        placeholder="Company name"
                        style={{
                          width: '100%',
                          padding: '8px',
                          borderRadius: 6,
                          border: '1px solid #e2e8f0'
                        }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Role</label>
                      <input
                        type="text"
                        value={newPartTimeJob.role}
                        onChange={e => setNewPartTimeJob(prev => ({ ...prev, role: e.target.value }))}
                        placeholder="Your role"
                        style={{
                          width: '100%',
                          padding: '8px',
                          borderRadius: 6,
                          border: '1px solid #e2e8f0'
                        }}
                      />
                    </div>
                  </div>
                  <div style={{ marginBottom: 12 }}>
                    <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Duration</label>
                    <input
                      type="text"
                      value={newPartTimeJob.duration}
                      onChange={e => setNewPartTimeJob(prev => ({ ...prev, duration: e.target.value }))}
                      placeholder="e.g., 2022-2023, 1 year"
                      style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: 6,
                        border: '1px solid #e2e8f0'
                      }}
                    />
                  </div>
                  <div style={{ marginBottom: 12 }}>
                    <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Responsibilities</label>
                    <textarea
                      value={newPartTimeJob.responsibilities}
                      onChange={e => setNewPartTimeJob(prev => ({ ...prev, responsibilities: e.target.value }))}
                      placeholder="Describe your responsibilities and achievements"
                      style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: 6,
                        border: '1px solid #e2e8f0',
                        minHeight: '80px'
                      }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleAddPartTimeJob}
                    style={{
                      background: '#2563eb',
                      color: '#fff',
                      padding: '8px 16px',
                      borderRadius: 6,
                      border: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    Add Part-time Job
                  </button>
                </div>
                {Array.isArray(editProfile.partTimeJobs) && editProfile.partTimeJobs.map(job => (
                  <div key={job.id} style={{ background: '#f8fafc', padding: 12, borderRadius: 6, marginBottom: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <div style={{ fontWeight: 600 }}>{job.role} at {job.company}</div>
                        <div style={{ color: '#64748b', fontSize: 14 }}>{job.duration}</div>
                        <div style={{ marginTop: 4, fontSize: 14 }}>{job.responsibilities}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemovePartTimeJob(job.id)}
                        style={{
                          background: '#ef4444',
                          color: '#fff',
                          padding: '4px 8px',
                          borderRadius: 4,
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: 12
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Activities Section */}
              <div style={{ marginBottom: 24 }}>
                <h3 style={{ color: '#475569', fontSize: 18, marginBottom: 16 }}>College Activities</h3>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ marginBottom: 12 }}>
                    <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Activity Name</label>
                    <input
                      type="text"
                      value={newActivity.name}
                      onChange={e => setNewActivity(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g., Robotics Club, Student Council"
                      style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: 6,
                        border: '1px solid #e2e8f0'
                      }}
                    />
                  </div>
                  <div style={{ marginBottom: 12 }}>
                    <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Your Role</label>
                    <input
                      type="text"
                      value={newActivity.role}
                      onChange={e => setNewActivity(prev => ({ ...prev, role: e.target.value }))}
                      placeholder="e.g., Team Lead, Member"
                      style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: 6,
                        border: '1px solid #e2e8f0'
                      }}
                    />
                  </div>
                  <div style={{ marginBottom: 12 }}>
                    <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Duration</label>
                    <input
                      type="text"
                      value={newActivity.duration}
                      onChange={e => setNewActivity(prev => ({ ...prev, duration: e.target.value }))}
                      placeholder="e.g., 2022-2023, 2 semesters"
                      style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: 6,
                        border: '1px solid #e2e8f0'
                      }}
                    />
                  </div>
                  <div style={{ marginBottom: 12 }}>
                    <label style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Description</label>
                    <textarea
                      value={newActivity.description}
                      onChange={e => setNewActivity(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Describe your involvement and achievements"
                      style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: 6,
                        border: '1px solid #e2e8f0',
                        minHeight: '80px'
                      }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleAddActivity}
                    style={{
                      background: '#2563eb',
                      color: '#fff',
                      padding: '8px 16px',
                      borderRadius: 6,
                      border: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    Add Activity
                  </button>
                </div>
                {Array.isArray(editProfile.activities) && editProfile.activities.map(activity => (
                  <div key={activity.id} style={{ background: '#f8fafc', padding: 12, borderRadius: 6, marginBottom: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <div style={{ fontWeight: 600 }}>{activity.name}</div>
                        <div style={{ color: '#64748b', fontSize: 14 }}>Role: {activity.role}</div>
                        <div style={{ color: '#64748b', fontSize: 14 }}>Duration: {activity.duration}</div>
                        <div style={{ marginTop: 4, fontSize: 14 }}>{activity.description}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveActivity(activity.id)}
                        style={{
                          background: '#ef4444',
                          color: '#fff',
                          padding: '4px 8px',
                          borderRadius: 4,
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: 12
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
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
      {showApplyModal && applyInternship && (
        <div className="student-modal-bg" onClick={() => setShowApplyModal(false)}>
          <div className="student-modal" onClick={e => e.stopPropagation()}>
            <h3>Apply to {applyInternship.title} at {applyInternship.company}</h3>
            <form onSubmit={handleSubmitApplication}>
              <label style={{ fontWeight: 600, marginBottom: 8, display: 'block' }}>Upload CV/Certificates (PDF, DOC, JPG, PNG):</label>
              <input type="file" multiple accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" onChange={handleFileChange} style={{ marginBottom: 14 }} />
              {uploadedFiles.length > 0 && (
                <ul style={{ fontSize: 15, marginBottom: 10 }}>
                  {uploadedFiles.map((f, idx) => <li key={idx}>{f.name} ({f.type || 'file'})</li>)}
                </ul>
              )}
              <button className="student-tab-btn" style={{ background: '#2563eb', color: '#fff', marginTop: 10 }} type="submit">Submit Application</button>
              <button className="student-tab-btn" style={{ marginTop: 10, marginLeft: 10 }} type="button" onClick={() => setShowApplyModal(false)}>Cancel</button>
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
        <div className="student-modal-bg" onClick={() => setShowReportModal(false)}>
          <div className="student-modal" onClick={e => e.stopPropagation()}>
            <h3>{reportEdit && internshipReports.find(r => r.internshipId === reportEdit.internshipId) ? (reportForm.finalized ? 'View Finalized Report' : 'Edit Report') : 'Add Internship Report'}</h3>
            {reportForm.finalized ? (
              <>
                <div style={{ marginBottom: 10 }}><b>Title:</b> {reportForm.title}</div>
                <div style={{ marginBottom: 10 }}><b>Introduction:</b> {reportForm.intro}</div>
                <div style={{ marginBottom: 10 }}><b>Body:</b> {reportForm.body}</div>
                <button className="student-tab-btn" style={{ marginTop: 10 }} onClick={() => setShowReportModal(false)}>Close</button>
        </>
      ) : (
              <form onSubmit={handleReportFormSubmit}>
                <label style={{ fontWeight: 600 }}>Title:</label>
                <input name="title" value={reportForm.title} onChange={handleReportFormChange} style={{ width: '100%', marginBottom: 10 }} required />
                <label style={{ fontWeight: 600 }}>Introduction:</label>
                <textarea name="intro" value={reportForm.intro} onChange={handleReportFormChange} style={{ width: '100%', marginBottom: 10 }} required />
                <label style={{ fontWeight: 600 }}>Body:</label>
                <textarea name="body" value={reportForm.body} onChange={handleReportFormChange} style={{ width: '100%', marginBottom: 10 }} required />
                <button className="student-tab-btn" style={{ background: '#2563eb', color: '#fff', marginTop: 10 }} type="submit">Save</button>
                <button className="student-tab-btn" style={{ marginTop: 10, marginLeft: 10 }} type="button" onClick={() => setShowReportModal(false)}>Cancel</button>
              </form>
            )}
          </div>
        </div>
      )}
      {showFinalizedReport && (
        <div className="student-modal-bg" onClick={() => setShowFinalizedReport(null)}>
          <div className="student-modal" onClick={e => e.stopPropagation()}>
            <h3>Finalized Internship Report</h3>
            <div style={{ marginBottom: 10 }}><b>Title:</b> {showFinalizedReport.title}</div>
            <div style={{ marginBottom: 10 }}><b>Introduction:</b> {showFinalizedReport.intro}</div>
            <div style={{ marginBottom: 10 }}><b>Body:</b> {showFinalizedReport.body}</div>
            <button className="student-tab-btn" style={{ marginTop: 10 }} onClick={() => setShowFinalizedReport(null)}>Close</button>
          </div>
        </div>
      )}
      {showAppealModal && (
        <div className="student-modal-bg" onClick={() => setShowAppealModal(false)}>
          <div className="student-modal" onClick={e => e.stopPropagation()}>
            <h3>Appeal Decision</h3>
            <form onSubmit={handleAppealFormSubmit}>
              <label style={{ fontWeight: 600 }}>Your Message:</label>
              <textarea value={appealForm.message} onChange={handleAppealFormChange} style={{ width: '100%', marginBottom: 10 }} required />
              <button className="student-tab-btn" style={{ background: '#2563eb', color: '#fff', marginTop: 10 }} type="submit">Submit Appeal</button>
              <button className="student-tab-btn" style={{ marginTop: 10, marginLeft: 10 }} type="button" onClick={() => setShowAppealModal(false)}>Cancel</button>
            </form>
          </div>
    </div>
      )}
      {/* Notification Popup (Toast) */}
      {showNotificationPopup && activeNotificationIndex !== null && studentNotifications[activeNotificationIndex] && (
        <div style={{
          position: 'fixed',
          top: 30,
          left: '50%',
          transform: 'translateX(-50%)',
          background: '#2563eb',
          color: '#fff',
          padding: '18px 32px',
          borderRadius: 12,
          boxShadow: '0 4px 16px #0003',
          zIndex: 3000,
          fontSize: 17,
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: 16
        }}>
          <FaBell style={{ fontSize: 22, marginRight: 10 }} />
          <span>{studentNotifications[activeNotificationIndex].message}</span>
          <button onClick={handleDismissNotificationPopup} style={{ marginLeft: 18, background: 'none', border: 'none', color: '#fff', fontSize: 22, cursor: 'pointer' }}>&times;</button>
    </div>
      )}
      {/* Add a new tab for viewing a short video about internships */}
      {tab === 'internshipVideo' && (
        <div style={{ background: '#fff', borderRadius: 20, padding: '30px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
          <h2 style={{ marginBottom: 24, color: '#1e293b', fontSize: 24 }}>Internship Video</h2>
          <p style={{ marginBottom: 16, color: '#475569' }}>Watch this short video to learn about the kinds of internships that count towards your internship requirement based on your major.</p>
          <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', maxWidth: '100%', marginBottom: 16 }}>
            <iframe
              src="https://www.youtube.com/embed/your-video-id"
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
              allowFullScreen
              title="Internship Video"
            />
          </div>
        </div>
      )}
    </>
  );
}

export default StudentDashboard;

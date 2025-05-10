import React, { useState } from 'react';
import { FaUserGraduate, FaCalendarAlt, FaChartBar, FaCheckCircle, FaEnvelope, FaDownload, FaInfoCircle, FaBriefcase, FaUserPlus, FaClipboardList, FaPlus, FaClock, FaSearch, FaFilter, FaBuilding, FaMoneyBillWave } from 'react-icons/fa';
import siemensLogo from '../assets/Siemens.jpg';
import InternshipPostForm from '../components/InternshipPostForm';
import DocumentUpload from '../components/DocumentUpload';
import EmailNotifications from '../components/EmailNotifications';
import '../styles/InternshipForm.css';
import '../styles/DocumentUpload.css';
import '../styles/EmailNotifications.css';
import { generateInternshipReport, generateEvaluationReport, generateDocumentReport, downloadPDF } from '../utils/pdfGenerator';
import { jsPDF } from 'jspdf';

function CompanyDashboard() {
  // Tabs
  const [tab, setTab] = useState('internships');

  // Company data
  const [companyInfo] = useState({
    name: 'Siemens',
    industry: 'Engineering & Technology',
    size: 'Large Enterprise',
    logo: siemensLogo,
    location: 'Cairo, Egypt',
    website: 'www.siemens.com.eg',
    description: 'Siemens is a global technology powerhouse that brings together the digital and physical worlds to benefit customers and society. The company focuses on intelligent infrastructure, sustainable energy, and digital transformation.'
  });

  const [internships, setInternships] = useState([
    {
      id: 1, 
      title: 'Software Development Intern', 
      duration: '3 months', 
      status: 'Active', 
      applicants: 15, 
      startDate: '2024-06-01', 
      endDate: '2024-08-31', 
      requirements: 'Computer Science/Engineering student, Knowledge of Java/Python, Basic understanding of software development lifecycle'
    },
    { 
      id: 2, 
      title: 'Automation Engineering Intern', 
      duration: '3 months',
      status: 'Active', 
      applicants: 8, 
      startDate: '2024-06-01', 
      endDate: '2024-08-31', 
      requirements: 'Mechatronics/Industrial Engineering student, PLC programming basics, AutoCAD knowledge'
    },
    { 
      id: 3, 
      title: 'Digital Solutions Intern', 
      duration: '2 months', 
      status: 'Draft', 
      applicants: 0, 
      startDate: '2024-07-01', 
      endDate: '2024-08-31', 
      requirements: 'Business/IT student, Strong analytical skills, Interest in digital transformation'
    },
    { 
      id: 4, 
      title: 'Power Systems Intern', 
      duration: '3 months', 
      status: 'Completed', 
      applicants: 12, 
      startDate: '2024-01-01', 
      endDate: '2024-03-31', 
      requirements: 'Electrical Engineering student, Power systems knowledge, Strong technical background'
    }
  ]);

  const [applicants, setApplicants] = useState([
    { 
      id: 1, 
      name: 'Ahmed Hassan', 
      major: 'Computer Engineering', 
      semester: 8, 
      applicationStatus: 'Applied',
      internshipStatus: 'Not Started',
      email: 'ahmed.h@guc.edu.eg', 
      internship: 'Software Development Intern', 
      appliedDate: '2024-03-15',
      gpa: 3.7,
      skills: 'Java, Python, Git, Agile'
    },
    { 
      id: 2, 
      name: 'Sara Mahmoud', 
      major: 'Mechatronics Engineering', 
      semester: 7, 
      applicationStatus: 'Applied',
      internshipStatus: 'Not Started',
      email: 'sara.m@guc.edu.eg', 
      internship: 'Automation Engineering Intern', 
      appliedDate: '2024-03-18',
      gpa: 3.5,
      skills: 'PLC, AutoCAD, Arduino'
    },
    { 
      id: 3, 
      name: 'Omar Khaled', 
      major: 'Computer Science', 
      semester: 6, 
      applicationStatus: 'Accepted',
      internshipStatus: 'Current Intern',
      email: 'omar.k@guc.edu.eg', 
      internship: 'Software Development Intern', 
      appliedDate: '2024-03-10',
      gpa: 3.9,
      skills: 'Python, React, Node.js, AWS'
    }
  ]);

  const [reports] = useState([
    { 
      id: 1, 
      student: 'Mariam Ali', 
      internship: 'Power Systems Intern', 
      title: 'Smart Grid Implementation Project', 
      status: 'Submitted', 
      submissionDate: '2024-03-25', 
      details: 'Worked on implementing smart grid solutions using Siemens technology. Focused on power distribution optimization and monitoring systems.'
    },
    { 
      id: 2, 
      student: 'Omar Khaled', 
      internship: 'Software Development Intern', 
      title: 'Industrial IoT Platform Development', 
          status: 'Pending',
      submissionDate: '2024-03-28', 
      details: 'Developing IoT platform features for industrial automation. Implementing real-time data monitoring and analytics dashboard.'
    }
  ]);

  const [statistics] = useState({
    totalInternships: 4,
    activeInternships: 2,
    totalApplicants: 35,
    acceptedApplicants: 8,
    pendingApplications: 15,
    completedInternships: 1,
    topMajors: ['Computer Engineering', 'Mechatronics Engineering', 'Electrical Engineering']
  });

  const [notifications] = useState([
    { 
      id: 1, 
      type: 'success', 
      message: 'New application received for Software Development Intern position', 
      date: '2024-03-28 10:30 AM' 
    },
    { 
      id: 2, 
      type: 'info', 
      message: 'Internship report submitted by Omar Khaled', 
      date: '2024-03-28 09:15 AM' 
    },
    { 
      id: 3, 
      type: 'info', 
      message: 'Upcoming interview scheduled with Sara Mahmoud', 
      date: '2024-03-27 02:00 PM' 
    }
  ]);

  // State for modals and notifications
  const [showInternshipDetails, setShowInternshipDetails] = useState(null);
  const [showApplicantDetails, setShowApplicantDetails] = useState(null);
  const [showReportDetails, setShowReportDetails] = useState(null);
  const [notification, setNotification] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [editInternship, setEditInternship] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', duration: '', status: '', applicants: 0, startDate: '', endDate: '', requirements: '' });
  const [showAppStatus] = useState(false);
  const [appStatus] = useState('');

  // Add a filter for internship posts
  const [selectedInternship, setSelectedInternship] = useState('all');

  // Add state for email notifications
  const [emailNotifications, setEmailNotifications] = useState([
    {
      id: 1,
      subject: 'New Application Received',
      body: 'Ahmed Hassan has applied for the Software Development Intern position. Please review their application.',
      date: '2024-03-28 10:30 AM',
      read: false,
      type: 'application'
    },
    {
      id: 2,
      subject: 'Internship Report Submitted',
      body: 'Omar Khaled has submitted their final internship report for the Software Development Intern position.',
      date: '2024-03-28 09:15 AM',
      read: true,
      type: 'report'
    },
    {
      id: 3,
      subject: 'Interview Scheduled',
      body: 'Interview with Sara Mahmoud for Automation Engineering Intern position is scheduled for tomorrow at 2:00 PM.',
      date: '2024-03-27 02:00 PM',
      read: false,
      type: 'interview'
    },
    {
      id: 4,
      subject: 'Document Verification Required',
      body: 'New documents have been uploaded by Mariam Ali for the Power Systems Intern position.',
      date: '2024-03-27 11:45 AM',
      read: false,
      type: 'document'
    },
    {
      id: 5,
      subject: 'Internship Program Update',
      body: 'New guidelines for the summer internship program have been finalized. Please review the attached documentation.',
      date: '2024-03-26 03:00 PM',
      read: true,
      type: 'announcement'
    },
    {
      id: 6,
      subject: 'Mentor Assignment',
      body: 'Omar Khaled has been assigned to Dr. Mohamed Saad for the Software Development internship program.',
      date: '2024-03-26 10:15 AM',
      read: true,
      type: 'assignment'
    },
    {
      id: 7,
      subject: 'Application Status Update',
      body: 'Your application for the SCAD Internship Program has been approved. Welcome to the program!',
      date: '2024-03-25 09:30 AM',
      read: true,
      type: 'status'
    },
    {
      id: 8,
      subject: 'Evaluation Reminder',
      body: 'Please complete the evaluation for Ahmed Hassan\'s internship period by the end of this week.',
      date: '2024-03-25 02:15 PM',
      read: false,
      type: 'reminder'
    }
  ]);

  // Add state for intern search
  const [internSearch, setInternSearch] = useState('');

  // Simulate SCAD office view
  const isSCADOffice = true;

  // Add state for evaluations (linked to applicant id and internship)
  const [evaluations, setEvaluations] = useState([]);
  const [evalEdit, setEvalEdit] = useState(null); // { applicantId, internship, rating, comments, recommendation }
  const [evalForm, setEvalForm] = useState({ rating: '', comments: '', recommendation: 'yes' });

  // Add state for documents
  const [documents, setDocuments] = useState([]);

  // Add state for SCAD internships
  const [scadInternships] = useState([
    {
      id: 1,
      companyName: 'IBM Egypt',
      industry: 'Technology',
      title: 'Full Stack Developer Intern',
      duration: '3 months',
      isPaid: true,
      salary: '5000 EGP/month',
      location: 'Cairo, Egypt',
      description: 'Join IBM Egypt as a Full Stack Developer Intern and work on enterprise-level applications.'
    },
    {
      id: 2,
      companyName: 'Vodafone Egypt',
      industry: 'Telecommunications',
      title: 'Network Engineering Intern',
      duration: '6 months',
      isPaid: true,
      salary: '4000 EGP/month',
      location: 'Smart Village, Egypt',
      description: 'Work with our network engineering team on 5G implementation projects.'
    },
    {
      id: 3,
      companyName: 'Orange Digital Center',
      industry: 'Technology',
      title: 'UI/UX Design Intern',
      duration: '2 months',
      isPaid: false,
      location: 'Cairo, Egypt',
      description: 'Design user interfaces for mobile applications and web platforms.'
    }
  ]);

  // Add state for SCAD internship filters
  const [scadSearch, setScadSearch] = useState('');
  const [industryFilter, setIndustryFilter] = useState('');
  const [durationFilter, setDurationFilter] = useState('');
  const [paidFilter, setPaidFilter] = useState('all');

  // Add state for applicant search and status filter
  const [applicantSearch, setApplicantSearch] = useState('');
  const [internStatusFilter, setInternStatusFilter] = useState('all');

  // Filtered data
  const filteredInternships = internships.filter(internship => {
    if (!internship) return false;
    
    const searchTermLower = searchTerm?.toLowerCase() || '';
    const title = internship.title?.toLowerCase() || '';
    const requirements = internship.requirements?.toLowerCase() || '';
    
    const matchesSearch = !searchTerm || 
      title.includes(searchTermLower) ||
      requirements.includes(searchTermLower);
    
    const matchesStatus = !statusFilter || internship.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const filteredApplicants = applicants.filter(a => {
    const searchMatch =
      a.name.toLowerCase().includes(applicantSearch.toLowerCase()) ||
      a.internship.toLowerCase().includes(applicantSearch.toLowerCase());
    const statusMatch =
      internStatusFilter === 'all' || a.internshipStatus === internStatusFilter;
    return searchMatch && statusMatch;
  });

  const filteredReports = reports.filter(r =>
    r.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (statusFilter === '' || r.status === statusFilter)
  );

  // Filtered current and completed interns
  const currentInterns = applicants.filter(a => 
    a.status === 'Current Intern' && 
    (a.name.toLowerCase().includes(internSearch.toLowerCase()) || 
    a.internship.toLowerCase().includes(internSearch.toLowerCase()))
  );
  
  const completedInterns = applicants.filter(a => 
    a.status === 'Internship Complete' && 
    (a.name.toLowerCase().includes(internSearch.toLowerCase()) || 
    a.internship.toLowerCase().includes(internSearch.toLowerCase()))
  );

  // Filter SCAD internships
  const filteredScadInternships = scadInternships.filter(internship => {
    const matchesSearch = 
      internship.title.toLowerCase().includes(scadSearch.toLowerCase()) ||
      internship.companyName.toLowerCase().includes(scadSearch.toLowerCase());
    
    const matchesIndustry = !industryFilter || internship.industry === industryFilter;
    const matchesDuration = !durationFilter || internship.duration === durationFilter;
    const matchesPaid = paidFilter === 'all' || 
      (paidFilter === 'paid' && internship.isPaid) || 
      (paidFilter === 'unpaid' && !internship.isPaid);

    return matchesSearch && matchesIndustry && matchesDuration && matchesPaid;
  });

  // Get unique industries and durations for filter options
  const industries = [...new Set(scadInternships.map(i => i.industry))];
  const durations = [...new Set(scadInternships.map(i => i.duration))];

  // Handlers
  const handleNewInternship = () => {
    setEditInternship({});
    setEditForm({
      title: '',
      company: '',
      description: '',
      requirements: '',
      duration: '',
      startDate: '',
      endDate: '',
      location: '',
      type: 'On-site',
      isPaid: true,
      salary: '',
      skills: [],
      education: '',
      department: '',
      supervisor: '',
      maxApplicants: '',
      applicationDeadline: '',
      status: 'Draft'
    });
  };

  // CRUD Handlers
  const handleEditInternship = (internship) => {
    setEditInternship(internship);
    setEditForm({
      title: internship.title || '',
      company: internship.company || '',
      description: internship.description || '',
      requirements: internship.requirements || '',
      duration: internship.duration || '',
      startDate: internship.startDate || '',
      endDate: internship.endDate || '',
      location: internship.location || '',
      type: internship.type || 'On-site',
      isPaid: internship.isPaid ?? true,
      salary: internship.salary || '',
      skills: internship.skills || [],
      education: internship.education || '',
      department: internship.department || '',
      supervisor: internship.supervisor || '',
      maxApplicants: internship.maxApplicants || '',
      applicationDeadline: internship.applicationDeadline || '',
      status: internship.status || 'Draft'
    });
  };
  const handleEditFormChange = (e) => {
    const { name, value } = e.target;
    setEditForm(f => ({ ...f, [name]: value }));
  };
  const handleEditFormSubmit = (formData) => {
    if (editInternship.id) {
      // Update existing internship
      setInternships(internships.map(i => i.id === editInternship.id ? { ...formData, id: i.id } : i));
    } else {
      // Create new internship
      const newInternship = {
        ...formData,
        id: Math.max(...internships.map(i => i.id)) + 1,
        applicants: 0
      };
      setInternships([...internships, newInternship]);
    }
    setEditInternship(null);
    setNotification('Internship ' + (editInternship.id ? 'updated' : 'created') + '!');
  };
  const handleDeleteInternship = (id) => {
    setInternships(internships.filter(i => i.id !== id));
    setNotification('Internship deleted!');
  };

  // Evaluation handlers
  const handleOpenEval = (applicant) => {
    const existing = evaluations.find(e => e.applicantId === applicant.id && e.internship === applicant.internship);
    if (existing) {
      setEvalEdit({ applicantId: applicant.id, internship: applicant.internship });
      setEvalForm({ rating: existing.rating, comments: existing.comments, recommendation: existing.recommendation });
    } else {
      setEvalEdit({ applicantId: applicant.id, internship: applicant.internship });
      setEvalForm({ rating: '', comments: '', recommendation: 'yes' });
    }
  };
  const handleEvalFormChange = (e) => {
    const { name, value } = e.target;
    setEvalForm(f => ({ ...f, [name]: value }));
  };
  const handleEvalFormSubmit = (e) => {
    e.preventDefault();
    setEvaluations(prev => {
      const exists = prev.find(ev => ev.applicantId === evalEdit.applicantId && ev.internship === evalEdit.internship);
      if (exists) {
        return prev.map(ev =>
          ev.applicantId === evalEdit.applicantId && ev.internship === evalEdit.internship
            ? { ...ev, ...evalForm }
            : ev
        );
      } else {
        return [...prev, { applicantId: evalEdit.applicantId, internship: evalEdit.internship, ...evalForm }];
      }
    });
    setEvalEdit(null);
  };
  const handleDeleteEval = (applicantId, internship) => {
    setEvaluations(prev => prev.filter(ev => !(ev.applicantId === applicantId && ev.internship === internship)));
  };
  const handleCancelEval = () => setEvalEdit(null);

  // Add handlers for document upload
  const handleDocumentUpload = (document) => {
    setDocuments([...documents, document]);
    setNotification('Document uploaded successfully!');
  };

  const handleDocumentVerification = (documentId, status) => {
    setDocuments(documents.map(doc => 
      doc.id === documentId 
        ? { ...doc, status, verificationNotes: status === 'Rejected' ? 'Document verification failed' : 'Document verified successfully' }
        : doc
    ));
    setNotification(`Document ${status.toLowerCase()}!`);
  };

  // Add handlers for email notifications
  const handleSendNotification = (notification) => {
    setEmailNotifications([notification, ...emailNotifications]);
    setNotification('Notification sent successfully!');
  };

  const handleMarkAsRead = (notificationId) => {
    setEmailNotifications(emailNotifications.map(notif =>
      notif.id === notificationId ? { ...notif, read: true } : notif
    ));
  };

  // Add these handlers after the existing handlers
  const handleDownloadInternshipReport = (internship) => {
    const applications = applicants.filter(a => a.internship === internship.title);
    const doc = generateInternshipReport(internship, applications);
    downloadPDF(doc, `internship-report-${internship.title.toLowerCase().replace(/\s+/g, '-')}.pdf`);
  };

  const handleDownloadEvaluationReport = (intern) => {
    const evaluation = evaluations.find(e => e.internId === intern.id);
    if (evaluation) {
      const doc = generateEvaluationReport(intern, evaluation);
      downloadPDF(doc, `evaluation-report-${intern.name.toLowerCase().replace(/\s+/g, '-')}.pdf`);
    }
  };

  const handleDownloadDocumentsReport = () => {
    const doc = generateDocumentReport(documents);
    downloadPDF(doc, 'documents-report.pdf');
  };

  // Add PDF download handlers
  const handleDownloadReportPDF = (report) => {
    const doc = new jsPDF();
    doc.text(`Report: ${report.title}`, 10, 10);
    doc.text(`Student: ${report.student}`, 10, 20);
    doc.text(`Internship: ${report.internship}`, 10, 30);
    doc.text(`Status: ${report.status}`, 10, 40);
    doc.text(`Submission Date: ${report.submissionDate}`, 10, 50);
    doc.text(`Details: ${report.details}`, 10, 60);
    doc.save(`report-${report.id}.pdf`);
  };

  const handleDownloadDocumentPDF = (document) => {
    const doc = new jsPDF();
    doc.text(`Document: ${document.name}`, 10, 10);
    doc.text(`Status: ${document.status}`, 10, 20);
    doc.text(`Notes: ${document.verificationNotes || 'N/A'}`, 10, 30);
    doc.save(`document-${document.id}.pdf`);
  };

  return (
    <>
      <style>{`
        @media (max-width: 900px) {
          .company-split-root { flex-direction: column !important; }
          .company-split-left, .company-split-right { min-width: 0 !important; width: 100% !important; max-width: 100vw !important; min-height: unset !important; height: auto !important; justify-content: flex-start !important; padding: 32px 0 !important; }
          .company-split-left { align-items: center !important; padding-bottom: 0 !important; }
          .company-card { margin-top: 0 !important; }
        }
        .company-split-left, .company-split-right { animation: fadeInSplit 1.2s cubic-bezier(.39,.575,.56,1.000) 1; }
        @keyframes fadeInSplit { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: none; } }
        .company-card input:focus, .company-card select:focus { outline: 2px solid #2563eb; box-shadow: 0 0 0 2px #c7d2fe; }
        .company-about-box { box-shadow: 0 4px 32px #1e3a8a33; transition: box-shadow 0.3s; }
        .company-tabs { 
          display: flex; 
          gap: 12px; 
          margin-bottom: 32px;
          flex-wrap: wrap;
          justify-content: center;
        }
        .company-tab-btn { 
          background: #f1f5f9; 
          color: #2563eb; 
          border: none; 
          border-radius: 999px; 
          padding: 12px 24px; 
          font-weight: 700; 
          font-size: 16px; 
          cursor: pointer; 
          transition: background 0.2s, color 0.2s; 
        }
        .company-tab-btn.active, .company-tab-btn:focus { background: #2563eb; color: #fff; outline: none; }
        .company-section { 
          width: 100%; 
          min-height: 400px;
          padding: 20px;
        }
        .company-card-list { 
          display: flex; 
          flex-direction: column; 
          gap: 24px; 
          margin: 0; 
          padding: 0; 
          list-style: none; 
        }
        .company-card-item { 
          background: #f9fafb; 
          border-radius: 16px; 
          box-shadow: 0 2px 16px #c7d2fe22; 
          padding: 28px 32px; 
          border: 1.5px solid #e0e7ff; 
          display: flex; 
          flex-direction: column; 
          gap: 12px;
          font-size: 16px;
        }
        .company-card-item .actions { 
          margin-top: 16px; 
          display: flex; 
          gap: 12px; 
        }
        .company-status-badge { display: inline-block; border-radius: 8px; padding: 2px 10px; font-size: 13px; font-weight: 600; margin-left: 8px; }
        .company-status-badge.Active { background: #bbf7d0; color: #059669; }
        .company-status-badge.Draft { background: #fef9c3; color: #b45309; }
        .company-status-badge.Completed { background: #e0e7ff; color: #2563eb; }
        .company-status-badge.Applied { background: #fef9c3; color: #b45309; }
        .company-status-badge.Interviewed { background: #e0e7ff; color: #2563eb; }
        .company-status-badge.Accepted { background: #bbf7d0; color: #059669; }
        .company-status-badge.Rejected { background: #fee2e2; color: #dc2626; }
        .company-status-badge.Submitted { background: #bbf7d0; color: #059669; }
        .company-status-badge.Pending { background: #fef9c3; color: #b45309; }
        .company-modal-bg { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.18); z-index: 9999; display: flex; align-items: center; justify-content: center; }
        .company-modal { background: #fff; border-radius: 16px; padding: 2rem 2.5rem; min-width: 320px; box-shadow: 0 8px 32px #0005; font-size: 17px; font-weight: 500; outline: 3px solid #2563eb; color: #1e293b; }
        .company-toast { position: fixed; top: 32px; right: 32px; background: #bbf7d0; color: #059669; border-radius: 8px; padding: 14px 28px; font-weight: 700; font-size: 16px; box-shadow: 0 2px 8px #05966922; z-index: 9999; display: flex; align-items: center; gap: 10px; }
        .scad-theme {
          background: linear-gradient(120deg, #1e40af 0%, #2563eb 50%, #1e40af 100%);
        }
        .scad-card {
          border-color: #2563eb;
        }
        .scad-btn {
          background: #2563eb;
          color: white;
        }
        .scad-btn:hover {
          background: #1e40af;
        }
      `}</style>
      <div className="company-split-root scad-theme" style={{ minHeight: '100vh', width: '100vw', display: 'flex', flexDirection: 'row', fontFamily: 'Segoe UI, Arial, sans-serif' }}>
        {/* Left Side: Company Info */}
        <div className="company-split-left" style={{ flex: '0 0 30%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', background: 'none', position: 'relative', overflow: 'hidden', padding: '40px 20px' }}>
          <img 
            src={siemensLogo} 
            alt="Siemens Logo" 
            style={{ 
              width: '200px',
              height: 'auto',
              marginBottom: 32,
              objectFit: 'contain',
              borderRadius: '8px'
            }} 
          />
          <span style={{ fontWeight: 800, fontSize: 38, letterSpacing: 1.2, textShadow: '0 2px 8px #1e40af55', marginBottom: 14 }}>{companyInfo.name}</span>
          <span style={{ fontSize: 19, fontWeight: 600, color: '#e0e7ff', textShadow: '0 2px 8px #1e40af55', marginBottom: 22 }}>
            {companyInfo.industry} • {companyInfo.size} • {companyInfo.location}
          </span>
          <div className="company-about-box" style={{ maxWidth: 370, color: '#e0e7ff', fontSize: 16, textAlign: 'center', lineHeight: 1.7, background: 'rgba(37,99,235,0.18)', borderRadius: 12, padding: '20px 22px', marginBottom: 0 }}>
            {companyInfo.description}
          </div>
          <div style={{ marginTop: 32, color: '#e0e7ff', fontSize: 15, fontStyle: 'italic', textAlign: 'center', maxWidth: 340 }}>
            "Empowering Future Leaders Through Innovation"
          </div>
        </div>
        {/* Right Side: Dashboard Card */}
        <div className="company-split-right" style={{ flex: '0 0 70%', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', background: 'rgba(255,255,255,0.04)', padding: '40px 20px', minHeight: '100vh' }}>
          <section className="company-card scad-card" style={{ 
            background: '#fff', 
            borderRadius: 20, 
            boxShadow: '0 8px 32px 0 rgba(30,58,138,0.13)', 
            padding: '40px', 
            width: '95%', 
            maxWidth: '1200px',
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'stretch', 
            color: '#1e293b', 
            position: 'relative', 
            zIndex: 2 
          }}>
            {/* Tabs */}
            <div className="company-tabs">
              <button className={`company-tab-btn${tab === 'internships' ? ' active' : ''}`} onClick={() => setTab('internships')}><FaBriefcase style={{ marginRight: 6 }} /> Internships</button>
              <button className={`company-tab-btn${tab === 'applicants' ? ' active' : ''}`} onClick={() => setTab('applicants')}><FaUserPlus style={{ marginRight: 6 }} /> Applicants</button>
              <button className={`company-tab-btn${tab === 'documents' ? ' active' : ''}`} onClick={() => setTab('documents')}>📄 Documents</button>
              <button className={`company-tab-btn${tab === 'notifications' ? ' active' : ''}`} onClick={() => setTab('notifications')}>📧 Notifications</button>
              <button className={`company-tab-btn${tab === 'reports' ? ' active' : ''}`} onClick={() => setTab('reports')}><FaClipboardList style={{ marginRight: 6 }} /> Reports</button>
              <button className={`company-tab-btn${tab === 'explorer' ? ' active' : ''}`} onClick={() => setTab('explorer')}><FaSearch style={{ marginRight: 6 }} /> Explorer</button>
            </div>
            <div className="company-section">
              {/* Internships Tab */}
              {tab === 'internships' && (
                <>
                  <div style={{ marginBottom: 18, display: 'flex', gap: 10 }}>
                    <input className="explore-pill" placeholder="Search internships" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                    <select className="explore-pill" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                      <option value=''>All Statuses</option>
                      <option value='Active'>Active</option>
                      <option value='Draft'>Draft</option>
                      <option value='Completed'>Completed</option>
                    </select>
                    <button className="company-tab-btn scad-btn" style={{ background: '#2563eb', color: '#fff' }} onClick={handleNewInternship}><FaPlus style={{ marginRight: 6 }} /> New Position</button>
                  </div>
                  <ul className="company-card-list">
                    {filteredInternships.map(i => (
                      <li key={i.id} className="company-card-item">
                        <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb' }}>{i.title} <span className={`company-status-badge ${i.status}`}>{i.status}</span></div>
                        <div><FaCalendarAlt style={{ marginRight: 6 }} /> {i.duration} • {i.startDate} to {i.endDate}</div>
                        <div><FaUserGraduate style={{ marginRight: 6 }} /> {i.applicants} Applicants</div>
                        <div><b>Requirements:</b> {i.requirements}</div>
                        <div className="actions">
                          <button className="company-tab-btn" onClick={() => setShowInternshipDetails(i)}>View Details</button>
                          <button className="company-tab-btn" style={{ background: '#fbbf24', color: '#fff' }} onClick={() => handleEditInternship(i)}>Edit</button>
                          <button className="company-tab-btn" style={{ background: '#dc2626', color: '#fff' }} onClick={() => handleDeleteInternship(i.id)}>Delete</button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  {showInternshipDetails && (
                    <div className="company-modal-bg" onClick={() => setShowInternshipDetails(null)}>
                      <div className="company-modal" onClick={e => e.stopPropagation()}>
                        <h3>Internship Details</h3>
                        <p><strong>Title:</strong> {showInternshipDetails.title}</p>
                        <p><strong>Duration:</strong> {showInternshipDetails.duration}</p>
                        <p><strong>Status:</strong> {showInternshipDetails.status}</p>
                        <p><strong>Start Date:</strong> {showInternshipDetails.startDate}</p>
                        <p><strong>End Date:</strong> {showInternshipDetails.endDate}</p>
                        <p><strong>Requirements:</strong> {showInternshipDetails.requirements}</p>
                        <p><strong>Applicants:</strong> {showInternshipDetails.applicants}</p>
                        <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                          <button className="company-tab-btn" onClick={() => setShowInternshipDetails(null)}>Close</button>
                        </div>
                      </div>
                    </div>
                  )}
                  {editInternship && (
                    <div className="company-modal-bg" onClick={() => setEditInternship(null)}>
                      <div className="company-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: '800px', width: '90%', maxHeight: '90vh', overflowY: 'auto' }}>
                        <h3>{editInternship.id ? 'Edit Internship' : 'Create New Internship'}</h3>
                        <InternshipPostForm
                          onSubmit={handleEditFormSubmit}
                          initialData={editInternship.id ? editForm : null}
                        />
                      </div>
                    </div>
                  )}
                </>
              )}
              {/* Applicants Tab */}
              {tab === 'applicants' && (
                <>
                  <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', marginBottom: 18 }}>Applicants</div>
                  {/* Search and filter controls */}
                  <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
                    <input
                      type="text"
                      placeholder="Search by name or job title..."
                      value={applicantSearch}
                      onChange={e => setApplicantSearch(e.target.value)}
                      style={{ flex: 1, padding: 8, borderRadius: 6, border: '1px solid #e2e8f0' }}
                    />
                    <select
                      value={internStatusFilter}
                      onChange={e => setInternStatusFilter(e.target.value)}
                      style={{ padding: 8, borderRadius: 6, border: '1px solid #e2e8f0' }}
                    >
                      <option value="all">All Statuses</option>
                      <option value="Current Intern">Current Intern</option>
                      <option value="Internship Complete">Internship Complete</option>
                    </select>
                  </div>
                  <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap' }}>
                    {/* Application Process Box */}
                    <div style={{ flex: 1, minWidth: 340 }}>
                      <div style={{ fontWeight: 600, fontSize: 17, color: '#1e293b', marginBottom: 10, borderBottom: '2px solid #2563eb', paddingBottom: 6 }}>Application Process</div>
                      <ul className="company-card-list">
                        {filteredApplicants.length === 0 && <li className="company-card-item">No applicants found.</li>}
                        {filteredApplicants.map(a => (
                          <li key={a.id} className="company-card-item">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                              <div style={{ fontWeight: 600, fontSize: 16, color: '#1e293b' }}>{a.name}</div>
                              <div style={{ fontSize: 13, color: '#64748b' }}>{a.date}</div>
                            </div>
                            <div style={{ fontSize: 14, color: '#475569', marginBottom: 10 }}>{a.major} • {a.semester} Semester</div>
                            <div style={{ fontSize: 14, color: '#475569', marginBottom: 10 }}>Applied for: {a.internship}</div>
                            <div style={{ marginBottom: 8 }}>
                              <b>Application Status:</b>
                              <select
                                value={a.applicationStatus || 'Applied'}
                                onChange={e => {
                                  const newStatus = e.target.value;
                                  setApplicants(applicants.map(app => app.id === a.id ? { ...app, applicationStatus: newStatus } : app));
                                }}
                                style={{ marginLeft: 8, padding: 8, borderRadius: 6, border: '1px solid #e2e8f0', fontWeight: 600 }}
                              >
                                <option value="Applied">Applied</option>
                                <option value="Finalized">Finalized</option>
                                <option value="Accepted">Accepted</option>
                                <option value="Rejected">Rejected</option>
                              </select>
                            </div>
                            {(a.applicationStatus === 'Accepted' || a.applicationStatus === 'Finalized') && (
                              <div style={{ marginBottom: 8 }}>
                                <b>Internship Status:</b>
                                <select
                                  value={a.internshipStatus || 'Not Started'}
                                  onChange={e => {
                                    const newStatus = e.target.value;
                                    setApplicants(applicants.map(app => app.id === a.id ? { ...app, internshipStatus: newStatus } : app));
                                  }}
                                  style={{ marginLeft: 8, padding: 8, borderRadius: 6, border: '1px solid #e2e8f0', fontWeight: 600 }}
                                >
                                  <option value="Not Started">Not Started</option>
                                  <option value="Current Intern">Current Intern</option>
                                  <option value="Internship Complete">Internship Complete</option>
                                </select>
                              </div>
                            )}
                            <button className="company-tab-btn" onClick={() => setShowApplicantDetails(a)}>View Details</button>
                          </li>
                        ))}
                      </ul>
                    </div>
                    {/* Internship Progress Box */}
                    <div style={{ flex: 1, minWidth: 340 }}>
                      <div style={{ fontWeight: 600, fontSize: 17, color: '#1e293b', marginBottom: 10, borderBottom: '2px solid #059669', paddingBottom: 6 }}>Internship Progress</div>
                      <ul className="company-card-list">
                        {filteredApplicants.filter(a => [
                          'Current Intern', 'Internship Complete'
                        ].includes(a.internshipStatus)).length === 0 && <li className="company-card-item">No interns found.</li>}
                        {filteredApplicants.filter(a => [
                          'Current Intern', 'Internship Complete'
                        ].includes(a.internshipStatus)).map(a => (
                          <li key={a.id} className="company-card-item">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                              <div style={{ fontWeight: 600, fontSize: 16, color: '#1e293b' }}>{a.name}</div>
                              <div style={{ fontSize: 13, color: '#64748b' }}>{a.date}</div>
                            </div>
                            <div style={{ fontSize: 14, color: '#475569', marginBottom: 10 }}>{a.major} • {a.semester} Semester</div>
                            <div style={{ fontSize: 14, color: '#475569', marginBottom: 10 }}>Internship: {a.internship}</div>
                            <div style={{ marginBottom: 8 }}>
                              <b>Application Status:</b> {a.applicationStatus}
                            </div>
                            <div style={{ marginBottom: 8 }}>
                              <b>Internship Status:</b>
                              <select
                                value={a.internshipStatus || 'Not Started'}
                                onChange={e => {
                                  const newStatus = e.target.value;
                                  setApplicants(applicants.map(app => app.id === a.id ? { ...app, internshipStatus: newStatus } : app));
                                }}
                                style={{ marginLeft: 8, padding: 8, borderRadius: 6, border: '1px solid #e2e8f0', fontWeight: 600 }}
                              >
                                <option value="Not Started">Not Started</option>
                                <option value="Current Intern">Current Intern</option>
                                <option value="Internship Complete">Internship Complete</option>
                              </select>
                            </div>
                            <button className="company-tab-btn" onClick={() => setShowApplicantDetails(a)}>View Details</button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  {/* SCAD-only evaluations section */}
                  {isSCADOffice && (
                    <div style={{ marginTop: 40, padding: 24, background: '#f1f5f9', borderRadius: 16, boxShadow: '0 2px 12px #2563eb22' }}>
                      <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb', marginBottom: 18 }}>SCAD Office: Internship Completion Evaluations</div>
                      <ul className="company-card-list">
                        {applicants.filter(a => a.internshipStatus === 'Internship Complete').length === 0 && <li className="company-card-item">No completed interns found.</li>}
                        {applicants.filter(a => a.internshipStatus === 'Internship Complete').map(a => {
                          const evalObj = evaluations.find(e => e.applicantId === a.id && e.internship === a.internship);
                          return (
                            <li key={a.id} className="company-card-item">
                              <div style={{ fontWeight: 600, fontSize: 16, color: '#1e293b', marginBottom: 8 }}>{a.name} ({a.internship})</div>
                              {evalObj ? (
                                <>
                                  <div><b>Rating:</b> {evalObj.rating}</div>
                                  <div><b>Comments:</b> {evalObj.comments}</div>
                                  <div><b>Recommendation:</b> {evalObj.recommendation === 'yes' ? 'Yes' : 'No'}</div>
                                  <div style={{ marginTop: 10, display: 'flex', gap: 10 }}>
                                    <button className="company-tab-btn" style={{ background: '#6366f1', color: '#fff' }} onClick={() => handleOpenEval(a)}>Edit</button>
                                    <button className="company-tab-btn" style={{ background: '#dc2626', color: '#fff' }} onClick={() => handleDeleteEval(a.id, a.internship)}>Delete</button>
                                  </div>
                                </>
                              ) : (
                                <button className="company-tab-btn" style={{ background: '#2563eb', color: '#fff' }} onClick={() => handleOpenEval(a)}>Add Evaluation</button>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                      {/* Evaluation modal/form */}
                      {evalEdit && (
                        <div className="company-modal-bg" onClick={handleCancelEval}>
                          <div className="company-modal" onClick={e => e.stopPropagation()}>
                            <h3>{evaluations.find(e => e.applicantId === evalEdit.applicantId && e.internship === evalEdit.internship) ? 'Edit' : 'Add'} Evaluation</h3>
                            <form onSubmit={handleEvalFormSubmit}>
                              <div style={{ marginBottom: 12 }}>
                                <label><b>Rating:</b></label>
                                <input
                                  type="number"
                                  name="rating"
                                  min="1"
                                  max="5"
                                  value={evalForm.rating}
                                  onChange={handleEvalFormChange}
                                  required
                                  style={{ marginLeft: 8, width: 60, padding: 6, borderRadius: 6, border: '1px solid #e2e8f0' }}
                                />
                              </div>
                              <div style={{ marginBottom: 12 }}>
                                <label><b>Comments:</b></label>
                                <textarea
                                  name="comments"
                                  value={evalForm.comments}
                                  onChange={handleEvalFormChange}
                                  required
                                  style={{ marginLeft: 8, width: '90%', minHeight: 60, padding: 6, borderRadius: 6, border: '1px solid #e2e8f0' }}
                                />
                              </div>
                              <div style={{ marginBottom: 12 }}>
                                <label><b>Recommendation:</b></label>
                                <select
                                  name="recommendation"
                                  value={evalForm.recommendation}
                                  onChange={handleEvalFormChange}
                                  style={{ marginLeft: 8, padding: 6, borderRadius: 6, border: '1px solid #e2e8f0' }}
                                >
                                  <option value="yes">Yes</option>
                                  <option value="no">No</option>
                                </select>
                              </div>
                              <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
                                <button className="company-tab-btn" style={{ background: '#2563eb', color: '#fff' }} type="submit">Save</button>
                                <button className="company-tab-btn" style={{ background: '#64748b', color: '#fff' }} type="button" onClick={handleCancelEval}>Cancel</button>
                              </div>
                            </form>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                  {showApplicantDetails && (
                    <div className="company-modal-bg" onClick={() => setShowApplicantDetails(null)}>
                      <div className="company-modal" onClick={e => e.stopPropagation()}>
                        <h3>Applicant Profile</h3>
                        <p><strong>Name:</strong> {showApplicantDetails.name}</p>
                        <p><strong>Email:</strong> {showApplicantDetails.email}</p>
                        <p><strong>Major:</strong> {showApplicantDetails.major}</p>
                        <p><strong>Semester:</strong> {showApplicantDetails.semester}</p>
                        <p><strong>Application Status:</strong> {showApplicantDetails.applicationStatus}</p>
                        <p><strong>Internship Status:</strong> {showApplicantDetails.internshipStatus}</p>
                        <p><strong>Applied For:</strong> {showApplicantDetails.internship}</p>
                        <p><strong>Applied Date:</strong> {showApplicantDetails.appliedDate}</p>
                        <button className="company-tab-btn" style={{ marginTop: 10 }} onClick={() => setShowApplicantDetails(null)}>Close</button>
                      </div>
                    </div>
                  )}
                </>
              )}
              {/* Documents Tab */}
              {tab === 'documents' && (
                <div className="company-section">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                    <h3>Documents</h3>
                  </div>
                  <DocumentUpload
                    documents={documents}
                    onUpload={handleDocumentUpload}
                    onVerification={handleDocumentVerification}
                  />
                  <ul className="company-card-list">
                    {documents.map(doc => (
                      <li key={doc.id} className="company-card-item">
                        <div style={{ fontWeight: 600, fontSize: 16, color: '#1e293b', marginBottom: 8 }}>{doc.name}</div>
                        <div><b>Status:</b> {doc.status}</div>
                        <div><b>Notes:</b> {doc.verificationNotes || 'N/A'}</div>
                        <button className="company-tab-btn" style={{ background: '#2563eb', color: '#fff' }} onClick={() => handleDownloadDocumentPDF(doc)}>Download as PDF</button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {/* Reports Tab */}
              {tab === 'reports' && (
                <>
                  <div style={{ marginBottom: 18, display: 'flex', gap: 10 }}>
                    <input className="explore-pill" placeholder="Search reports" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                    <select className="explore-pill" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                      <option value=''>All Statuses</option>
                      <option value='Submitted'>Submitted</option>
                      <option value='Pending'>Pending</option>
                    </select>
                  </div>
                  <ul className="company-card-list">
                    {filteredReports.map(r => (
                      <li key={r.id} className="company-card-item">
                        <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb' }}>{r.title} <span className={`company-status-badge ${r.status}`}>{r.status}</span></div>
                        <div><FaUserGraduate style={{ marginRight: 6 }} /> {r.student}</div>
                        <div><FaBriefcase style={{ marginRight: 6 }} /> {r.internship}</div>
                        <div><FaCalendarAlt style={{ marginRight: 6 }} /> Submitted: {r.submissionDate}</div>
                        <div><b>Details:</b> {r.details}</div>
                        <div className="actions">
                          <button className="company-tab-btn" onClick={() => setShowReportDetails(r)}>View Details</button>
                          <button className="company-tab-btn" style={{ background: '#2563eb', color: '#fff' }} onClick={() => handleDownloadReportPDF(r)}>Download as PDF</button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  {showReportDetails && (
                    <div className="company-modal-bg" onClick={() => setShowReportDetails(null)}>
                      <div className="company-modal" onClick={e => e.stopPropagation()}>
                        <h3>Report Details</h3>
                        <p><strong>Student:</strong> {showReportDetails.student}</p>
                        <p><strong>Internship:</strong> {showReportDetails.internship}</p>
                        <p><strong>Title:</strong> {showReportDetails.title}</p>
                        <p><strong>Status:</strong> {showReportDetails.status}</p>
                        <p><strong>Submission Date:</strong> {showReportDetails.submissionDate}</p>
                        <p><strong>Details:</strong> {showReportDetails.details}</p>
                        <button className="company-tab-btn" style={{ marginTop: 10 }} onClick={() => setShowReportDetails(null)}>Close</button>
                      </div>
                    </div>
                  )}
                </>
              )}
              {/* Notifications Tab */}
              {tab === 'notifications' && (
                <div className="company-section">
                  <EmailNotifications
                    notifications={emailNotifications}
                    onSendNotification={handleSendNotification}
                    onMarkAsRead={handleMarkAsRead}
                  />
                </div>
              )}
              {/* Explorer Tab */}
              {tab === 'explorer' && (
                <>
                  <div style={{ marginBottom: 18 }}>
                    <div style={{ display: 'flex', gap: 10, marginBottom: 15 }}>
                      <input
                        className="explore-pill"
                        placeholder="Search by job title or company..."
                        value={scadSearch}
                        onChange={e => setScadSearch(e.target.value)}
                        style={{ flex: 1 }}
                      />
                      <button className="company-tab-btn" style={{ background: '#2563eb', color: '#fff' }}>
                        <FaSearch style={{ marginRight: 6 }} /> Search
                      </button>
                    </div>
                    <div style={{ display: 'flex', gap: 10, marginBottom: 15 }}>
                      <select
                        className="explore-pill"
                        value={industryFilter}
                        onChange={e => setIndustryFilter(e.target.value)}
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
                      >
                        <option value="all">All Types</option>
                        <option value="paid">Paid Only</option>
                        <option value="unpaid">Unpaid Only</option>
                      </select>
                    </div>
                  </div>
                  <ul className="company-card-list">
                    {filteredScadInternships.length === 0 && (
                      <li className="company-card-item">No internships found matching your criteria.</li>
                    )}
                    {filteredScadInternships.map(internship => (
                      <li key={internship.id} className="company-card-item">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div>
                            <div style={{ fontWeight: 700, fontSize: 18, color: '#2563eb' }}>{internship.title}</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                              <FaBuilding style={{ color: '#64748b' }} />
                              <span style={{ color: '#1e293b', fontWeight: 500 }}>{internship.companyName}</span>
                            </div>
                          </div>
                          <span className={`company-status-badge ${internship.isPaid ? 'Active' : 'Draft'}`}>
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
                        <p style={{ margin: '10px 0', color: '#475569' }}>{internship.description}</p>
                        <button className="company-tab-btn" style={{ marginTop: 10 }}>View Details</button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </section>
        </div>
      </div>
      {/* Toast for notifications */}
      {notification && (
        <div className="company-toast"><FaInfoCircle /> {notification}</div>
      )}
      {showAppStatus && (
        <div className="company-toast" style={{ background: appStatus === 'accepted' ? '#bbf7d0' : '#fee2e2', color: appStatus === 'accepted' ? '#059669' : '#dc2626' }}>
          {appStatus === 'accepted' ? '🎉 Your company application has been accepted!' : '❌ Your company application has been rejected.'}
        </div>
      )}
    </>
  );
}

export default CompanyDashboard;

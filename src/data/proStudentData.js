// Dummy data for ProStudentDashboard

export const currentInternships = [
  { id: 1, company: 'TechCorp', title: 'Frontend Developer', status: 'Current Intern', startDate: '2024-03-01', endDate: '2024-06-30', mentor: 'John Smith', progress: 75 },
  { id: 2, company: 'Orange Egypt', title: 'DevOps Intern', status: 'Current Intern', startDate: '2024-02-15', endDate: '2024-05-15', mentor: 'Sarah Johnson', progress: 60 }
];

export const pastInternships = [
  { id: 3, company: 'Vodafone', title: 'Backend Developer', status: 'Internship Complete', startDate: '2023-07-01', endDate: '2023-09-30', mentor: 'Robert Taylor', finalGrade: 'A' },
  { id: 4, company: 'Amazon', title: 'Data Science Intern', status: 'Internship Complete', startDate: '2023-06-01', endDate: '2023-08-31', mentor: 'Lisa Anderson', finalGrade: 'A+' }
];

export const applications = [
  { id: 1, company: 'TechCorp', title: 'Frontend Developer', status: 'Pending', appliedDate: '2024-03-15', lastUpdate: '2024-03-15' },
  { id: 2, company: 'Orange Egypt', title: 'DevOps Intern', status: 'Finalized', appliedDate: '2024-03-10', lastUpdate: '2024-03-20' },
  { id: 3, company: 'Siemens', title: 'Embedded Systems Intern', status: 'Accepted', appliedDate: '2024-02-01', lastUpdate: '2024-02-15' },
  { id: 4, company: 'Valeo', title: 'AI Research Intern', status: 'Rejected', appliedDate: '2024-04-01', lastUpdate: '2024-04-15' },
  { id: 5, company: 'Microsoft', title: 'Cloud Solutions Intern', status: 'Pending', appliedDate: '2024-05-01', lastUpdate: '2024-05-10' },
  { id: 6, company: 'Vodafone', title: 'Backend Developer', status: 'Finalized', appliedDate: '2023-07-01', lastUpdate: '2023-09-30' },
  { id: 7, company: 'Amazon', title: 'Data Science Intern', status: 'Accepted', appliedDate: '2023-06-01', lastUpdate: '2023-08-31' },
  { id: 8, company: 'IBM', title: 'Cloud Engineer Intern', status: 'Rejected', appliedDate: '2022-12-01', lastUpdate: '2023-02-28' }
];

export const reports = [
  { id: 1, company: 'Siemens', title: 'Embedded Systems Project', status: 'Submitted', submissionDate: '2024-02-25', details: 'Developed RTOS-based control system for industrial automation.' },
  { id: 2, company: 'TechCorp', title: 'Frontend Development Report', status: 'Draft', submissionDate: null, details: 'Building responsive UI components with React and TypeScript.' },
  { id: 3, company: 'Vodafone', title: 'Backend API Report', status: 'Rejected', submissionDate: '2024-03-10', details: 'Built RESTful APIs for backend systems.', comment: 'The report lacks sufficient technical depth and documentation.' },
  { id: 4, company: 'Valeo', title: 'Embedded Software Report', status: 'Flagged', submissionDate: '2024-03-15', details: 'Worked on embedded software for automotive systems.', comment: 'Please clarify your individual contribution to the project.' }
];

export const evaluations = [
  { id: 1, internId: 3, rating: 4, comments: 'Great learning experience.', recommend: 'yes' },
  { id: 2, internId: 4, rating: 5, comments: 'Excellent mentorship and project opportunities.', recommend: 'yes' }
];

export const companyViews = [
  { id: 1, company: 'TechCorp', date: '2024-04-01', time: '14:30', viewedSections: ['Profile', 'Internships', 'Projects'], interestedIn: 'Frontend Development' },
  { id: 2, company: 'Orange Egypt', date: '2024-03-28', time: '10:15', viewedSections: ['Profile', 'Certifications'], interestedIn: 'DevOps' }
]; 
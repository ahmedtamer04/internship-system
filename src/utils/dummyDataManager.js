import { companies } from '../data/companies';
import { internships } from '../data/internships';
import { students } from '../data/students';
import { notifications } from '../data/notifications';
import { applications } from '../data/applications';

// Company related functions
export const getCompanyById = (id) => companies.find(company => company.id === id);
export const getCompanyInternships = (companyId) => internships.filter(internship => internship.companyId === companyId);
export const getCompanyApplications = (companyId) => {
  const companyInternshipIds = internships
    .filter(internship => internship.companyId === companyId)
    .map(internship => internship.id);
  return applications.filter(application => companyInternshipIds.includes(application.internshipId));
};

// Student related functions
export const getStudentById = (id) => students.find(student => student.id === id);
export const getStudentApplications = (studentId) => applications.filter(application => application.studentId === studentId);
export const getRecommendedInternships = (studentId) => {
  const student = getStudentById(studentId);
  if (!student) return [];
  
  return internships.filter(internship => {
    // Simple recommendation based on major and skills match
    const requirements = internship.requirements.join(' ').toLowerCase();
    const studentSkills = student.skills.join(' ').toLowerCase();
    return requirements.includes(student.major.toLowerCase()) || 
           student.skills.some(skill => requirements.includes(skill.toLowerCase()));
  });
};

// Notification related functions
export const getUserNotifications = (userId, userType) => {
  return notifications.filter(notification => 
    notification.userId === userId && notification.userType === userType
  );
};

export const getUnreadNotificationsCount = (userId, userType) => {
  return notifications.filter(notification => 
    notification.userId === userId && 
    notification.userType === userType && 
    notification.status === 'unread'
  ).length;
};

// Application related functions
export const getApplicationById = (id) => applications.find(application => application.id === id);
export const getApplicationStatus = (id) => {
  const application = getApplicationById(id);
  return application ? application.status : null;
};

// Internship related functions
export const getInternshipById = (id) => internships.find(internship => internship.id === id);
export const getActiveInternships = () => internships.filter(internship => internship.status === 'Open');
export const searchInternships = (query) => {
  if (!query) return internships; // Return all internships if no query
  
  const searchTerm = query.toLowerCase();
  return internships.filter(internship => {
    if (!internship) return false;
    
    const title = internship.title?.toLowerCase() || '';
    const description = internship.description?.toLowerCase() || '';
    const requirements = internship.requirements || [];
    
    return title.includes(searchTerm) ||
           description.includes(searchTerm) ||
           requirements.some(req => req?.toLowerCase().includes(searchTerm));
  });
};

// Statistics and analytics
export const getCompanyStats = (companyId) => {
  const companyInternships = getCompanyInternships(companyId);
  const companyApplications = getCompanyApplications(companyId);
  
  return {
    totalInternships: companyInternships.length,
    activeInternships: companyInternships.filter(internship => internship.status === 'Open').length,
    totalApplications: companyApplications.length,
    acceptedApplications: companyApplications.filter(app => app.status === 'accepted').length,
    pendingApplications: companyApplications.filter(app => app.status === 'under_review').length,
    scheduledInterviews: companyApplications.filter(app => app.status === 'scheduled_interview').length
  };
};

export const getStudentStats = (studentId) => {
  const studentApplications = getStudentApplications(studentId);
  
  return {
    totalApplications: studentApplications.length,
    acceptedApplications: studentApplications.filter(app => app.status === 'accepted').length,
    rejectedApplications: studentApplications.filter(app => app.status === 'rejected').length,
    pendingApplications: studentApplications.filter(app => app.status === 'under_review').length,
    upcomingInterviews: studentApplications.filter(app => app.status === 'scheduled_interview').length
  };
};

// Export all data for direct access if needed
export const dummyData = {
  companies,
  internships,
  students,
  notifications,
  applications
}; 
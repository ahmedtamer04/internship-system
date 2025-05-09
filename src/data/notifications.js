export const notifications = [
  {
    id: 1,
    userId: 1,
    userType: "student",
    type: "application",
    title: "Application Status Update",
    message: "Your application for Software Development Intern at TechVision Solutions has been reviewed",
    status: "unread",
    timestamp: "2024-03-18T10:30:00",
    link: "/applications/1"
  },
  {
    id: 2,
    userId: 1,
    userType: "company",
    type: "application",
    message: "New application received for Software Development Intern position",
    title: "New Application",
    status: "read",
    timestamp: "2024-03-17T14:20:00",
    link: "/dashboard/applications"
  },
  {
    id: 3,
    userId: 2,
    userType: "student",
    type: "deadline",
    title: "Application Deadline Reminder",
    message: "Application deadline for Renewable Energy Research Intern is approaching",
    status: "unread",
    timestamp: "2024-03-16T09:15:00",
    link: "/internships/2"
  },
  {
    id: 4,
    userId: 3,
    userType: "company",
    type: "profile",
    title: "Profile Update Required",
    message: "Please update your company profile with latest information",
    status: "unread",
    timestamp: "2024-03-15T16:45:00",
    link: "/company/profile"
  },
  {
    id: 5,
    userId: 3,
    userType: "student",
    type: "interview",
    title: "Interview Scheduled",
    message: "Interview scheduled for Financial Analysis Intern position at FinanceHub",
    status: "unread",
    timestamp: "2024-03-14T11:00:00",
    link: "/interviews/1"
  },
  {
    id: 6,
    userId: 4,
    userType: "company",
    type: "evaluation",
    title: "Intern Evaluation Due",
    message: "Please complete the evaluation for current interns",
    status: "read",
    timestamp: "2024-03-13T13:30:00",
    link: "/evaluations"
  },
  {
    id: 7,
    userId: 4,
    userType: "student",
    type: "document",
    title: "Document Verification",
    message: "Your submitted documents have been verified",
    status: "unread",
    timestamp: "2024-03-12T15:20:00",
    link: "/documents"
  },
  {
    id: 8,
    userId: 5,
    userType: "company",
    type: "application",
    title: "Applications Update",
    message: "5 new applications received for your internship positions",
    status: "unread",
    timestamp: "2024-03-11T10:00:00",
    link: "/applications"
  }
]; 
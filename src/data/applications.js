export const applications = [
  {
    id: 1,
    internshipId: 1,
    studentId: 1,
    status: "under_review",
    appliedDate: "2024-03-15",
    coverLetter: "I am excited to apply for the Software Development Intern position...",
    resumeUrl: "path/to/resume1.pdf",
    interviewDate: null,
    feedback: null,
    documents: [
      {
        name: "Transcript",
        url: "path/to/transcript1.pdf",
        status: "verified"
      },
      {
        name: "ID",
        url: "path/to/id1.pdf",
        status: "verified"
      }
    ]
  },
  {
    id: 2,
    internshipId: 2,
    studentId: 2,
    status: "accepted",
    appliedDate: "2024-03-10",
    coverLetter: "With my background in Mechanical Engineering...",
    resumeUrl: "path/to/resume2.pdf",
    interviewDate: "2024-03-20T14:00:00",
    feedback: "Strong technical skills and great communication",
    documents: [
      {
        name: "Transcript",
        url: "path/to/transcript2.pdf",
        status: "verified"
      },
      {
        name: "ID",
        url: "path/to/id2.pdf",
        status: "verified"
      }
    ]
  },
  {
    id: 3,
    internshipId: 3,
    studentId: 3,
    status: "scheduled_interview",
    appliedDate: "2024-03-12",
    coverLetter: "My passion for financial analysis...",
    resumeUrl: "path/to/resume3.pdf",
    interviewDate: "2024-03-22T11:00:00",
    feedback: null,
    documents: [
      {
        name: "Transcript",
        url: "path/to/transcript3.pdf",
        status: "pending"
      },
      {
        name: "ID",
        url: "path/to/id3.pdf",
        status: "verified"
      }
    ]
  },
  {
    id: 4,
    internshipId: 4,
    studentId: 4,
    status: "rejected",
    appliedDate: "2024-03-08",
    coverLetter: "As a marketing student with experience...",
    resumeUrl: "path/to/resume4.pdf",
    interviewDate: null,
    feedback: "Position requires more experience in digital marketing",
    documents: [
      {
        name: "Transcript",
        url: "path/to/transcript4.pdf",
        status: "verified"
      },
      {
        name: "ID",
        url: "path/to/id4.pdf",
        status: "verified"
      }
    ]
  },
  {
    id: 5,
    internshipId: 5,
    studentId: 5,
    status: "under_review",
    appliedDate: "2024-03-14",
    coverLetter: "With my background in healthcare software...",
    resumeUrl: "path/to/resume5.pdf",
    interviewDate: null,
    feedback: null,
    documents: [
      {
        name: "Transcript",
        url: "path/to/transcript5.pdf",
        status: "verified"
      },
      {
        name: "ID",
        url: "path/to/id5.pdf",
        status: "pending"
      }
    ]
  }
]; 
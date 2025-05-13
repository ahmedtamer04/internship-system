import { jsPDF } from 'jspdf';
import 'jspdf-autotable';

export const generateInternshipReport = (internship, applications) => {
  const doc = new jsPDF();

  // Add title
  doc.setFontSize(20);
  doc.text('Internship Report', 20, 20);

  // Add internship details
  doc.setFontSize(14);
  doc.text('Internship Details', 20, 40);
  doc.setFontSize(12);
  doc.text(`Title: ${internship.title}`, 20, 50);
  doc.text(`Duration: ${internship.duration}`, 20, 60);
  doc.text(`Status: ${internship.status}`, 20, 70);
  doc.text(`Total Applications: ${applications.length}`, 20, 80);

  // Add applications table
  doc.autoTable({
    startY: 100,
    head: [['Name', 'Major', 'Status', 'Applied Date']],
    body: applications.map(app => [
      app.name,
      app.major,
      app.status,
      app.appliedDate
    ]),
  });

  return doc;
};

export const generateEvaluationReport = (intern, evaluation) => {
  const doc = new jsPDF();

  // Add title
  doc.setFontSize(20);
  doc.text('Intern Evaluation Report', 20, 20);

  // Add intern details
  doc.setFontSize(14);
  doc.text('Intern Details', 20, 40);
  doc.setFontSize(12);
  doc.text(`Name: ${intern.name}`, 20, 50);
  doc.text(`Major: ${intern.major}`, 20, 60);
  doc.text(`Internship: ${intern.internship}`, 20, 70);
  doc.text(`Period: ${intern.startDate} to ${intern.endDate}`, 20, 80);

  // Add evaluation
  doc.setFontSize(14);
  doc.text('Evaluation', 20, 100);
  doc.setFontSize(12);
  doc.text(`Rating: ${evaluation.rating} / 5`, 20, 110);
  
  // Add comments with word wrap
  const splitComments = doc.splitTextToSize(evaluation.comments, 170);
  doc.text('Comments:', 20, 120);
  doc.text(splitComments, 20, 130);

  return doc;
};

export const generateDocumentReport = (documents) => {
  const doc = new jsPDF();

  // Add title
  doc.setFontSize(20);
  doc.text('Documents Report', 20, 20);

  // Add documents table
  doc.autoTable({
    startY: 40,
    head: [['Document Name', 'Type', 'Status', 'Upload Date']],
    body: documents.map(doc => [
      doc.name,
      doc.type,
      doc.status,
      new Date(doc.uploadDate).toLocaleDateString()
    ]),
  });

  return doc;
};

export const downloadPDF = (doc, filename) => {
  doc.save(filename);
}; 
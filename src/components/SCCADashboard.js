import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { useState } from 'react';

const SCCADashboard = () => {
  // Dummy data for companies
  const [companies] = useState([
    {
      id: 1,
      name: 'Tech Solutions Inc.',
      status: 'Active',
      interns: 5,
      documents: 'Complete',
      lastUpdated: '2024-03-15'
    },
    {
      id: 2,
      name: 'Digital Innovations',
      status: 'Pending',
      interns: 3,
      documents: 'Incomplete',
      lastUpdated: '2024-03-14'
    },
    {
      id: 3,
      name: 'Future Systems',
      status: 'Active',
      interns: 4,
      documents: 'Complete',
      lastUpdated: '2024-03-13'
    }
  ]);

  // Dummy data for statistics
  const [stats] = useState({
    totalCompanies: 15,
    activeCompanies: 10,
    pendingCompanies: 5,
    totalInterns: 45,
    documentsPending: 8
  });

  const handleGenerateReport = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('SCCA Dashboard Report', 14, 15);
    doc.setFontSize(12);
    doc.text('Statistics:', 14, 30);

    // Statistics
    const statsRows = [
      ['Total Companies', stats.totalCompanies],
      ['Active Companies', stats.activeCompanies],
      ['Pending Companies', stats.pendingCompanies],
      ['Total Interns', stats.totalInterns],
      ['Documents Pending', stats.documentsPending],
    ];
    doc.autoTable({
      startY: 35,
      head: [['Statistic', 'Value']],
      body: statsRows,
      theme: 'grid',
      styles: { fontSize: 11 },
    });

    // Companies Table
    doc.text('Company Overview:', 14, doc.lastAutoTable.finalY + 10);
    const companyRows = companies.map(c => [
      c.name,
      c.status,
      c.interns,
      c.documents,
      c.lastUpdated
    ]);
    doc.autoTable({
      startY: doc.lastAutoTable.finalY + 15,
      head: [['Company Name', 'Status', 'Interns', 'Documents', 'Last Updated']],
      body: companyRows,
      theme: 'grid',
      styles: { fontSize: 10 },
    });

    doc.save('SCCA_Dashboard_Report.pdf');
  };

  return (
    <div className="scca-dashboard">
      <h1>SCCA Dashboard</h1>
      <button className="generate-report-btn" onClick={handleGenerateReport}>
        Generate Report
      </button>
    </div>
  );
};

export default SCCADashboard; 
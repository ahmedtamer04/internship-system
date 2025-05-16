import React, { useState } from 'react';
import { FaSearch, FaBuilding, FaClock, FaCalendarAlt, FaMapMarkerAlt, FaInfoCircle, FaCheckCircle } from 'react-icons/fa';

function FindInternships() {
  // State for internships data
  const [availableInternships] = useState([
    { 
      id: 1, 
      company: 'TechCorp', 
      title: 'Frontend Developer', 
      duration: '3 months', 
      status: 'Open', 
      startDate: '2024-06-01', 
      endDate: '2024-08-31', 
      requirements: 'React, TypeScript, CSS, HTML, Git', 
      location: 'Cairo', 
      type: 'On-site', 
      industry: 'Software', 
      paid: true, 
      salary: '3000 EGP/month', 
      description: 'Work with our frontend team to build modern, responsive web applications using React and TypeScript.' 
    },
    { 
      id: 2, 
      company: 'Orange Egypt', 
      title: 'DevOps Intern', 
      duration: '2 months', 
      status: 'Open', 
      startDate: '2024-06-01', 
      endDate: '2024-07-31', 
      requirements: 'Docker, Kubernetes, AWS, Linux, Bash', 
      location: 'Remote', 
      type: 'Remote', 
      industry: 'Telecommunications', 
      paid: false, 
      salary: '', 
      description: 'Assist the DevOps team in automating deployment pipelines and managing cloud infrastructure.' 
    },
    { 
      id: 3, 
      company: 'Siemens', 
      title: 'Embedded Systems Intern', 
      duration: '4 months', 
      status: 'Open', 
      startDate: '2024-06-01', 
      endDate: '2024-09-30', 
      requirements: 'C++, Embedded Systems, RTOS, Microcontrollers, Debugging', 
      location: 'Cairo', 
      type: 'Hybrid', 
      industry: 'Engineering', 
      paid: true, 
      salary: '4000 EGP/month', 
      description: 'Join the embedded systems group to develop and test firmware for industrial automation devices.' 
    }
  ]);

  // State for filters
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [industryFilter, setIndustryFilter] = useState('');
  const [durationFilter, setDurationFilter] = useState('');
  const [paidFilter, setPaidFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');

  // State for internship details modal
  const [showInternshipDetails, setShowInternshipDetails] = useState(null);

  // Filter internships based on search and filters
  const filteredInternships = availableInternships.filter(i =>
    (i.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
     i.company.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (statusFilter === '' || i.status === statusFilter) &&
    (industryFilter === '' || i.industry === industryFilter) &&
    (durationFilter === '' || i.duration === durationFilter) &&
    (paidFilter === '' || (paidFilter === 'paid' ? i.paid : !i.paid)) &&
    (locationFilter === '' || i.location === locationFilter)
  );

  // Get unique values for filter options
  const industries = [...new Set(availableInternships.map(i => i.industry))];
  const durations = [...new Set(availableInternships.map(i => i.duration))];
  const locations = [...new Set(availableInternships.map(i => i.location))];

  // Handle apply button click
  const handleApply = (internship) => {
    // Add your application logic here
    console.log('Applying for internship:', internship);
  };

  return (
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
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="Open">Open</option>
          <option value="Closed">Closed</option>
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
          value={locationFilter}
          onChange={e => setLocationFilter(e.target.value)}
        >
          <option value="">All Locations</option>
          {locations.map(location => (
            <option key={location} value={location}>{location}</option>
          ))}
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
          value={industryFilter}
          onChange={e => setIndustryFilter(e.target.value)}
        >
          <option value="">All Industries</option>
          {industries.map(industry => (
            <option key={industry} value={industry}>{industry}</option>
          ))}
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
          <option value="">All Durations</option>
          {durations.map(duration => (
            <option key={duration} value={duration}>{duration}</option>
          ))}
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
          <option value="">All Types</option>
          <option value="paid">Paid</option>
          <option value="unpaid">Unpaid</option>
        </select>
      </div>

      {/* Internships List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {filteredInternships.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '48px 24px',
            background: '#f8fafc',
            borderRadius: '12px',
            border: '1px dashed #cbd5e1'
          }}>
            <FaSearch style={{ fontSize: '48px', color: '#94a3b8', marginBottom: '16px' }} />
            <h3 style={{ color: '#1e293b', marginBottom: '8px' }}>No Internships Found</h3>
            <p style={{ color: '#64748b', marginBottom: '24px' }}>
              {searchTerm || statusFilter || industryFilter || durationFilter || paidFilter || locationFilter ?
                'Try adjusting your search or filters' :
                'No internship opportunities are currently available'}
            </p>
          </div>
        ) : (
          filteredInternships.map(i => (
            <div key={i.id} style={{
              background: '#f8fafc',
              padding: '20px',
              borderRadius: 12,
              border: '1px solid #e2e8f0'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div>
                  <h3 style={{ color: '#1e293b', fontSize: 18, fontWeight: 600, marginBottom: 4 }}>{i.title}</h3>
                  <p style={{ color: '#475569', fontSize: 14, marginBottom: 8 }}>
                    <FaBuilding style={{ marginRight: 6 }} /> {i.company}
                  </p>
                </div>
                <span style={{
                  background: i.paid ? '#dcfce7' : '#fee2e2',
                  color: i.paid ? '#16a34a' : '#dc2626',
                  padding: '4px 12px',
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 500
                }}>
                  {i.paid ? 'Paid' : 'Unpaid'}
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
                  <FaMapMarkerAlt style={{ color: '#64748b' }} />
                  <span style={{ color: '#64748b', fontSize: 14 }}>{i.location}</span>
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
              <div style={{ display: 'flex', gap: '8px', marginTop: '16px', borderTop: '1px solid #e2e8f0', paddingTop: '16px' }}>
                <button 
                  className="company-tab-btn" 
                  style={{ 
                    flex: 1, 
                    background: '#2563eb', 
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                  onClick={() => setShowInternshipDetails(i)}
                >
                  <FaInfoCircle /> View Details
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Internship Details Modal */}
      {showInternshipDetails && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0,0,0,0.18)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }} 
          onClick={() => setShowInternshipDetails(null)}
        >
          <div 
            style={{
              background: '#fff',
              borderRadius: 16,
              padding: '2rem 2.5rem',
              minWidth: 320,
              boxShadow: '0 8px 32px #0005',
              fontSize: 17,
              fontWeight: 500,
              outline: '3px solid #2563eb',
              color: '#1e293b'
            }} 
            onClick={e => e.stopPropagation()}
          >
            <h3 style={{ marginBottom: 16 }}>Internship Details</h3>
            <p><strong>Title:</strong> {showInternshipDetails.title}</p>
            <p><strong>Company:</strong> {showInternshipDetails.company}</p>
            <p><strong>Duration:</strong> {showInternshipDetails.duration}</p>
            <p><strong>Type:</strong> {showInternshipDetails.type}</p>
            <p><strong>Location:</strong> {showInternshipDetails.location}</p>
            <p><strong>Start Date:</strong> {showInternshipDetails.startDate}</p>
            <p><strong>End Date:</strong> {showInternshipDetails.endDate}</p>
            <p><strong>Requirements:</strong> {showInternshipDetails.requirements}</p>
            <p><strong>Description:</strong> {showInternshipDetails.description}</p>
            {showInternshipDetails.paid && (
              <p><strong>Salary:</strong> {showInternshipDetails.salary}</p>
            )}
            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              <button 
                style={{ 
                  background: '#f1f5f9', 
                  color: '#64748b',
                  padding: '10px 20px',
                  borderRadius: 8,
                  border: 'none',
                  cursor: 'pointer'
                }} 
                onClick={() => setShowInternshipDetails(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FindInternships; 
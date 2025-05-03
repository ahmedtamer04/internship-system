import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function InternshipExplorerDashboard() {
  const navigate = useNavigate();

  const internships = [
    {
      title: 'Frontend Developer Internship',
      company: 'TechCorp Ltd.',
      industry: 'Software Development',
      type: 'Remote',
      deadline: '2025-05-15',
      duration: '3 months',
      paid: 'Paid',
      salary: '3000 EGP',
      skills: 'React, JavaScript, HTML, CSS',
      description: 'Work with React to build scalable UI components.',
    },
    {
      title: 'AI Research Intern',
      company: 'AI Lab Cairo',
      industry: 'Artificial Intelligence',
      type: 'On-Site',
      deadline: '2025-06-01',
      duration: '2 months',
      paid: 'Unpaid',
      salary: '',
      skills: 'Python, TensorFlow, Data Science',
      description: 'Assist in developing models using Python & TensorFlow.',
    },
    {
      title: 'Marketing & Content Intern',
      company: 'SmartReach Agency',
      industry: 'Marketing',
      type: 'Hybrid',
      deadline: '2025-05-25',
      duration: '1 month',
      paid: 'Paid',
      salary: '1500 EGP',
      skills: 'Copywriting, SEO, Canva',
      description: 'Support the content team with copywriting and visual work.',
    }
  ];

  const [search, setSearch] = useState('');
  const [industry, setIndustry] = useState('');
  const [duration, setDuration] = useState('');
  const [paid, setPaid] = useState('');

  const filtered = internships.filter((i) => {
    const matchesSearch = i.title.toLowerCase().includes(search.toLowerCase()) || i.company.toLowerCase().includes(search.toLowerCase());
    const matchesIndustry = industry === '' || i.industry === industry;
    const matchesPaid = paid === '' || i.paid === paid;
    const matchesDuration = duration === '' || i.duration === duration;
    return matchesSearch && matchesIndustry && matchesPaid && matchesDuration;
  });

  return (
    <div style={{ padding: '20px' }}>
      <h2>🌍 Explore Available Internships</h2>

      <div style={{ marginBottom: '15px' }}>
        <input
          placeholder="Search by job title or company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ marginRight: '10px' }}
        />
        <select value={industry} onChange={(e) => setIndustry(e.target.value)} style={{ marginRight: '10px' }}>
          <option value="">All Industries</option>
          <option value="Software Development">Software Development</option>
          <option value="Artificial Intelligence">Artificial Intelligence</option>
          <option value="Marketing">Marketing</option>
        </select>
        <select value={duration} onChange={(e) => setDuration(e.target.value)} style={{ marginRight: '10px' }}>
          <option value="">Any Duration</option>
          <option value="1 month">1 month</option>
          <option value="2 months">2 months</option>
          <option value="3 months">3 months</option>
        </select>
        <select value={paid} onChange={(e) => setPaid(e.target.value)}>
          <option value="">All</option>
          <option value="Paid">Paid</option>
          <option value="Unpaid">Unpaid</option>
        </select>
      </div>

      <hr />

      {filtered.length === 0 ? (
        <p>No internships match your filters.</p>
      ) : (
        filtered.map((item, idx) => (
          <div key={idx} style={{ borderBottom: '1px solid #ccc', marginBottom: '20px', paddingBottom: '10px' }}>
            <h3>{item.title}</h3>
            <p><strong>Company:</strong> {item.company}</p>
            <p><strong>Industry:</strong> {item.industry}</p>
            <p><strong>Type:</strong> {item.type}</p>
            <p><strong>Duration:</strong> {item.duration}</p>
            <p><strong>Paid:</strong> {item.paid}</p>
            {item.paid === 'Paid' && <p><strong>Salary:</strong> {item.salary}</p>}
            <p><strong>Skills Required:</strong> {item.skills}</p>
            <p><strong>Description:</strong> {item.description}</p>
            <p><strong>Deadline:</strong> {item.deadline}</p>
            <button onClick={() => alert(`✅ You have selected: ${item.title}`)}>Select Internship</button>
          </div>
        ))
      )}

      <button style={{ marginTop: '20px' }} onClick={() => navigate(-1)}>⬅️ Back to Dashboard</button>
    </div>
  );
}

export default InternshipExplorerDashboard;

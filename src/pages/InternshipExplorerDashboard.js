import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaBuilding, FaIndustry, FaClock, FaMoneyBill, FaCheckCircle, FaChevronLeft } from 'react-icons/fa';
import scadLogo from '../assets/scad logo.png';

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
  const [selected, setSelected] = useState(null);

  const filtered = internships.filter((i) => {
    const matchesSearch = i.title.toLowerCase().includes(search.toLowerCase()) || i.company.toLowerCase().includes(search.toLowerCase());
    const matchesIndustry = industry === '' || i.industry === industry;
    const matchesPaid = paid === '' || i.paid === paid;
    const matchesDuration = duration === '' || i.duration === duration;
    return matchesSearch && matchesIndustry && matchesPaid && matchesDuration;
  });

  return (
    <>
      <style>{`
        @media (max-width: 900px) {
          .explore-split-root { flex-direction: column !important; }
          .explore-split-left, .explore-split-right { min-width: 0 !important; width: 100% !important; max-width: 100vw !important; min-height: unset !important; height: auto !important; justify-content: flex-start !important; padding: 32px 0 !important; }
          .explore-split-left { align-items: center !important; padding-bottom: 0 !important; }
          .explore-card { margin-top: 0 !important; }
        }
        .explore-split-left, .explore-split-right { animation: fadeInSplit 1.2s cubic-bezier(.39,.575,.56,1.000) 1; }
        @keyframes fadeInSplit { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: none; } }
        .explore-card input:focus, .explore-card select:focus { outline: 2px solid #2563eb; box-shadow: 0 0 0 2px #c7d2fe; }
        .explore-about-box { box-shadow: 0 4px 32px #1e3a8a33; transition: box-shadow 0.3s; }
        .explore-search-bar { display: flex; align-items: center; background: #f1f5f9; border-radius: 8px; padding: 8px 14px; margin-bottom: 18px; border: 1.5px solid #c7d2fe; }
        .explore-search-bar input { border: none; background: transparent; outline: none; font-size: 16px; color: #1e293b; flex: 1; margin-left: 8px; }
        .explore-pill { border-radius: 999px; background: #f1f5f9; border: 1.5px solid #c7d2fe; padding: 7px 18px; font-size: 15px; color: #1e293b; margin-right: 10px; outline: none; transition: border 0.2s; }
        .explore-pill:focus { border: 1.5px solid #2563eb; }
        .explore-internship-card { background: #f9fafb; border-radius: 16px; box-shadow: 0 2px 16px #c7d2fe22; padding: 22px 28px; margin-bottom: 24px; transition: box-shadow 0.2s; border: 1.5px solid #e0e7ff; }
        .explore-internship-card:hover { box-shadow: 0 6px 32px #2563eb22; border: 1.5px solid #2563eb; }
        .explore-select-btn { background: #2563eb; color: #fff; border: none; border-radius: 8px; padding: 10px 22px; font-weight: 700; font-size: 15px; cursor: pointer; box-shadow: 0 2px 8px #c7d2fecc; margin-top: 10px; transition: background 0.2s; }
        .explore-select-btn:hover { background: #1e40af; }
        .explore-no-results { text-align: center; color: #64748b; font-size: 18px; margin: 40px 0; }
      `}</style>
      <div className="explore-split-root" style={{ minHeight: '100vh', width: '100vw', display: 'flex', flexDirection: 'row', background: 'linear-gradient(120deg, #1e3a8a 0%, #2563eb 50%, #7c3aed 100%)', fontFamily: 'Segoe UI, Arial, sans-serif' }}>
        {/* Left Side: Branding & Info */}
        <div className="explore-split-left" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', background: 'none', minWidth: 0, position: 'relative', overflow: 'hidden', padding: '0 0 0 0' }}>
          <img src={scadLogo} alt="SCAD GUC Logo" style={{ width: 220, marginBottom: 32, borderRadius: 14, boxShadow: '0 4px 24px #0002' }} />
          <span style={{ fontWeight: 800, fontSize: 38, letterSpacing: 1.2, textShadow: '0 2px 8px #7c3aed55', marginBottom: 14 }}>Explore Internships</span>
          <span style={{ fontSize: 19, fontWeight: 600, color: '#e0e7ff', textShadow: '0 2px 8px #1e3a8a55', marginBottom: 22 }}>
            Discover opportunities to grow your skills and launch your career.
          </span>
          <div className="explore-about-box" style={{ maxWidth: 370, color: '#e0e7ff', fontSize: 16, textAlign: 'center', lineHeight: 1.7, background: 'rgba(30,58,138,0.18)', borderRadius: 12, padding: '20px 22px', marginBottom: 0 }}>
            Browse internships from top companies, filter by your interests, and take the next step toward your professional future!
          </div>
          <div style={{ marginTop: 32, color: '#e0e7ff', fontSize: 15, fontStyle: 'italic', textAlign: 'center', maxWidth: 340 }}>
            "Opportunities don't happen, you create them."
          </div>
        </div>
        {/* Right Side: Explorer Card */}
        <div className="explore-split-right" style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.04)', padding: '0 0 0 0' }}>
          <section className="explore-card" aria-label="Internship Explorer Card" style={{ background: '#fff', borderRadius: 20, boxShadow: '0 8px 32px 0 rgba(30,58,138,0.13)', padding: '3.2rem 2.5rem', minWidth: 340, maxWidth: 510, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#1e293b', position: 'relative', zIndex: 2, marginTop: 0 }}>
            <div className="explore-search-bar" style={{ width: '100%' }}>
              <FaSearch style={{ color: '#2563eb', fontSize: 18 }} />
              <input placeholder="Search by job title or company..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <div style={{ width: '100%', marginBottom: 18, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <select className="explore-pill" value={industry} onChange={e => setIndustry(e.target.value)}>
                <option value="">All Industries</option>
                <option value="Software Development">Software Development</option>
                <option value="Artificial Intelligence">Artificial Intelligence</option>
                <option value="Marketing">Marketing</option>
              </select>
              <select className="explore-pill" value={duration} onChange={e => setDuration(e.target.value)}>
                <option value="">Any Duration</option>
                <option value="1 month">1 month</option>
                <option value="2 months">2 months</option>
                <option value="3 months">3 months</option>
              </select>
              <select className="explore-pill" value={paid} onChange={e => setPaid(e.target.value)}>
                <option value="">All</option>
                <option value="Paid">Paid</option>
                <option value="Unpaid">Unpaid</option>
              </select>
            </div>
            <hr style={{ width: '100%', margin: '0 0 24px 0', border: 0, borderTop: '1.5px solid #c7d2fe' }} />
            {filtered.length === 0 ? (
              <div className="explore-no-results">
                <div style={{ fontSize: 48, marginBottom: 10 }}>🔍</div>
                No internships match your filters.<br />Try adjusting your search or filters.
              </div>
            ) : (
              filtered.map((item, idx) => (
                <div key={idx} className="explore-internship-card">
                  <h3 style={{ color: '#2563eb', fontWeight: 800, fontSize: 22, margin: 0, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}><FaBuilding /> {item.title}</h3>
                  <div style={{ marginBottom: 6, color: '#64748b', fontWeight: 600 }}><FaIndustry style={{ marginRight: 6 }} /> {item.company} &mdash; {item.industry}</div>
                  <div style={{ marginBottom: 6 }}><FaClock style={{ marginRight: 6, color: '#2563eb' }} /> <b>Type:</b> {item.type} &nbsp; | &nbsp; <b>Duration:</b> {item.duration}</div>
                  <div style={{ marginBottom: 6 }}><FaMoneyBill style={{ marginRight: 6, color: '#059669' }} /> <b>Paid:</b> {item.paid} {item.paid === 'Paid' && <span>({item.salary})</span>}</div>
                  <div style={{ marginBottom: 6 }}><b>Skills Required:</b> {item.skills}</div>
                  <div style={{ marginBottom: 6 }}><b>Description:</b> {item.description}</div>
                  <div style={{ marginBottom: 6 }}><b>Deadline:</b> {item.deadline}</div>
                  <button className="explore-select-btn" onClick={() => setSelected(item)}>Select Internship</button>
                </div>
              ))
            )}
            <button style={{ marginTop: '20px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 28px', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px #c7d2fecc', display: 'flex', alignItems: 'center', gap: 8 }} onClick={() => navigate(-1)}><FaChevronLeft /> Back to Dashboard</button>
          </section>
        </div>
      </div>
      {selected && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.18)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setSelected(null)}>
          <div style={{ background: '#fff', borderRadius: 16, padding: '2rem 2.5rem', minWidth: 320, boxShadow: '0 8px 32px #0005', fontSize: 17, fontWeight: 500, outline: '3px solid #2563eb', color: '#1e293b' }} onClick={e => e.stopPropagation()}>
            <FaCheckCircle size={48} color="#059669" style={{ marginBottom: 18 }} />
            <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>Internship Selected!</div>
            <div style={{ marginBottom: 18 }}>You have selected: <b>{selected.title}</b> at <b>{selected.company}</b>.</div>
            <button onClick={() => setSelected(null)} style={{ background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 22px', fontWeight: 600, fontSize: 16, cursor: 'pointer' }}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}

export default InternshipExplorerDashboard;

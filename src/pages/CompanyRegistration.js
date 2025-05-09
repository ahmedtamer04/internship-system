import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBuilding, FaIndustry, FaUsers, FaEnvelope, FaUpload, FaCheckCircle, FaArrowLeft } from 'react-icons/fa';
import scadLogo from '../assets/scad logo.png';

const industryOptions = [
  'Software',
  'Telecommunications',
  'Engineering',
  'Finance',
  'Healthcare',
  'Education',
  'Other',
];
const sizeOptions = [
  { label: 'Small (≤50)', value: 'small' },
  { label: 'Medium (51-100)', value: 'medium' },
  { label: 'Large (101-500)', value: 'large' },
  { label: 'Corporate (>500)', value: 'corporate' },
];

function CompanyRegistration() {
  const [form, setForm] = useState({
    name: '',
    industry: '',
    size: '',
    logo: '',
    email: '',
    document: null,
    documentName: '',
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'document') {
      setForm(f => ({ ...f, document: files[0], documentName: files[0]?.name || '' }));
    } else if (name === 'logo') {
      setForm(f => ({ ...f, logo: value }));
    } else {
      setForm(f => ({ ...f, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!form.name || !form.industry || !form.size || !form.logo || !form.email || !form.document) {
      setError('Please fill in all fields and upload a document.');
      return;
    }
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      setSuccess(true);
    }, 1200);
  };

  return (
    <>
      <style>{`
        @media (max-width: 900px) {
          .reg-split-root { flex-direction: column !important; }
          .reg-split-left, .reg-split-right { min-width: 0 !important; width: 100% !important; max-width: 100vw !important; min-height: unset !important; height: auto !important; justify-content: flex-start !important; padding: 32px 0 !important; }
          .reg-split-left { align-items: center !important; padding-bottom: 0 !important; }
          .reg-card { margin-top: 0 !important; }
        }
        .reg-split-left, .reg-split-right { animation: fadeInSplit 1.2s cubic-bezier(.39,.575,.56,1.000) 1; }
        @keyframes fadeInSplit { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: none; } }
        .reg-card input:focus, .reg-card select:focus { outline: 2px solid #2563eb; box-shadow: 0 0 0 2px #c7d2fe; }
        .reg-about-box { box-shadow: 0 4px 32px #1e3a8a33; transition: box-shadow 0.3s; }
        .reg-progress-bar { height: 6px; border-radius: 4px; background: #c7d2fe; margin: 0 0 24px 0; overflow: hidden; }
        .reg-progress-bar-inner { height: 100%; background: linear-gradient(90deg, #60A5FA 0%, #3B82F6 100%); transition: width 0.3s; }
      `}</style>
      <div className="reg-split-root" style={{ minHeight: '100vh', width: '100vw', display: 'flex', flexDirection: 'row', background: 'linear-gradient(120deg, #1e3a8a 0%, #2563eb 50%, #7c3aed 100%)', fontFamily: 'Segoe UI, Arial, sans-serif' }}>
        {/* Left Side: Branding & Info */}
        <div className="reg-split-left" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', background: 'none', minWidth: 0, position: 'relative', overflow: 'hidden', padding: '0 0 0 0' }}>
          <img src={scadLogo} alt="SCAD GUC Logo" style={{ width: 220, marginBottom: 32, borderRadius: 14, boxShadow: '0 4px 24px #0002' }} />
          <span style={{ fontWeight: 800, fontSize: 38, letterSpacing: 1.2, textShadow: '0 2px 8px #7c3aed55', marginBottom: 14 }}>SCAD Company Registration</span>
          <span style={{ fontSize: 19, fontWeight: 600, color: '#e0e7ff', textShadow: '0 2px 8px #1e3a8a55', marginBottom: 22 }}>
            Join our network of top employers and connect with talented GUC students and alumni.
          </span>
          <div className="reg-about-box" style={{ maxWidth: 370, color: '#e0e7ff', fontSize: 16, textAlign: 'center', lineHeight: 1.7, background: 'rgba(30,58,138,0.18)', borderRadius: 12, padding: '20px 22px', marginBottom: 0 }}>
            Register your company to post internships, jobs, and participate in our annual career fairs. Showcase your brand and discover future leaders!
          </div>
          <div style={{ marginTop: 32, color: '#e0e7ff', fontSize: 15, fontStyle: 'italic', textAlign: 'center', maxWidth: 340 }}>
            "Great companies are built on great people."
          </div>
        </div>
        {/* Right Side: Registration Card */}
        <div className="reg-split-right" style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.04)', padding: '0 0 0 0' }}>
          <section className="reg-card" aria-label="Company Registration Card" style={{ background: '#fff', borderRadius: 20, boxShadow: '0 8px 32px 0 rgba(30,58,138,0.13)', padding: '3.2rem 2.5rem', minWidth: 340, maxWidth: 410, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#1e293b', position: 'relative', zIndex: 2, marginTop: 0 }}>
            <div style={{ width: '100%', marginBottom: 24 }}>
              <div className="reg-progress-bar"><div className="reg-progress-bar-inner" style={{ width: `${success ? 100 : uploading ? 60 : 0}%` }} /></div>
            </div>
            {!success ? <>
              <h2 style={{ color: '#1e293b', fontWeight: 800, fontSize: 26, margin: 0, letterSpacing: 1.2, marginBottom: 18 }}>Register Your Company</h2>
              <form onSubmit={handleSubmit} style={{ width: '100%' }}>
                <button type="button" onClick={() => navigate('/login')} style={{ alignSelf: 'flex-start', background: 'none', border: 'none', color: '#2563eb', fontWeight: 700, fontSize: 16, marginBottom: 10, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}><FaArrowLeft /> Back to Login</button>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, fontSize: 15, marginBottom: 6 }}><FaBuilding /> Company Name</label>
                <input type="text" name="name" placeholder="Company Name" value={form.name} onChange={handleChange} required style={{ width: '100%', boxSizing: 'border-box', padding: '13px', margin: '0 0 16px 0', border: '1.5px solid #c7d2fe', borderRadius: 8, fontSize: 16, outline: 'none', background: '#f1f5f9', color: '#1e293b', transition: 'box-shadow 0.2s' }} />
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, fontSize: 15, marginBottom: 6 }}><FaIndustry /> Industry</label>
                <select name="industry" value={form.industry} onChange={handleChange} required style={{ width: '100%', boxSizing: 'border-box', padding: '13px', margin: '0 0 16px 0', border: '1.5px solid #c7d2fe', borderRadius: 8, fontSize: 16, background: '#f1f5f9', color: '#1e293b' }}>
                  <option value="">Select Industry</option>
                  {industryOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, fontSize: 15, marginBottom: 6 }}><FaUsers /> Company Size</label>
                <select name="size" value={form.size} onChange={handleChange} required style={{ width: '100%', boxSizing: 'border-box', padding: '13px', margin: '0 0 16px 0', border: '1.5px solid #c7d2fe', borderRadius: 8, fontSize: 16, background: '#f1f5f9', color: '#1e293b' }}>
                  <option value="">Select Company Size</option>
                  {sizeOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, fontSize: 15, marginBottom: 6 }}><FaEnvelope /> Official Company Email</label>
                <input type="email" name="email" placeholder="Official Company Email" value={form.email} onChange={handleChange} required style={{ width: '100%', boxSizing: 'border-box', padding: '13px', margin: '0 0 16px 0', border: '1.5px solid #c7d2fe', borderRadius: 8, fontSize: 16, outline: 'none', background: '#f1f5f9', color: '#1e293b', transition: 'box-shadow 0.2s' }} />
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, fontSize: 15, marginBottom: 6 }}><FaUpload /> Company Logo</label>
                <input type="text" name="logo" placeholder="Logo (emoji or URL)" value={form.logo} onChange={handleChange} required style={{ width: '100%', boxSizing: 'border-box', padding: '13px', margin: '0 0 16px 0', border: '1.5px solid #c7d2fe', borderRadius: 8, fontSize: 16, outline: 'none', background: '#f1f5f9', color: '#1e293b' }} />
                <label style={{ width: '100%', marginBottom: 8, color: '#1e293b', fontWeight: 600, fontSize: 15 }}>Upload Document (tax, etc.)</label>
                <input type="file" name="document" accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" onChange={handleChange} style={{ width: '100%', margin: '0 0 10px 0', fontSize: 15, background: '#f1f5f9', color: '#1e293b' }} />
                {form.documentName && <div style={{ margin: '0 0 16px 0', textAlign: 'center', color: '#059669', fontWeight: 600 }}><FaUpload style={{ marginRight: 6 }} />{form.documentName}</div>}
                {error && <div style={{ color: '#dc2626', marginBottom: 10 }}>{error}</div>}
                <button type="submit" disabled={uploading || success} style={{ background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8, padding: '13px 26px', fontWeight: 700, fontSize: 16, cursor: uploading || success ? 'not-allowed' : 'pointer', boxShadow: '0 2px 8px #c7d2fecc', width: '100%', marginTop: 8 }}>
                  {uploading ? 'Registering...' : success ? 'Registered!' : 'Register'}
                </button>
              </form>
            </> : <>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 320 }}>
                <FaCheckCircle size={64} color="#059669" style={{ marginBottom: 18 }} />
                <div style={{ fontSize: 24, fontWeight: 700, color: '#059669', marginBottom: 10 }}>Company Registered!</div>
                <div style={{ fontSize: 17, color: '#1e293b', marginBottom: 24 }}>Thank you for registering <b>{form.name}</b>.<br />We look forward to your collaboration.</div>
                <button onClick={() => window.location.href = '/'} style={{ background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 28px', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px #c7d2fecc' }}><FaArrowLeft style={{ marginRight: 8 }} />Back to Login</button>
              </div>
            </>}
          </section>
        </div>
      </div>
    </>
  );
}

export default CompanyRegistration;

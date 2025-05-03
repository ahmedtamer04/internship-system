import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CompanyDashboard() {
  const navigate = useNavigate();

  const [internships, setInternships] = useState([
    {
      title: 'Frontend Developer Internship',
      description: 'Build UI with React and collaborate with designers.',
      type: 'Remote',
      deadline: '2025-06-01',
      duration: '3 months',
      paid: 'Paid',
      salary: '3000',
      skills: 'React, HTML, CSS, Git',
      status: 'Approved',
      feedback: 'SCAD approved ✅',
      applicants: [
        {
          name: 'Ziad Khaled',
          email: 'ziad@guc.com',
          status: 'Pending',
          current: true,
          finalized: false,
          evaluation: 'Excellent communication'
        },
        {
          name: 'Lina Farouk',
          email: 'lina@guc.com',
          status: 'Accepted',
          current: false,
          finalized: true,
          evaluation: 'Strong technical delivery'
        }
      ]
    },
    {
      title: 'AI Research Intern',
      description: 'Support model training and data prep in Python.',
      type: 'On-Site',
      deadline: '2025-07-10',
      duration: '2 months',
      paid: 'Unpaid',
      salary: '',
      skills: 'Python, ML, TensorFlow',
      status: 'Pending',
      feedback: 'Awaiting SCAD review',
      applicants: [
        {
          name: 'Mariam Samir',
          email: 'mariam@guc.com',
          status: 'Pending',
          current: false,
          finalized: false,
          evaluation: ''
        },
        {
          name: 'Ahmed Tamer',
          email: 'ahmed@guc.com',
          status: 'Pending',
          current: false,
          finalized: false,
          evaluation: ''
        }
      ]
    }
  ]);

  const [form, setForm] = useState({
    title: '',
    description: '',
    type: '',
    deadline: '',
    duration: '',
    paid: 'Unpaid',
    salary: '',
    skills: ''
  });
  const [editingIndex, setEditingIndex] = useState(null);
  const [docFile, setDocFile] = useState('');
  const [docUploaded, setDocUploaded] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [internSearch, setInternSearch] = useState('');
  const [internFilter, setInternFilter] = useState('All');
  const [selectedIntern, setSelectedIntern] = useState(null);
  const [selectedInternshipTitle, setSelectedInternshipTitle] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updated = [...internships];

    if (editingIndex !== null) {
      updated[editingIndex] = {
        ...form,
        applicants: internships[editingIndex].applicants || [],
        status: internships[editingIndex].status || 'Pending',
        feedback: internships[editingIndex].feedback || 'Awaiting SCAD review'
      };
      setInternships(updated);
      setEditingIndex(null);
    } else {
      const newInternship = {
        ...form,
        status: 'Pending',
        feedback: 'Awaiting SCAD review',
        applicants: []
      };
      setInternships([...internships, newInternship]);
    }

    setForm({
      title: '',
      description: '',
      type: '',
      deadline: '',
      duration: '',
      paid: 'Unpaid',
      salary: '',
      skills: ''
    });
  };

  const handleApplicantAction = (iIdx, aIdx, action, value = '') => {
    const updated = [...internships];
    const applicant = updated[iIdx].applicants[aIdx];

    if (action === 'setCurrent') applicant.current = true;
    if (action === 'finalize') applicant.finalized = true;
    if (action === 'evaluate') applicant.evaluation = value;
    if (action === 'deleteEvaluation') applicant.evaluation = '';

    setInternships(updated);
  };

  const handleDocUpload = () => {
    if (docFile !== '') {
      setDocUploaded(true);
      alert(`✅ Document "${docFile}" uploaded successfully. SCAD will verify it.`);
    }
  };
  const filteredInternships = internships.filter((i) =>
    i.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (statusFilter === '' || i.status === statusFilter)
  );

  return (
    <div style={{ padding: '20px' }}>
      <h2>Company Dashboard</h2>
      <button onClick={() => navigate('/explore')} style={{ marginBottom: '15px' }}>
        🌍 Explore All Internships
      </button>

      <h3>Your Company Info</h3>
      <p><strong>Name:</strong> TechCorp Ltd.</p>
      <p><strong>Industry:</strong> Software Development</p>
      <p><strong>Size:</strong> 60 employees</p>

      <h4>Upload Legitimacy Document</h4>
      <input
        placeholder="e.g. tax_certificate.pdf"
        value={docFile}
        onChange={(e) => setDocFile(e.target.value)}
        style={{ marginRight: '10px' }}
      />
      <button onClick={handleDocUpload}>Upload Document</button>
      {docUploaded && <p style={{ color: 'green' }}>✅ Document submitted: {docFile}</p>}

      <hr />
      <h3>Post New Internship</h3>
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Internship Title" value={form.title} onChange={handleChange} required /><br />
        <textarea name="description" placeholder="Job Description" value={form.description} onChange={handleChange} required /><br />
        <input name="skills" placeholder="Skills (e.g. React, Python)" value={form.skills} onChange={handleChange} required /><br />
        <input name="duration" placeholder="Duration (e.g. 3 months)" value={form.duration} onChange={handleChange} required /><br />
        <select name="paid" value={form.paid} onChange={handleChange}>
          <option value="Paid">Paid</option>
          <option value="Unpaid">Unpaid</option>
        </select><br />
        {form.paid === 'Paid' && (
          <input name="salary" placeholder="Expected Salary (EGP)" value={form.salary} onChange={handleChange} />
        )}<br />
        <input name="type" placeholder="Type (e.g. Remote / On-Site)" value={form.type} onChange={handleChange} required /><br />
        <input name="deadline" type="date" value={form.deadline} onChange={handleChange} required /><br />
        <button type="submit">Upload</button>
      </form>

      <hr />
      <h3>Search & Filter My Posts</h3>
      <input
        placeholder="Search by internship title"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ marginRight: '10px' }}
      />
      <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
        <option value="">All Statuses</option>
        <option value="Pending">Pending</option>
        <option value="Approved">Approved</option>
        <option value="Rejected">Rejected</option>
      </select>

      <hr />
      <h3>Submitted Internships</h3>
      {filteredInternships.length === 0 ? (
        <p>No internships match your filter.</p>
      ) : (
        <ul>
          {filteredInternships.map((item, index) => (
            <li key={index} style={{ marginBottom: '20px' }}>
              <strong>{item.title}</strong><br />
              <p><strong>Duration:</strong> {item.duration}</p>
              <p><strong>Paid:</strong> {item.paid}</p>
              {item.paid === 'Paid' && <p><strong>Expected Salary:</strong> {item.salary} EGP</p>}
              <p><strong>Skills Required:</strong> {item.skills}</p>
              <p><strong>Description:</strong> {item.description}</p>
              Type: {item.type}<br />
              Deadline: {item.deadline}<br />
              Status: <b>{item.status}</b><br />
              Feedback: <i>{item.feedback}</i><br />
              Applicants: <b>{item.applicants.length}</b><br />

              <button onClick={() => {
                setForm({
                  title: item.title,
                  description: item.description,
                  type: item.type,
                  deadline: item.deadline,
                  duration: item.duration,
                  paid: item.paid,
                  salary: item.salary,
                  skills: item.skills
                });
                setEditingIndex(index);
              }}>
                ✏️ Edit
              </button>

              <button onClick={() => {
                const copy = [...internships];
                copy.splice(index, 1);
                setInternships(copy);
              }} style={{ marginLeft: '10px' }}>
                🗑️ Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      <hr />
      <h3>📬 SCAD Decision Inbox</h3>
      <ul>
        {internships.flatMap((item, idx) => {
          const msgs = [];

          if (item.status === 'Approved') msgs.push(<li key={`a${idx}`}>✅ SCAD accepted <strong>{item.title}</strong></li>);
          if (item.status === 'Rejected') msgs.push(<li key={`r${idx}`}>❌ SCAD rejected <strong>{item.title}</strong></li>);

          item.applicants.forEach((a, i) => {
            msgs.push(<li key={`app-${idx}-${i}`}>📥 {a.name} applied to <strong>{item.title}</strong></li>);
          });

          return msgs;
        })}
      </ul>
      <hr />
      <h3>📋 Applicants List</h3>
{internships.map((internship, iIdx) =>
  internship.applicants
    .filter((a) => !a.current) // Only show applicants not accepted yet
    .map((a, aIdx) => (
      <div key={`${iIdx}-${aIdx}`} style={{ borderBottom: '1px solid #ccc', paddingBottom: '10px', marginBottom: '10px' }}>
        <strong>{a.name}</strong> — <em>{internship.title}</em><br />
        <strong>Email:</strong> {a.email}<br />
        <strong>Status:</strong> {a.status}<br />
        <strong>Current Intern:</strong> {a.current ? 'Yes' : 'No'}<br />
        <strong>Completed:</strong> {a.finalized ? 'Yes' : 'No'}<br />
        <strong>Evaluation:</strong> {a.evaluation || 'None'}
        <br />
        <button onClick={() => handleApplicantAction(iIdx, aIdx, 'setCurrent')}>
          🟢 Set as Current Intern
        </button>
      </div>
    ))
)}


      <hr />
      <h3>🧑‍💼 Current Interns</h3>
      <input
        placeholder="Search by name or internship title"
        value={internSearch}
        onChange={(e) => setInternSearch(e.target.value)}
        style={{ marginRight: '10px' }}
      />
      <select value={internFilter} onChange={(e) => setInternFilter(e.target.value)}>
        <option value="All">All</option>
        <option value="Current">Current Intern</option>
        <option value="Completed">Internship Complete</option>
      </select>

      <ul>
  {internships.flatMap((internship, iIdx) =>
    internship.applicants
      .filter((a) => a.current)
      .filter((a) => {
        const matchSearch =
          a.name.toLowerCase().includes(internSearch.toLowerCase()) ||
          internship.title.toLowerCase().includes(internSearch.toLowerCase());
        const matchFilter =
          internFilter === 'All' ||
          (internFilter === 'Current' && !a.finalized) ||
          (internFilter === 'Completed' && a.finalized);
        return matchSearch && matchFilter;
      })
      .map((a, aIdx) => (
        <li key={`${iIdx}-${aIdx}`}>
          <span
            style={{ color: 'blue', cursor: 'pointer', textDecoration: a.finalized ? 'underline' : 'none' }}
            onClick={() => {
              if (a.finalized) {
                setSelectedIntern({ ...a, internshipIndex: iIdx, applicantIndex: aIdx });
                setSelectedInternshipTitle(internship.title);
              }
            }}
          >
            {a.name}
          </span>{' '}
          — {internship.title}
          <br />
          Status: Current: {a.current ? 'Yes' : 'No'} | Completed: {a.finalized ? 'Yes' : 'No'}<br />
          Evaluation: {a.evaluation || 'Not given'}
          {!a.finalized && (
            <div style={{ marginTop: '6px' }}>
              <button onClick={() => handleApplicantAction(iIdx, aIdx, 'finalize')}>
                ✅ Mark as Internship Complete
              </button>
            </div>
          )}
        </li>
      ))
  )}
</ul>

{selectedIntern && (
  <div style={{ marginTop: '30px', padding: '20px', border: '1px solid #aaa', borderRadius: '8px' }}>
    <h3>📝 Evaluation Panel for {selectedIntern.name}</h3>
    <p><strong>Internship:</strong> {selectedInternshipTitle}</p>

    <textarea
      placeholder="Write or update evaluation here..."
      value={selectedIntern.evaluation}
      onChange={(e) => {
        const updated = [...internships];
        updated[selectedIntern.internshipIndex].applicants[selectedIntern.applicantIndex].evaluation = e.target.value;
        setInternships(updated);
        setSelectedIntern({
          ...selectedIntern,
          evaluation: e.target.value
        });
      }}
      rows={4}
      style={{ width: '100%', marginBottom: '10px' }}
    />

    <button
      onClick={() => {
        const updated = [...internships];
        updated[selectedIntern.internshipIndex].applicants[selectedIntern.applicantIndex].evaluation = '';
        setInternships(updated);
        setSelectedIntern(null);
        alert('Evaluation deleted');
      }}
      style={{ marginRight: '10px', backgroundColor: '#ff4d4d', color: 'white' }}
    >
      ❌ Delete Evaluation
    </button>

    <button
      onClick={() => alert('📥 Company Evaluation downloaded (simulated)')}
      style={{ marginRight: '10px' }}
    >
      📩 Download Company Evaluation
    </button>

    <button
      onClick={() => alert('📥 Student Evaluation downloaded (simulated)')}
    >
      📩 Download Student Evaluation
    </button>

    <br /><br />
    <button onClick={() => setSelectedIntern(null)} style={{ marginTop: '10px' }}>Close Panel</button>
  </div>
)}

    </div>
  );
}

export default CompanyDashboard;

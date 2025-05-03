import React, { useState } from 'react'; 
import { useNavigate } from 'react-router-dom';

function StudentDashboard() {
  const [selectedInternship, setSelectedInternship] = useState('');
  const [appliedInternships, setAppliedInternships] = useState([
    { title: 'TechCorp Software Internship', status: 'Pending', completed: false },
    { title: 'GUC Labs Summer Program', status: 'Completed', completed: true }
  ]);
  const [major, setMajor] = useState('Media Engineering');
const [semester, setSemester] = useState(6);
const [jobInterests, setJobInterests] = useState(['Frontend Development', 'Data Analysis']);
const [pastJobs, setPastJobs] = useState([
  { company: 'Vodafone Egypt', duration: '2 months', role: 'Backend Intern' },
  { company: 'Upwork', duration: '6 months', role: 'Freelancer - Websites' }
]);
const [collegeActivities, setCollegeActivities] = useState(['IEEE Member', 'Hackathon Winner']);

  const [reportFile, setReportFile] = useState('internship_report.pdf');
  const [extraDocs, setExtraDocs] = useState('CV.pdf, certificate.png');
  const [reportSubmitted, setReportSubmitted] = useState(true);
  const [docsUploaded, setDocsUploaded] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('');
  const [interests] = useState(['Software', 'On-Site']);
  const [review, setReview] = useState('TechCorp provided a fantastic environment and mentorship.');
  const [blog, setBlog] = useState('During my internship at GUC Labs, I learned how to collaborate on research projects effectively...');
  const [selectedCourses, setSelectedCourses] = useState(['Database Systems', 'Web Technologies']);
  const navigate = useNavigate();
  const internships = [
    { title: 'TechCorp Software Internship', company: 'TechCorp', type: 'Paid', tags: ['Software', 'Remote'] },
    { title: 'GUC Labs Summer Program', company: 'GUC', type: 'Unpaid', tags: ['Research', 'On-Site'] },
    { title: 'Orange Egypt On-Site Training', company: 'Orange Egypt', type: 'Paid', tags: ['Telecom', 'On-Site'] }
  ];

  const availableCourses = [
    'Computer Networks',
    'Database Systems',
    'Web Technologies',
    'AI & Machine Learning',
    'Cybersecurity'
  ];

  const handleCourseSelect = (e) => {
    const options = Array.from(e.target.options);
    const selected = options.filter(o => o.selected).map(o => o.value);
    setSelectedCourses(selected);
  };

  const filteredInternships = internships.filter(i =>
    (i.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
     i.company.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (filterType === '' || i.type === filterType)
  );

  const suggestedInternships = internships.filter(i =>
    i.tags.some(tag => interests.includes(tag))
  );

  const handleApply = () => {
    if (selectedInternship !== '') {
      setAppliedInternships([
        ...appliedInternships,
        {
          title: selectedInternship,
          status: 'Pending',
          completed: false
        }
      ]);
      alert(`✅ Application sent to ${selectedInternship} (Company notified!)`);
      setSelectedInternship('');
    }
  };

  const handleReportUpload = () => {
    if (reportFile !== '') {
      setReportSubmitted(true);
    }
  };

  const handleExtraDocsUpload = () => {
    if (extraDocs !== '') {
      setDocsUploaded(true);
    }
  };

  const handleMarkComplete = (index) => {
    const updated = [...appliedInternships];
    updated[index].completed = true;
    updated[index].status = 'Completed';
    setAppliedInternships(updated);
  };

  // --- NOTIFICATIONS ---
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'New internship cycle begins next week!', type: 'cycle' },
    { id: 2, message: 'Your internship report status: Rejected', type: 'report' },
    { id: 3, message: 'A company commented on your report.', type: 'comment' },
    { id: 4, message: 'A new internship was posted in your field!', type: 'new-internship' }
  ]);
  const [showNotifications, setShowNotifications] = useState(true);

  // --- INTERNSHIP FILTERS ---
  const [durationFilter, setDurationFilter] = useState('');
  const [companyFilter, setCompanyFilter] = useState('');

  // --- INTERNSHIP STATUSES ---
  const statusOptions = ['Pending', 'Finalized', 'Accepted', 'Rejected', 'Completed'];
  const [statusFilter, setStatusFilter] = useState('');

  // --- REVIEWS CRUD ---
  const [reviews, setReviews] = useState([
    { internship: 'TechCorp Software Internship', text: 'TechCorp provided a fantastic environment and mentorship.' }
  ]);
  const [editingReview, setEditingReview] = useState(null);
  const [reviewDraft, setReviewDraft] = useState('');

  // --- REPORTS CRUD ---
  const [reports, setReports] = useState([
    { internship: 'GUC Labs Summer Program', title: 'My GUC Labs Experience', introduction: 'Intro...', body: 'During my internship at GUC Labs, I learned...', status: 'Flagged', comments: 'Please clarify your project details.' }
  ]);
  const [editingReport, setEditingReport] = useState(null);
  const [reportDraft, setReportDraft] = useState({ title: '', introduction: '', body: '' });
  const [appealMessage, setAppealMessage] = useState('');
  const [appealSent, setAppealSent] = useState(false);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Student Dashboard</h2>
      <button onClick={() => navigate('/explore')} style={{ marginBottom: '15px' }}>
        🌍 Explore All Internships
      </button>
      <h3>Your Info</h3>
<p><strong>Name:</strong> Ziad Khaled</p>
<p><strong>Major:</strong> {major}</p>
<p><strong>Semester:</strong> {semester}</p>
<p><strong>Job Interests:</strong> {jobInterests.join(', ')}</p>
<p><strong>Activities:</strong> {collegeActivities.join(', ')}</p>

      <hr />
<h3>📝 Edit My Profile</h3>

<label>Major:</label><br />
<select value={major} onChange={(e) => setMajor(e.target.value)}>
  <option value="Media Engineering">Media Engineering</option>
  <option value="Computer Science">Computer Science</option>
  <option value="AI Engineering">AI Engineering</option>
</select><br /><br />

<label>Semester:</label><br />
<select value={semester} onChange={(e) => setSemester(Number(e.target.value))}>
  {[...Array(10).keys()].map(i => (
    <option key={i+1} value={i+1}>{i+1}</option>
  ))}
</select><br /><br />

<label>Job Interests (comma separated):</label><br />
<input
  value={jobInterests.join(', ')}
  onChange={(e) => setJobInterests(e.target.value.split(',').map(s => s.trim()))}
/><br /><br />

<label>College Activities (comma separated):</label><br />
<input
  value={collegeActivities.join(', ')}
  onChange={(e) => setCollegeActivities(e.target.value.split(',').map(s => s.trim()))}
/><br /><br />

<h4>Previous Internships / Part-Time Jobs:</h4>
<ul>
  {pastJobs.map((job, idx) => (
    <li key={idx}>
      {job.company} – {job.role} ({job.duration})
    </li>
  ))}
</ul>

<label>Add New Internship/Part-Time Job:</label><br />
<input
  placeholder="Company – Role – Duration (e.g. ABC Inc – Marketing Intern – 2 months)"
  onKeyDown={(e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const [company, role, duration] = e.target.value.split('–').map(s => s.trim());
      if (company && role && duration) {
        setPastJobs([...pastJobs, { company, role, duration }]);
        e.target.value = '';
      }
    }
  }}
/>
<p style={{ fontSize: '0.8em' }}>Press Enter to add</p>

      <p><strong>Name:</strong> Ziad Khaled</p>
      <p><strong>Major:</strong> Media Engineering</p>
      <p><strong>Semester:</strong> 6</p>

      <hr />

      <h3>My Previous Work Experience</h3>
      <ul>
        <li><strong>Intern - Vodafone Egypt</strong> (Summer 2023) – Worked on backend microservices</li>
        <li><strong>Freelancer - Upwork</strong> – Built portfolio websites for 3 clients</li>
      </ul>

      <hr />

      <h3>Suggested Internships for You</h3>
      <ul>
        {suggestedInternships.map((i, idx) => (
          <li key={idx}>
            {i.title} – {i.company} ({i.type}, {i.tags.join(', ')})
          </li>
        ))}
      </ul>

      <hr />

      <h3>Apply to Internship</h3>
      <input
        type="text"
        placeholder="Search by title or company"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ marginBottom: '10px' }}
      />
      <br />
      <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
        <option value="">All Types</option>
        <option value="Paid">Paid</option>
        <option value="Unpaid">Unpaid</option>
      </select>
      <select value={durationFilter} onChange={e => setDurationFilter(e.target.value)} style={{ marginLeft: '10px' }}>
        <option value="">All Durations</option>
        <option value="1 month">1 month</option>
        <option value="2 months">2 months</option>
        <option value="3 months">3 months</option>
      </select>
      <select value={companyFilter} onChange={e => setCompanyFilter(e.target.value)} style={{ marginLeft: '10px' }}>
        <option value="">All Companies</option>
        {internships.map((i, idx) => <option key={idx} value={i.company}>{i.company}</option>)}
      </select>
      <br /><br />

      <select onChange={(e) => setSelectedInternship(e.target.value)} value={selectedInternship}>
        <option value="">-- Select an internship --</option>
        {filteredInternships
          .filter(i => (durationFilter === '' || i.duration === durationFilter) && (companyFilter === '' || i.company === companyFilter))
          .map((i, idx) => (
            <option key={idx} value={i.title}>{i.title} – {i.company} ({i.type}, {i.duration})</option>
          ))}
      </select>
      <button onClick={handleApply}>Apply</button>

      <hr />

      <h3>My Current Internships</h3>
      <label>Filter by Status: </label>
      <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
        <option value=''>All</option>
        {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
      </select>
      <ul>
        {appliedInternships.filter(a => !a.completed && (statusFilter === '' || a.status === statusFilter)).map((app, index) => (
          <li key={index}>
            <strong>{app.title}</strong> – Status: {app.status} <br />
            <button onClick={() => handleMarkComplete(index)}>Mark as Completed</button>
            <select value={app.status} onChange={e => {
              const updated = [...appliedInternships];
              updated[index].status = e.target.value;
              setAppliedInternships(updated);
            }}>
              {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </li>
        ))}
      </ul>

      <h3>My Completed Internships</h3>
      <ul>
        {appliedInternships.filter(a => a.completed && (statusFilter === '' || a.status === statusFilter)).map((app, index) => (
          <li key={index}>
            <strong>{app.title}</strong> – Status: {app.status}
          </li>
        ))}
      </ul>

      <hr />

      <h3>Write a Review About the Company</h3>
      {reviews.map((r, idx) => (
        <div key={idx} style={{ marginBottom: 10 }}>
          <strong>{r.internship}</strong>
          {editingReview === idx ? (
            <>
              <textarea value={reviewDraft} onChange={e => setReviewDraft(e.target.value)} />
              <button onClick={() => { const updated = [...reviews]; updated[idx].text = reviewDraft; setReviews(updated); setEditingReview(null); }}>Save</button>
              <button onClick={() => setEditingReview(null)}>Cancel</button>
            </>
          ) : (
            <>
              <p>{r.text}</p>
              <button onClick={() => { setEditingReview(idx); setReviewDraft(r.text); }}>Edit</button>
              <button onClick={() => setReviews(reviews.filter((_, i) => i !== idx))}>Delete</button>
            </>
          )}
        </div>
      ))}
      <button onClick={() => { setReviews([...reviews, { internship: '', text: '' }]); setEditingReview(reviews.length); setReviewDraft(''); }}>Add Review</button>

      <hr />

      <h3>Write a Blog Report About Your Internship</h3>
      {reports.map((r, idx) => (
        <div key={idx} style={{ border: '1px solid #eee', padding: 10, marginBottom: 10 }}>
          <strong>{r.internship}</strong>
          {editingReport === idx ? (
            <>
              <input placeholder="Title" value={reportDraft.title} onChange={e => setReportDraft({ ...reportDraft, title: e.target.value })} />
              <input placeholder="Introduction" value={reportDraft.introduction} onChange={e => setReportDraft({ ...reportDraft, introduction: e.target.value })} />
              <textarea placeholder="Body" value={reportDraft.body} onChange={e => setReportDraft({ ...reportDraft, body: e.target.value })} />
              <button onClick={() => { const updated = [...reports]; updated[idx] = { ...updated[idx], ...reportDraft }; setReports(updated); setEditingReport(null); }}>Save</button>
              <button onClick={() => setEditingReport(null)}>Cancel</button>
            </>
          ) : (
            <>
              <p><strong>Title:</strong> {r.title}</p>
              <p><strong>Introduction:</strong> {r.introduction}</p>
              <p><strong>Body:</strong> {r.body}</p>
              <button onClick={() => { setEditingReport(idx); setReportDraft({ title: r.title, introduction: r.introduction, body: r.body }); }}>Edit</button>
              <button onClick={() => setReports(reports.filter((_, i) => i !== idx))}>Delete</button>
            </>
          )}
          {r.status === 'Flagged' || r.status === 'Rejected' ? (
            <div style={{ color: 'red' }}>
              <p><strong>Status:</strong> {r.status}</p>
              <p><strong>Comments:</strong> {r.comments}</p>
              {!appealSent ? (
                <>
                  <textarea placeholder="Appeal message..." value={appealMessage} onChange={e => setAppealMessage(e.target.value)} />
                  <button onClick={() => setAppealSent(true)}>Send Appeal</button>
                </>
              ) : <p style={{ color: 'green' }}>Appeal sent: {appealMessage}</p>}
            </div>
          ) : null}
        </div>
      ))}
      <button onClick={() => { setReports([...reports, { internship: '', title: '', introduction: '', body: '', status: 'Pending', comments: '' }]); setEditingReport(reports.length); setReportDraft({ title: '', introduction: '', body: '' }); }}>Add Report</button>

      <hr />

      <h3>Available Courses in Your Major</h3>
      <ul>
        {availableCourses.map((course, i) => (
          <li key={i}>{course}</li>
        ))}
      </ul>

      <h4>Select Courses Taken During Internship</h4>
      <select multiple value={selectedCourses} onChange={handleCourseSelect}>
        {availableCourses.map((course, i) => (
          <option key={i} value={course}>{course}</option>
        ))}
      </select>
      {selectedCourses.length > 0 && (
        <p style={{ color: 'green' }}>✅ Courses Selected: {selectedCourses.join(', ')}</p>
      )}

      <hr />

      <h3>Upload Internship Report</h3>
      <input
        placeholder="e.g. report.pdf"
        value={reportFile}
        onChange={(e) => setReportFile(e.target.value)}
      />
      <button onClick={handleReportUpload}>Upload</button>
      {reportSubmitted && <p style={{ color: 'green' }}>✅ Report submitted: {reportFile}</p>}

      <hr />

      <h3>Upload Extra Documents</h3>
      <input
        placeholder="e.g. CV.pdf, certificate.png"
        value={extraDocs}
        onChange={(e) => setExtraDocs(e.target.value)}
      />
      <button onClick={handleExtraDocsUpload}>Upload</button>
      {docsUploaded && (
        <p style={{ color: 'green' }}>✅ Extra documents uploaded: {extraDocs}</p>
      )}

      <hr />

      <h3>Download Final Report (PDF)</h3>
      <button onClick={() => alert('📄 Simulated PDF Download Started!')}>Download PDF</button>
      <h4>Download Uploaded Documents</h4>
      <ul>
        {extraDocs.split(',').map((doc, idx) => (
          <li key={idx}><button onClick={() => alert(`📄 Downloading ${doc.trim()}`)}>Download {doc.trim()}</button></li>
        ))}
      </ul>

      <hr />

      <h3>Feedback</h3>
      {reportSubmitted ? (
        <>
          <p><strong>Company Feedback:</strong> Great effort, good technical communication.</p>
          <p><strong>SCAD Evaluation:</strong> Pass with distinction ✅</p>
        </>
      ) : (
        <p>No feedback yet.</p>
      )}

      {showNotifications && notifications.length > 0 && (
        <div style={{ background: '#f8f9fa', border: '1px solid #ccc', padding: 10, marginBottom: 20 }}>
          <strong>Notifications:</strong>
          <ul>
            {notifications.map(n => (
              <li key={n.id}>{n.message}</li>
            ))}
          </ul>
          <button onClick={() => setShowNotifications(false)}>Dismiss</button>
        </div>
      )}
    </div>
  );
}

export default StudentDashboard;

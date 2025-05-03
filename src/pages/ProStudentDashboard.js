import React, { useState } from 'react';
import StudentDashboard from './StudentDashboard';
import ProStudentWorkshopSection from './ProStudentWorkshopSection';

function ProStudentDashboard() {
  // PRO badge logic
  const [internshipMonths, setInternshipMonths] = useState(3); // Simulate 3 months completed
  const [showBadge, setShowBadge] = useState(true);

  // Video call appointment simulation
  const [appointmentRequested, setAppointmentRequested] = useState(false);
  const [appointmentAccepted, setAppointmentAccepted] = useState(false);
  const [inCall, setInCall] = useState(false);
  const [muted, setMuted] = useState(false);
  const [videoOn, setVideoOn] = useState(true);

  // Online assessment simulation
  const [assessmentScore, setAssessmentScore] = useState(null);
  const [assessmentTaken, setAssessmentTaken] = useState(false);

  // Companies that reviewed me
  const [reviewCompanies] = useState([
    { name: 'TechCorp', review: 'Excellent performance!' },
    { name: 'Orange Egypt', review: 'Great teamwork and communication.' }
  ]);

  // PRO notifications
  const [proNotifications, setProNotifications] = useState([
    { id: 1, message: 'You have a new workshop invitation!' },
    { id: 2, message: 'Your PRO badge has been issued.' },
    { id: 3, message: 'SCAD Officer accepted your video call appointment.' }
  ]);
  const [showProNotifications, setShowProNotifications] = useState(true);

  // --- ASSESSMENTS ---
  const [assessments] = useState([
    { id: 1, name: 'Frontend Skills Assessment', score: null },
    { id: 2, name: 'AI & Data Science Quiz', score: null },
    { id: 3, name: 'Career Readiness Test', score: null }
  ]);
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [assessmentScores, setAssessmentScores] = useState({});
  const [postScore, setPostScore] = useState(false);

  // --- ONLINE STATUS ---
  const [otherUserOnline, setOtherUserOnline] = useState(true);
  const [callNotification, setCallNotification] = useState('');
  const [sharedDocs, setSharedDocs] = useState([]);
  const [docToShare, setDocToShare] = useState('');

  return (
    <div style={{ padding: '20px' }}>
      <h2>PRO Student Dashboard 🏆</h2>
      <p style={{ color: 'green' }}>✔️ You are a PRO Student with access to exclusive features!</p>

      {/* PRO Badge */}
      {showBadge && internshipMonths >= 3 && (
        <div style={{ background: '#e0ffe0', padding: '10px', borderRadius: '8px', marginBottom: '10px' }}>
          <h3>🏅 PRO Badge</h3>
          <p>Congratulations! You have completed 3 months of internship and earned your PRO badge.</p>
        </div>
      )}

      {/* PRO Notifications */}
      {showProNotifications && proNotifications.length > 0 && (
        <div style={{ background: '#f8f9fa', border: '1px solid #ccc', padding: 10, marginBottom: 20 }}>
          <strong>PRO Notifications:</strong>
          <ul>
            {proNotifications.map(n => (
              <li key={n.id}>{n.message}</li>
            ))}
          </ul>
          <button onClick={() => setShowProNotifications(false)}>Dismiss</button>
        </div>
      )}

      {/* Video Call Appointment */}
      <div style={{ border: '1px solid #ccc', padding: 10, borderRadius: 8, marginBottom: 20 }}>
        <h3>🎥 Video Call Appointment</h3>
        <p>Other user is <span style={{ color: otherUserOnline ? 'green' : 'red' }}>{otherUserOnline ? 'Online' : 'Offline'}</span></p>
        {!appointmentRequested && (
          <button onClick={() => setAppointmentRequested(true)}>Request Appointment</button>
        )}
        {appointmentRequested && !appointmentAccepted && (
          <>
            <p>Appointment requested. Waiting for SCAD Officer to accept...</p>
            <button onClick={() => setAppointmentAccepted(true)}>Simulate Acceptance</button>
          </>
        )}
        {appointmentAccepted && !inCall && (
          <>
            <p>Appointment accepted! Ready to join.</p>
            <button onClick={() => setInCall(true)}>Join Call</button>
          </>
        )}
        {inCall && (
          <div style={{ marginTop: 10 }}>
            <p>🔴 In Call</p>
            <button onClick={() => setMuted(m => !m)}>{muted ? 'Unmute' : 'Mute'} Microphone</button>
            <button onClick={() => setVideoOn(v => !v)}>{videoOn ? 'Turn Off Video' : 'Turn On Video'}</button>
            <button onClick={() => {
              setInCall(false);
              setOtherUserOnline(false);
              setCallNotification('The other user has left the call.');
            }}>Leave Call</button>
            <div style={{ marginTop: 10 }}>
              <input value={docToShare} onChange={e => setDocToShare(e.target.value)} placeholder="Document name to share..." />
              <button onClick={() => { setSharedDocs([...sharedDocs, docToShare]); setDocToShare(''); }}>Share Document</button>
              <ul>
                {sharedDocs.map((doc, i) => <li key={i}>📄 {doc}</li>)}
              </ul>
            </div>
            {callNotification && <div style={{ color: 'red', marginTop: 10 }}>{callNotification}</div>}
          </div>
        )}
      </div>

      {/* Online Assessment */}
      <div style={{ border: '1px solid #ccc', padding: 10, borderRadius: 8, marginBottom: 20 }}>
        <h3>📝 Online Assessments</h3>
        <ul>
          {assessments.map(a => (
            <li key={a.id}>
              <strong>{a.name}</strong>
              {assessmentScores[a.id] !== undefined ? (
                <>
                  <span> — Score: <b>{assessmentScores[a.id]}</b></span>
                  <label style={{ marginLeft: 10 }}>
                    <input type="checkbox" checked={postScore} onChange={() => setPostScore(!postScore)} /> Post score on profile
                  </label>
                </>
              ) : (
                <button style={{ marginLeft: 10 }} onClick={() => {
                  setSelectedAssessment(a.id);
                  setAssessmentScores({ ...assessmentScores, [a.id]: Math.floor(Math.random() * 40) + 60 });
                }}>Take Assessment</button>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Companies That Reviewed Me */}
      <div style={{ border: '1px solid #ccc', padding: 10, borderRadius: 8, marginBottom: 20 }}>
        <h3>🏢 Companies That Reviewed Me</h3>
        <ul>
          {reviewCompanies.map((c, i) => (
            <li key={i}><strong>{c.name}:</strong> {c.review}</li>
          ))}
        </ul>
      </div>

      {/* Base Student Dashboard */}
      <div style={{ borderTop: '2px solid #ccc', marginTop: '20px', paddingTop: '10px' }}>
        <StudentDashboard />
      </div>

      {/* PRO Exclusive Features */}
      <div style={{ borderTop: '2px solid #ccc', marginTop: '20px', paddingTop: '10px' }}>
        <ProStudentWorkshopSection />
      </div>
    </div>
  );
}

export default ProStudentDashboard;

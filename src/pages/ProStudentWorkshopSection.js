import React, { useState } from 'react';

function ProStudentWorkshopSection() {
  const [registered, setRegistered] = useState(false);
  const [joinedLive, setJoinedLive] = useState(false);
  const [notes, setNotes] = useState('');
  const [feedback, setFeedback] = useState('');
  const [chat, setChat] = useState('');
  const [messages, setMessages] = useState([]);
  const [playState, setPlayState] = useState('stopped');
  const [workshopNotification, setWorkshopNotification] = useState('');

  const handleRegister = () => {
    setRegistered(true);
    alert('✅ Registered! You will be notified before the workshop.');
  };

  const handleSendMessage = () => {
    if (chat) {
      setMessages([...messages, { sender: 'You', text: chat }]);
      setChat('');
      alert('🔔 New message sent to attendees!');
    }
  };

  return (
    <div style={{ marginTop: '40px' }}>
      <h2>🎓 Online Career Workshop</h2>

      <h3>Upcoming Workshop</h3>
      <p><strong>Title:</strong> How to Ace Technical Interviews</p>
      <p><strong>Date:</strong> 2025-05-10 | <strong>Time:</strong> 18:00</p>
      <p><strong>Speaker:</strong> Eng. Nader Shawky</p>
      <p><strong>Description:</strong> Learn tips, strategies, and exercises to crack coding interviews at top companies.</p>

      {registered && !joinedLive && (
        <>
          <p style={{ color: 'green' }}>✅ You are registered for this workshop.</p>
          <button onClick={() => setJoinedLive(true)}>Join Live Workshop</button>
          <button style={{ marginLeft: 10 }} onClick={() => setWorkshopNotification('🔔 Workshop is about to start!')}>Simulate Workshop Reminder</button>
          {workshopNotification && <div style={{ color: 'blue', marginTop: 10 }}>{workshopNotification}</div>}
        </>
      )}

      {joinedLive && (
        <div style={{ marginTop: '20px' }}>
          <h3>🔴 Live Workshop Interface (Simulated)</h3>
          <button onClick={() => setPlayState('playing')}>Play</button>
          <button onClick={() => setPlayState('paused')}>Pause</button>
          <button onClick={() => setPlayState('stopped')}>Stop</button>
          <span style={{ marginLeft: 10 }}>Status: <b>{playState}</b></span>
          <hr />
          <h4>Take Notes</h4>
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Write your notes here..." />
          <hr />
          <h4>Chat with Attendees</h4>
          <input value={chat} onChange={(e) => setChat(e.target.value)} placeholder="Type a message..." />
          <button onClick={() => { handleSendMessage(); setWorkshopNotification('🔔 New chat message received!'); }}>Send</button>
          <ul>
            {messages.map((msg, i) => (
              <li key={i}><strong>{msg.sender}:</strong> {msg.text}</li>
            ))}
          </ul>
          {workshopNotification && <div style={{ color: 'blue', marginTop: 10 }}>{workshopNotification}</div>}
          <hr />
          <h4>Rate the Workshop</h4>
          <textarea value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="Share your feedback..." />
          <button onClick={() => alert('✅ Feedback submitted!')}>Submit Feedback</button>
          <p style={{ marginTop: '10px', color: 'green' }}>🎓 Certificate of Attendance: <strong>Issued</strong></p>
        </div>
      )}
    </div>
  );
}

export default ProStudentWorkshopSection;

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaMicrophone, FaMicrophoneSlash, FaPhoneSlash, FaVideo, FaVideoSlash, FaPaperPlane, FaUserMinus, FaDesktop } from 'react-icons/fa';
import Video from '../assets/Video.png';

function VideoCallDashboard() {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [notification, setNotification] = useState(null);
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const chatEndRef = useRef(null);

  const dummyMessages = [
    "Hello! How are you doing?",
    "The project is going well so far.",
    "Can you share your screen?",
    "I'll send you the documents right away.",
    "Let's schedule our next meeting.",
    "Great presentation!",
    "Do you have any questions?",
    "I'll follow up with the team.",
    "The deadline is next Friday.",
    "Thanks for your help!"
  ];

  const dummyUsers = [
    "John Smith",
    "Sarah Johnson",
    "Michael Brown",
    "Emily Davis",
    "David Wilson"
  ];

  useEffect(() => {
    // Add a new message every 5 seconds
    const messageInterval = setInterval(() => {
      const randomMessage = dummyMessages[Math.floor(Math.random() * dummyMessages.length)];
      const randomUser = dummyUsers[Math.floor(Math.random() * dummyUsers.length)];
      setMessages(prev => [...prev, {
        id: Date.now(),
        text: randomMessage,
        sender: Math.random() > 0.5 ? 'them' : 'you',
        username: Math.random() > 0.5 ? randomUser : 'You',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 5000);

    return () => clearInterval(messageInterval);
  }, []);

  useEffect(() => {
    // Scroll to bottom when new messages arrive
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    // Show leave notification after 15 seconds
    const leaveTimeout = setTimeout(() => {
      setNotification({
        type: 'leave',
        user: 'Ahmed Tamer',
        message: 'Ahmed Tamer left the call'
      });
      
      // Remove notification after 5 seconds
      setTimeout(() => {
        setNotification(null);
      }, 5000);
    }, 15000);

    return () => clearTimeout(leaveTimeout);
  }, []);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      setMessages(prev => [...prev, {
        id: Date.now(),
        text: newMessage,
        sender: 'you',
        username: 'You',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setNewMessage('');
    }
  };

  useEffect(() => {
    // Request camera access and set up video stream
    async function setupCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: true, 
          audio: true 
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Error accessing camera:", err);
      }
    }
    setupCamera();

    // Cleanup function to stop the video stream when component unmounts
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = videoRef.current.srcObject.getTracks();
        tracks.forEach(track => track.stop());
      }
    };
  }, []);

  const handleEndCall = () => {
    // Stop all tracks before navigating
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
    }
    
    // Check if we came from SCAD or ProStudent dashboard
    const fromSCAD = window.location.pathname.includes('scad');
    navigate(fromSCAD ? '/scad' : '/prostudent');
  };

  const toggleMute = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const audioTrack = videoRef.current.srcObject.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setIsMuted(!isMuted);
      }
    }
  };

  const toggleVideo = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const videoTrack = videoRef.current.srcObject.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setIsVideoOff(!isVideoOff);
      }
    }
  };

  const toggleScreenShare = async () => {
    try {
      if (!isScreenSharing) {
        // Start screen sharing
        const screenStream = await navigator.mediaDevices.getDisplayMedia({
          video: {
            cursor: "always"
          },
          audio: false
        });
        
        // Replace video stream with screen stream
        if (videoRef.current) {
          videoRef.current.srcObject = screenStream;
        }
        
        // Handle when user stops sharing via browser UI
        screenStream.getVideoTracks()[0].onended = () => {
          setIsScreenSharing(false);
          // Restore camera stream
          navigator.mediaDevices.getUserMedia({ video: true, audio: true })
            .then(stream => {
              if (videoRef.current) {
                videoRef.current.srcObject = stream;
              }
            })
            .catch(err => console.error("Error restoring camera:", err));
        };
        
        setIsScreenSharing(true);
      } else {
        // Stop screen sharing
        if (videoRef.current && videoRef.current.srcObject) {
          const tracks = videoRef.current.srcObject.getTracks();
          tracks.forEach(track => track.stop());
        }
        
        // Restore camera stream
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: true, 
          audio: true 
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        
        setIsScreenSharing(false);
      }
    } catch (err) {
      console.error("Error toggling screen share:", err);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      width: '100vw',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex'
    }}>
      {/* Main Content */}
      <div style={{ flex: 1, position: 'relative' }}>
        {/* Full-screen Background Image */}
        <img 
          src={Video} 
          alt="Video Call Background" 
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 1
          }}
        />

        {/* Notification */}
        {notification && (
          <div style={{
            position: 'absolute',
            top: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(0, 0, 0, 0.8)',
            color: 'white',
            padding: '12px 24px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            zIndex: 3,
            animation: 'fadeIn 0.3s ease-in-out',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
          }}>
            <FaUserMinus style={{ color: '#ef4444' }} />
            <span>{notification.message}</span>
          </div>
        )}

        {/* Self-view Video */}
        <div style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          width: '200px',
          height: '150px',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.3)',
          border: '2px solid white',
          display: isVideoOff ? 'none' : 'block',
          zIndex: 2
        }}>
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
        </div>

        {/* Controls Container */}
        <div style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          justifyContent: 'center',
          gap: '20px',
          padding: '20px',
          background: 'rgba(0, 0, 0, 0.5)',
          borderRadius: '16px',
          backdropFilter: 'blur(10px)',
          zIndex: 2
        }}>
          {/* Mute/Unmute Button */}
          <button
            onClick={toggleMute}
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              border: 'none',
              background: isMuted ? '#ef4444' : '#22c55e',
              color: 'white',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
            }}
          >
            {isMuted ? <FaMicrophoneSlash size={24} /> : <FaMicrophone size={24} />}
          </button>

          {/* Video Toggle Button */}
          <button
            onClick={toggleVideo}
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              border: 'none',
              background: isVideoOff ? '#ef4444' : '#22c55e',
              color: 'white',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
            }}
          >
            {isVideoOff ? <FaVideoSlash size={24} /> : <FaVideo size={24} />}
          </button>

          {/* Screen Share Button */}
          <button
            onClick={toggleScreenShare}
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              border: 'none',
              background: isScreenSharing ? '#ef4444' : '#22c55e',
              color: 'white',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
            }}
          >
            <FaDesktop size={24} />
          </button>

          {/* End Call Button */}
          <button
            onClick={handleEndCall}
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              border: 'none',
              background: '#ef4444',
              color: 'white',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
            }}
          >
            <FaPhoneSlash size={24} />
          </button>
        </div>
      </div>

      {/* Chat Sidebar */}
      <div style={{
        width: '300px',
        background: 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(10px)',
        borderLeft: '1px solid rgba(255, 255, 255, 0.1)',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 2
      }}>
        {/* Chat Header */}
        <div style={{
          padding: '20px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          color: 'white'
        }}>
          <h3 style={{ margin: 0, fontSize: '18px' }}>Chat</h3>
        </div>

        {/* Messages Container */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}>
          {messages.map(message => (
            <div
              key={message.id}
              style={{
                alignSelf: message.sender === 'you' ? 'flex-end' : 'flex-start',
                maxWidth: '80%'
              }}
            >
              <div style={{
                background: message.sender === 'you' ? '#2563eb' : '#374151',
                color: 'white',
                padding: '10px 15px',
                borderRadius: '15px',
                fontSize: '14px',
                position: 'relative'
              }}>
                <div style={{
                  fontSize: '12px',
                  color: 'rgba(255, 255, 255, 0.8)',
                  marginBottom: '4px',
                  fontWeight: 'bold'
                }}>
                  {message.username}
                </div>
                {message.text}
                <div style={{
                  fontSize: '10px',
                  color: 'rgba(255, 255, 255, 0.7)',
                  marginTop: '5px',
                  textAlign: message.sender === 'you' ? 'right' : 'left'
                }}>
                  {message.timestamp}
                </div>
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        {/* Message Input */}
        <form onSubmit={handleSendMessage} style={{
          padding: '20px',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          gap: '10px'
        }}>
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            style={{
              flex: 1,
              padding: '10px',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              background: 'rgba(255, 255, 255, 0.1)',
              color: 'white',
              fontSize: '14px'
            }}
          />
          <button
            type="submit"
            style={{
              background: '#2563eb',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'white'
            }}
          >
            <FaPaperPlane />
          </button>
        </form>
      </div>

      <style>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translate(-50%, -20px);
            }
            to {
              opacity: 1;
              transform: translate(-50%, 0);
            }
          }
        `}
      </style>
    </div>
  );
}

export default VideoCallDashboard; 
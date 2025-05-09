import React, { useState } from 'react';
import { FaEnvelope, FaBell, FaCheck, FaTimes } from 'react-icons/fa';

function EmailNotifications({ notifications = [], onSendNotification, onMarkAsRead }) {
  const [showCompose, setShowCompose] = useState(false);
  const [composeData, setComposeData] = useState({
    subject: '',
    body: '',
    recipients: [],
    type: 'info'
  });

  const handleComposeChange = (e) => {
    const { name, value } = e.target;
    setComposeData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSendNotification = (e) => {
    e.preventDefault();
    const newNotification = {
      id: Math.random().toString(36).substr(2, 9),
      ...composeData,
      date: new Date().toISOString(),
      read: false
    };
    onSendNotification(newNotification);
    setShowCompose(false);
    setComposeData({
      subject: '',
      body: '',
      recipients: [],
      type: 'info'
    });
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success':
        return <FaCheck className="notification-icon success" />;
      case 'error':
        return <FaTimes className="notification-icon error" />;
      default:
        return <FaBell className="notification-icon info" />;
    }
  };

  return (
    <div className="email-notifications">
      <div className="notifications-header">
        <h3><FaEnvelope /> Email Notifications</h3>
        <button
          className="compose-btn"
          onClick={() => setShowCompose(true)}
        >
          Compose New
        </button>
      </div>

      {showCompose && (
        <div className="compose-modal">
          <div className="compose-content">
            <h4>Compose Notification</h4>
            <form onSubmit={handleSendNotification}>
              <div className="form-group">
                <label>Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={composeData.subject}
                  onChange={handleComposeChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Type</label>
                <select
                  name="type"
                  value={composeData.type}
                  onChange={handleComposeChange}
                  required
                >
                  <option value="info">Information</option>
                  <option value="success">Success</option>
                  <option value="error">Error</option>
                </select>
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea
                  name="body"
                  value={composeData.body}
                  onChange={handleComposeChange}
                  required
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="send-btn">
                  Send Notification
                </button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowCompose(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="notifications-list">
        {notifications.length === 0 ? (
          <p className="no-notifications">No notifications yet</p>
        ) : (
          notifications.map(notification => (
            <div
              key={notification.id}
              className={`notification-item ${notification.read ? 'read' : 'unread'}`}
              onClick={() => onMarkAsRead(notification.id)}
            >
              <div className="notification-icon">
                {getNotificationIcon(notification.type)}
              </div>
              <div className="notification-content">
                <div className="notification-header">
                  <h4>{notification.subject}</h4>
                  <span className="notification-date">
                    {new Date(notification.date).toLocaleString()}
                  </span>
                </div>
                <p>{notification.body}</p>
                {notification.recipients && notification.recipients.length > 0 && (
                  <div className="notification-recipients">
                    <strong>Recipients:</strong> {notification.recipients.join(', ')}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default EmailNotifications; 
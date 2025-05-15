import React, { useEffect } from 'react';
import { FaBell, FaCheck, FaTimes, FaExclamationTriangle, FaPhone } from 'react-icons/fa';
import '../styles/notifications.css';

const icons = {
  info: <FaBell />,
  success: <FaCheck />,
  error: <FaTimes />,
  warning: <FaExclamationTriangle />,
  call: <FaPhone />
};

const Notification = ({ id, type = 'info', message, onDismiss, autoClose = true }) => {
  useEffect(() => {
    if (autoClose) {
      const timer = setTimeout(() => {
        onDismiss(id);
      }, 8000); // 8 seconds

      return () => clearTimeout(timer);
    }
  }, [id, onDismiss, autoClose]);

  return (
    <div className={`notification ${type}`}>
      <span className="notification-icon">{icons[type]}</span>
      <span className="notification-message">{message}</span>
      <button className="notification-close" onClick={() => onDismiss(id)}>×</button>
    </div>
  );
};

export const NotificationContainer = ({ notifications, onDismiss }) => {
  return (
    <div className="notification-container">
      {notifications.map(notification => (
        <Notification
          key={notification.id}
          {...notification}
          onDismiss={onDismiss}
        />
      ))}
    </div>
  );
};

export default Notification; 
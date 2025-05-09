import React, { useState } from 'react';
import { FaEnvelope, FaLock, FaBuilding } from 'react-icons/fa';
import '../styles/CompanyLogin.css';

function CompanyLogin({ onLogin }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Basic validation
    if (!formData.email.trim() || !formData.password.trim()) {
      setError('Please fill in all fields');
      setIsLoading(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      setIsLoading(false);
      return;
    }

    try {
      // Here you would typically make an API call to authenticate
      await onLogin(formData);
    } catch (err) {
      setError(err.message || 'Failed to login. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="company-login">
      <div className="login-header">
        <FaBuilding className="header-icon" />
        <h2>Company Login</h2>
        <p>Access your company dashboard</p>
      </div>

      <form onSubmit={handleSubmit} className="login-form">
        <div className="form-group">
          <label><FaEnvelope /> Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your company email"
            required
          />
        </div>

        <div className="form-group">
          <label><FaLock /> Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        <button 
          type="submit" 
          className="login-btn" 
          disabled={isLoading}
        >
          {isLoading ? 'Logging in...' : 'Login'}
        </button>

        <div className="login-footer">
          <a href="/forgot-password">Forgot Password?</a>
          <span className="divider">•</span>
          <a href="/company-registration">Register Company</a>
        </div>
      </form>
    </div>
  );
}

export default CompanyLogin; 
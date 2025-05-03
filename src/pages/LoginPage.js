import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('company');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Dummy login logic
    if (
      (role === 'student' && email === 'student' && password === 'student') ||
      (role === 'student' && email === 'pro' && password === 'pro') ||
      (role === 'company' && email === 'company' && password === 'company') ||
      (role === 'scad' && email === 'scad' && password === 'scad') ||
      (role === 'faculty' && email === 'faculty' && password === 'faculty')
    ) {
      setError('');

      if (role === 'company') {
        navigate('/company');
      } else if (role === 'student' && email === 'pro' && password === 'pro') {
        navigate('/prostudent');
      } else if (role === 'student') {
        navigate('/student');
      } else if (role === 'scad') {
        navigate('/scad');
      } else if (role === 'faculty') {
        navigate('/faculty');
      }
    } else {
      setError('Invalid credentials. Please try again.');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <div>
          <label>Email/Username:</label><br />
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your username"
          />
        </div>
        <div>
          <label>Password:</label><br />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />
        </div>
        <div>
          <label>Role:</label><br />
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="company">Company</option>
            <option value="student">Student</option>
            <option value="scad">SCAD Office</option>
            <option value="faculty">Faculty</option>
          </select>
        </div>
        <button type="submit">Login</button>
      </form>
      {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}

      <hr />
      <button onClick={() => navigate('/register-company')} style={{ marginTop: '10px' }}>
        🏢 Register as Company
      </button>
    </div>
  );
}

export default LoginPage;

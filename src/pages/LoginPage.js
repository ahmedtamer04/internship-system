import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash, FaGoogle, FaFacebookF, FaApple, FaLock, FaUserTie, FaUserGraduate, FaBuilding, FaUserShield, FaChalkboardTeacher } from 'react-icons/fa';
import scadLogo from '../assets/scad logo.png';

const FUN_FACTS = [
  '💡 Pro tip: Use Tab to move between fields and Enter to login instantly!',
  '🚀 "The future depends on what you do today." – Mahatma Gandhi',
  '🎯 "Success is the sum of small efforts, repeated day in and day out."',
  '🧠 "Learning never exhausts the mind." – Leonardo da Vinci',
  '🌱 "Growth is never by mere chance; it is the result of forces working together."'
];

const LANGUAGES = {
  en: {
    username: 'Username',
    password: 'Password',
    role: 'Role',
    login: 'Login',
    cancel: 'Cancel',
    remember: 'Remember Me',
    home: 'Back to Home',
    register: 'Register as Company',
    welcome: 'Welcome! Please sign in to continue.',
    accessibility: 'Accessibility Mode',
    dark: 'Dark Mode',
    light: 'Light Mode',
    keyboard: 'Keyboard Shortcuts',
    show: 'Show',
    hide: 'Hide',
    forgot: 'Forgot password?',
    loginSuccess: 'Login successful! Redirecting...',
    loginError: (email) => `We couldn't log you in with "${email}". Please check your username and password.`,
    tooltipRemember: "We'll keep you signed in for 7 days (securely)!"
  }
};

const roles = [
  { label: 'Company', value: 'company', icon: <FaBuilding /> },
  { label: 'Student', value: 'student', icon: <FaUserGraduate /> },
  { label: 'SCAD Office', value: 'scadoffice', icon: <FaUserTie /> },
  { label: 'Faculty', value: 'faculty', icon: <FaChalkboardTeacher /> },
];

// Add new styles at the beginning of the component
const styles = {
  root: {
    minHeight: '100vh',
    width: '100vw',
    display: 'flex',
    flexDirection: 'row',
    fontFamily: 'Segoe UI, Arial, sans-serif',
    background: 'linear-gradient(120deg, #1e40af 0%, #2563eb 50%, #1e40af 100%)',
    position: 'relative',
    overflow: 'hidden'
  },
  leftPanel: {
    flex: '0 0 30%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    background: 'none',
    position: 'relative',
    overflow: 'hidden',
    padding: '40px 20px',
    '@media (max-width: 900px)': {
      flex: '0 0 100%',
      minHeight: 'auto',
      padding: '32px 20px'
    }
  },
  rightPanel: {
    flex: '0 0 70%',
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'center',
    background: 'rgba(255,255,255,0.04)',
    padding: '40px 20px',
    minHeight: '100vh',
    '@media (max-width: 900px)': {
      flex: '0 0 100%',
      padding: '20px'
    }
  },
  card: {
    background: '#fff',
    borderRadius: '24px',
    boxShadow: '0 12px 40px 0 rgba(30,58,138,0.18), 0 2px 8px #2563eb22',
    padding: '2.5rem',
    minWidth: 340,
    maxWidth: 410,
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    color: '#1e293b',
    position: 'relative',
    zIndex: 2,
    marginTop: 0,
    transition: 'all 0.3s ease'
  },
  input: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '13px',
    margin: '8px 0 18px',
    border: '1.5px solid #c7d2fe',
    borderRadius: '8px',
    fontSize: '16px',
    outline: 'none',
    background: '#f8fafc',
    color: '#1e293b',
    transition: 'box-shadow 0.2s, border-color 0.2s',
    '&:focus': {
      borderColor: '#2563eb',
      boxShadow: '0 0 0 2px #eff6ff'
    },
    boxShadow: '0 0 0 0 #2563eb00',
  },
  button: {
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    padding: '13px 26px',
    fontWeight: '700',
    fontSize: '16px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    boxShadow: '0 2px 8px #c7d2fecc',
    '&:hover': {
      background: '#1d4ed8',
      transform: 'translateY(-1px)',
      boxShadow: '0 4px 12px #c7d2fecc'
    },
    '&:active': {
      transform: 'translateY(0)',
      boxShadow: '0 2px 8px #c7d2fecc'
    },
    width: '100%',
    minWidth: 0,
    marginBottom: '12px',
  },
  secondaryButton: {
    background: '#f1f5f9',
    color: '#2563eb',
    border: '1.5px solid #c7d2fe',
    borderRadius: '8px',
    padding: '13px 22px',
    fontWeight: '600',
    fontSize: '15px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    '&:hover': {
      background: '#e2e8f0',
      transform: 'translateY(-1px)'
    },
    '&:active': {
      transform: 'translateY(0)'
    },
    width: '100%',
    minWidth: 0,
    marginBottom: '12px',
  },
  roleButton: {
    flex: 1,
    background: '#f1f5f9',
    color: '#2563eb',
    border: 'none',
    borderRadius: '8px',
    padding: '10px 0',
    fontWeight: '700',
    fontSize: '15px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    '&:hover': {
      background: '#e2e8f0',
      transform: 'translateY(-1px)'
    },
    '&:active': {
      transform: 'translateY(0)'
    }
  },
  roleButtonActive: {
    background: '#2563eb',
    color: '#fff',
    boxShadow: '0 2px 8px #c7d2fecc'
  },
  socialButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    background: '#fff',
    color: '#222',
    border: '1.5px solid #c7d2fe',
    borderRadius: '8px',
    padding: '10px 0',
    fontWeight: '600',
    fontSize: '15px',
    cursor: 'pointer',
    justifyContent: 'center',
    transition: 'all 0.2s ease',
    '&:hover': {
      background: '#f8fafc',
      transform: 'translateY(-1px)'
    },
    '&:active': {
      transform: 'translateY(0)'
    },
    width: '100%',
    minWidth: 0,
    marginBottom: '12px',
  },
  modal: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    background: 'rgba(0,0,0,0.18)',
    zIndex: 9999,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backdropFilter: 'blur(4px)',
    animation: 'fadeIn 0.2s ease'
  },
  modalContent: {
    background: '#fff',
    borderRadius: '16px',
    padding: '2rem 2.5rem',
    minWidth: 320,
    boxShadow: '0 8px 32px #0005',
    fontSize: '17px',
    fontWeight: '500',
    outline: '3px solid #2563eb',
    color: '#1e293b',
    animation: 'slideUp 0.3s ease'
  },
  toast: {
    position: 'fixed',
    top: '32px',
    right: '32px',
    background: '#bbf7d0',
    color: '#059669',
    borderRadius: '8px',
    padding: '14px 28px',
    fontWeight: '700',
    fontSize: '16px',
    boxShadow: '0 2px 8px #05966922',
    zIndex: 9999,
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    animation: 'slideIn 0.3s ease'
  }
};

// Add keyframe animations
const keyframes = `
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes slideUp {
    from { transform: translateY(20px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }

  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }

  @keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
  }
`;

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('company');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [progress, setProgress] = useState(0);
  const funFact = useRef(FUN_FACTS[Math.floor(Math.random() * FUN_FACTS.length)]);
  const navigate = useNavigate();
  const [showForgot, setShowForgot] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showSocial, setShowSocial] = useState('');
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);
  const [registerFields, setRegisterFields] = useState({ username: '', email: '', password: '', role: 'student' });
  const [registerSent, setRegisterSent] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState('');

  const t = (key) => LANGUAGES.en[key] || key;

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    setProgress(0);
    let prog = 0;
    const interval = setInterval(() => {
      prog += Math.random() * 30 + 10;
      setProgress(Math.min(100, prog));
    }, 180);
    setTimeout(() => {
      clearInterval(interval);
      setProgress(100);
    if (
      (role === 'student' && email === 'student' && password === 'student') ||
      (role === 'student' && email === 'pro' && password === 'pro') ||
      (role === 'company' && email === 'company' && password === 'company') ||
      (role === 'scadoffice' && email === 'scad' && password === 'scad') ||
      (role === 'faculty' && email === 'faculty' && password === 'faculty')
    ) {
        setSuccess(t('loginSuccess'));
        setLoading(false);
        setTimeout(() => {
      if (role === 'company') {
        navigate('/company');
      } else if (role === 'student') {
        if (email === 'pro') {
          navigate('/prostudent');  // Navigate to pro student dashboard
        } else {
          navigate('/student');  // Navigate to regular student dashboard
        }
      } else if (role === 'scadoffice') {
        navigate('/scad');
      } else if (role === 'faculty') {
        navigate('/faculty');
      }
        }, 1200);
    } else {
        setLoading(false);
        setProgress(0);
        setError(t('loginError')(email));
      }
    }, 1200);
  };

  const handleReset = () => {
    setEmail('');
    setPassword('');
    setRole('company');
    setError('');
    setSuccess('');
    setProgress(0);
  };

  // Password strength logic (simple)
  useEffect(() => {
    if (!password) setPasswordStrength('');
    else if (password.length < 6) setPasswordStrength('Weak');
    else if (password.match(/[A-Z]/) && password.match(/[0-9]/) && password.length >= 8) setPasswordStrength('Strong');
    else setPasswordStrength('Medium');
  }, [password]);

  return (
    <>
      <style>{keyframes}</style>
      <main style={styles.root}>
        {/* Left Side: Branding */}
        <div style={styles.leftPanel}>
          <img 
            src={scadLogo} 
            alt="SCAD Logo" 
            style={{ 
              width: 180, 
              marginBottom: 32, 
              borderRadius: 14, 
              boxShadow: '0 4px 24px #0002, 0 8px 32px #2563eb33'
            }} 
            onMouseOver={e => e.target.style.transform = 'scale(1.05)'}
            onMouseOut={e => e.target.style.transform = 'scale(1)'}
          />
          <span style={{ 
            fontWeight: 800, 
            fontSize: 40, 
            letterSpacing: 1.2, 
            textShadow: '0 2px 8px #7c3aed55', 
            marginBottom: 14,
            textAlign: 'center'
          }}>
            SCAD
          </span>
          <span style={{ 
            fontSize: 20, 
            fontWeight: 600, 
            color: '#e0e7ff', 
            textShadow: '0 2px 8px #1e3a8a55', 
            marginBottom: 22,
            textAlign: 'center'
          }}>
            Empowering your future, one opportunity at a time.
          </span>
          <div style={{ 
            maxWidth: 370, 
            color: '#e0e7ff', 
            fontSize: 16, 
            textAlign: 'center', 
            lineHeight: 1.7, 
            background: 'rgba(30,58,138,0.18)', 
            borderRadius: 16, 
            padding: '24px', 
            marginBottom: 0,
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.1)'
          }}>
            The Student Career and Alumni Development (SCAD) office at GUC empowers students and alumni with career guidance, internships, workshops, and employer connections—bridging the gap between academic life and the professional world.
          </div>
        </div>

        {/* Right Side: Login Card */}
        <div style={styles.rightPanel}>
          <section style={styles.card} aria-label="Login Card">
            <h1 style={{ 
              color: '#1e293b', 
              fontWeight: 800, 
              fontSize: 30, 
              margin: 0, 
              letterSpacing: 1.2,
              textAlign: 'center'
            }}>
              Sign in
            </h1>
            <p style={{ 
              color: '#64748b', 
              margin: '10px 0 28px', 
              fontSize: 16, 
              textAlign: 'center', 
              fontWeight: 500 
            }}>
              Welcome! Please sign in to continue.
            </p>

            {/* Login Form */}
            <form onSubmit={handleLogin} style={{ width: '100%' }} aria-label="Login Form">
              <label htmlFor="email" style={{ color: '#1e293b', fontWeight: 600, fontSize: 15 }}>Username</label>
              <input
                id="email"
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Username"
                aria-label="Username"
                autoComplete="username"
                style={styles.input}
                required
                onFocus={e => e.target.style.boxShadow = '0 0 0 3px #2563eb44'}
                onBlur={e => e.target.style.boxShadow = '0 0 0 0 #2563eb00'}
              />

              <label htmlFor="password" style={{ color: '#1e293b', fontWeight: 600, fontSize: 15 }}>Password</label>
              <div style={{ position: 'relative', width: '100%', marginBottom: 10 }}>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  aria-label="Password"
                  autoComplete="current-password"
                  style={styles.input}
                  required
                  onFocus={e => e.target.style.boxShadow = '0 0 0 3px #2563eb44'}
                  onBlur={e => e.target.style.boxShadow = '0 0 0 0 #2563eb00'}
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Hide' : 'Show'}
                  onClick={() => setShowPassword((v) => !v)}
                  style={{
                    position: 'absolute',
                    right: 10,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#64748b',
                    fontSize: 18,
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    transition: 'color 0.2s ease'
                  }}
                  tabIndex={0}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>

              {passwordStrength && (
                <div style={{ 
                  width: '100%', 
                  margin: '4px 0 10px 0', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 8 
                }}>
                  <div style={{ 
                    flex: 1, 
                    height: 6, 
                    borderRadius: 4, 
                    background: passwordStrength === 'Weak' ? '#fca5a5' : 
                               passwordStrength === 'Medium' ? '#fde68a' : 
                               '#bbf7d0', 
                    transition: 'background 0.3s' 
                  }} />
                  <span style={{ 
                    fontSize: 13, 
                    color: passwordStrength === 'Weak' ? '#dc2626' : 
                           passwordStrength === 'Medium' ? '#b45309' : 
                           '#059669', 
                    fontWeight: 600 
                  }}>
                    {passwordStrength}
                  </span>
                </div>
              )}

              <div style={{ width: '100%', textAlign: 'right', marginBottom: 16 }}>
                <a 
                  href="#" 
                  style={{ 
                    color: '#2563eb', 
                    fontSize: 14, 
                    textDecoration: 'none', 
                    fontWeight: 500, 
                    outline: 'none',
                    transition: 'color 0.2s ease'
                  }} 
                  tabIndex={0} 
                  onClick={e => { e.preventDefault(); setShowForgot(true); }}
                  onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setShowForgot(true); } }}
                >
                  Forgot password?
                </a>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 18 }}>
                <input
                  id="remember"
                  type="checkbox"
                  checked={remember}
                  onChange={() => setRemember((v) => !v)}
                  aria-label="Remember Me"
                  style={{ marginRight: 7, accentColor: '#2563eb' }}
                  onMouseEnter={() => setShowTooltip(true)}
                  onMouseLeave={() => setShowTooltip(false)}
                  onFocus={() => setShowTooltip(true)}
                  onBlur={() => setShowTooltip(false)}
                />
                <label 
                  htmlFor="remember" 
                  style={{ 
                    color: '#1e293b', 
                    fontWeight: 500, 
                    fontSize: 15, 
                    cursor: 'pointer' 
                  }}
                >
                  Remember Me
                </label>
                {showTooltip && (
                  <div style={{ 
                    marginLeft: 10, 
                    color: '#2563eb', 
                    fontSize: 12, 
                    background: '#fff', 
                    borderRadius: 6, 
                    padding: '2px 8px', 
                    boxShadow: '0 2px 8px #c7d2fe33', 
                    position: 'absolute', 
                    zIndex: 2,
                    animation: 'fadeIn 0.2s ease'
                  }}>
                    We'll keep you signed in for 7 days (securely)!
                  </div>
                )}
              </div>

              <label htmlFor="role" style={{ color: '#1e293b', fontWeight: 600, fontSize: 15 }}>Role</label>
              <div style={{ display: 'flex', gap: 10, marginBottom: 18, width: '100%' }}>
                {roles.map(r => (
                  <button 
                    type="button" 
                    key={r.value} 
                    onClick={() => setRole(r.value)} 
                    style={{
                      ...styles.roleButton,
                      ...(role === r.value ? styles.roleButtonActive : {})
                    }}
                  >
                    {r.icon} {r.label}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, gap: 12 }}>
                <button
                  type="submit"
                  disabled={loading}
                  aria-label="Login"
                  style={{
                    ...styles.button,
                    opacity: loading ? 0.7 : 1,
                    cursor: loading ? 'not-allowed' : 'pointer',
                    minWidth: 90
                  }}
                >
                  {loading ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span>Signing in...</span>
                      <span style={{ 
                        width: 60, 
                        height: 6, 
                        background: '#c7d2fe', 
                        borderRadius: 4, 
                        overflow: 'hidden', 
                        margin: 0 
                      }}>
                        <span style={{ 
                          width: `${progress}%`, 
                          display: 'block', 
                          height: '100%', 
                          background: 'linear-gradient(90deg, #60A5FA 0%, #3B82F6 100%)', 
                          transition: 'width 0.3s' 
                        }} />
                      </span>
                    </span>
                  ) : 'Login'}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Cancel"
                  style={{
                    ...styles.secondaryButton,
                    minWidth: 90
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>

            {error && (
              <div 
                role="alert" 
                aria-live="assertive" 
                style={{ 
                  color: '#dc2626', 
                  marginTop: 18, 
                  fontWeight: 600, 
                  fontSize: 15, 
                  textAlign: 'center', 
                  letterSpacing: 0.2,
                  animation: 'fadeIn 0.2s ease'
                }}
              >
                {error}
              </div>
            )}

            {success && (
              <div 
                role="status" 
                aria-live="polite" 
                style={{ 
                  color: '#059669', 
                  marginTop: 18, 
                  fontWeight: 600, 
                  fontSize: 15, 
                  textAlign: 'center', 
                  letterSpacing: 0.2,
                  animation: 'fadeIn 0.2s ease'
                }}
              >
                {success}
              </div>
            )}

            <hr style={{ width: '100%', margin: '28px 0 12px', border: 0, borderTop: '1.5px solid #c7d2fe' }} />

            <button
              onClick={() => navigate('/register-company')}
              aria-label="Register as Company"
              style={{
                ...styles.secondaryButton,
                marginTop: 10,
                width: '100%'
              }}
            >
              🏢 Register as Company
            </button>

            <div style={{ 
              marginTop: 18, 
              color: '#64748b', 
              fontSize: 13, 
              textAlign: 'center', 
              fontWeight: 500, 
              minHeight: 24,
              animation: 'fadeIn 0.2s ease'
            }}>
              {funFact.current.replace(/'/g, "&apos;")}
            </div>

            <a 
              href="#" 
              style={{ 
                color: '#2563eb', 
                fontSize: 15, 
                textDecoration: 'none', 
                fontWeight: 500, 
                marginBottom: 18, 
                alignSelf: 'flex-end',
                transition: 'color 0.2s ease'
              }} 
              onClick={e => { e.preventDefault(); setShowRegister(true); }}
            >
              New user? Create an account
            </a>

            {/* Social Login Buttons */}
            <div style={{ width: '100%', margin: '0 0 22px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button 
                type="button" 
                onClick={() => setShowSocial('Google')} 
                style={styles.socialButton}
              >
                <FaGoogle style={{ color: '#EA4335' }} /> Continue with Google
              </button>
              <button 
                type="button" 
                onClick={() => setShowSocial('Facebook')} 
                style={{
                  ...styles.socialButton,
                  background: '#2563eb',
                  color: '#fff',
                  border: 'none'
                }}
              >
                <FaFacebookF /> Continue with Facebook
              </button>
              <button 
                type="button" 
                onClick={() => setShowSocial('Apple')} 
                style={{
                  ...styles.socialButton,
                  background: '#111',
                  color: '#fff',
                  border: 'none'
                }}
              >
                <FaApple /> Continue with Apple
              </button>
            </div>

            <div style={{ 
              width: '100%', 
              textAlign: 'center', 
              color: '#c7d2fe', 
              fontWeight: 600, 
              margin: '0 0 18px 0' 
            }}>
              or
            </div>

            <div style={{ 
              marginTop: 18, 
              display: 'flex', 
              alignItems: 'center', 
              gap: 8, 
              color: '#2563eb', 
              fontWeight: 600, 
              fontSize: 15, 
              justifyContent: 'center' 
            }}>
              <FaLock /> Secured by SCAD
            </div>
          </section>
        </div>
      </main>

      {/* Modals */}
      {showSocial && (
        <div style={styles.modal} onClick={() => setShowSocial('')}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>{showSocial} Login</div>
            <div style={{ marginBottom: 18 }}>This feature is not implemented in the demo.</div>
            <button 
              onClick={() => setShowSocial('')} 
              style={styles.button}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {showForgot && (
        <div style={styles.modal} onClick={() => { setShowForgot(false); setForgotSent(false); setForgotEmail(''); }}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>Forgot Password</div>
            {!forgotSent ? (
              <>
                <div style={{ marginBottom: 18 }}>Enter your email address and we'll send you a reset link.</div>
                <input 
                  type="email" 
                  value={forgotEmail} 
                  onChange={e => setForgotEmail(e.target.value)} 
                  placeholder="Email address" 
                  style={styles.input}
                />
                <button 
                  onClick={() => setForgotSent(true)} 
                  style={styles.button}
                >
                  Send Reset Link
                </button>
              </>
            ) : (
              <>
                <div style={{ marginBottom: 18 }}>Check your email for a reset link!</div>
                <button 
                  onClick={() => { setShowForgot(false); setForgotSent(false); setForgotEmail(''); }} 
                  style={styles.button}
                >
                  Close
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {showRegister && (
        <div style={styles.modal} onClick={() => { setShowRegister(false); setRegisterSent(false); setRegisterFields({ username: '', email: '', password: '', role: 'student' }); }}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>Create an Account</div>
            {!registerSent ? (
              <>
                <input 
                  type="text" 
                  value={registerFields.username} 
                  onChange={e => setRegisterFields(f => ({ ...f, username: e.target.value }))} 
                  placeholder="Username" 
                  style={styles.input}
                />
                <input 
                  type="email" 
                  value={registerFields.email} 
                  onChange={e => setRegisterFields(f => ({ ...f, email: e.target.value }))} 
                  placeholder="Email address" 
                  style={styles.input}
                />
                <input 
                  type="password" 
                  value={registerFields.password} 
                  onChange={e => setRegisterFields(f => ({ ...f, password: e.target.value }))} 
                  placeholder="Password" 
                  style={styles.input}
                />
                <select 
                  value={registerFields.role} 
                  onChange={e => setRegisterFields(f => ({ ...f, role: e.target.value }))} 
                  style={styles.input}
                >
                  <option value="student">Student</option>
                  <option value="company">Company</option>
                  <option value="scad">SCAD Office</option>
                  <option value="faculty">Faculty</option>
                </select>
                <button 
                  onClick={() => setRegisterSent(true)} 
                  style={styles.button}
                >
                  Register
                </button>
              </>
            ) : (
              <>
                <div style={{ marginBottom: 18 }}>Registration successful! You can now log in.</div>
                <button 
                  onClick={() => { setShowRegister(false); setRegisterSent(false); setRegisterFields({ username: '', email: '', password: '', role: 'student' }); }} 
                  style={styles.button}
                >
                  Close
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default LoginPage;

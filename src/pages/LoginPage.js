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
      <style>{`
        @media (max-width: 900px) {
          .scad-split-root {
            flex-direction: column !important;
          }
          .scad-split-left, .scad-split-right {
            min-width: 0 !important;
            width: 100% !important;
            max-width: 100vw !important;
            min-height: unset !important;
            height: auto !important;
            justify-content: flex-start !important;
            padding: 32px 0 !important;
          }
          .scad-split-left {
            align-items: center !important;
            padding-bottom: 0 !important;
          }
          .login-card {
            margin-top: 0 !important;
          }
        }
        .scad-split-left, .scad-split-right {
          animation: fadeInSplit 1.2s cubic-bezier(.39,.575,.56,1.000) 1;
        }
        @keyframes fadeInSplit {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: none; }
        }
        .login-card input:focus, .login-card select:focus {
          outline: 2px solid #2563eb;
          box-shadow: 0 0 0 2px #c7d2fe;
        }
        .about-box {
          box-shadow: 0 4px 32px #1e3a8a33;
          transition: box-shadow 0.3s;
        }
      `}</style>
      <main className="scad-split-root" style={{
        minHeight: '100vh',
        width: '100vw',
        display: 'flex',
        flexDirection: 'row',
        background: 'linear-gradient(120deg, #1e3a8a 0%, #2563eb 50%, #7c3aed 100%)',
        fontFamily: 'Segoe UI, Arial, sans-serif',
      }}>
        {/* Left Side: Branding */}
        <div className="scad-split-left" style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          background: 'none',
          minWidth: 0,
          position: 'relative',
          overflow: 'hidden',
          padding: '0 0 0 0',
        }}>
          <img src={scadLogo} alt="SCAD GUC Logo" style={{ width: 270, marginBottom: 32, borderRadius: 14, boxShadow: '0 4px 24px #0002' }} />
          <span style={{ fontWeight: 800, fontSize: 40, letterSpacing: 1.2, textShadow: '0 2px 8px #7c3aed55', marginBottom: 14 }}>SCAD</span>
          <span style={{ fontSize: 20, fontWeight: 600, color: '#e0e7ff', textShadow: '0 2px 8px #1e3a8a55', marginBottom: 22 }}>
            Empowering your future, one opportunity at a time.
          </span>
          <div className="about-box" style={{ maxWidth: 370, color: '#e0e7ff', fontSize: 16, textAlign: 'center', lineHeight: 1.7, background: 'rgba(30,58,138,0.18)', borderRadius: 12, padding: '20px 22px', marginBottom: 0 }}>
            The Student Career and Alumni Development (SCAD) office at GUC empowers students and alumni with career guidance, internships, workshops, and employer connections—bridging the gap between academic life and the professional world.
          </div>
        </div>
        {/* Right Side: Login Card */}
        <div className="scad-split-right" style={{
          flex: 1,
          minWidth: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(255,255,255,0.04)',
          padding: '0 0 0 0',
        }}>
          <section
            className="login-card"
            aria-label="Login Card"
            style={{
              background: '#fff',
              borderRadius: 20,
              boxShadow: '0 8px 32px 0 rgba(30,58,138,0.13)',
              padding: '3.2rem 2.5rem',
              minWidth: 340,
              maxWidth: 410,
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              color: '#1e293b',
              position: 'relative',
              zIndex: 2,
              marginTop: 0,
            }}
          >
            <h1 style={{ color: '#1e293b', fontWeight: 800, fontSize: 30, margin: 0, letterSpacing: 1.2 }}>Sign in</h1>
            <p style={{ color: '#64748b', margin: '10px 0 28px', fontSize: 16, textAlign: 'center', fontWeight: 500 }}>
              Welcome! Please sign in to continue.
            </p>
            {/* Login Form (keep all your logic/fields) */}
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
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  padding: '13px',
                  margin: '8px 0 18px',
                  border: '1.5px solid #c7d2fe',
                  borderRadius: 8,
                  fontSize: 16,
                  outline: 'none',
                  background: '#f1f5f9',
                  color: '#1e293b',
                  transition: 'box-shadow 0.2s',
                }}
                required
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
                  style={{
                    width: '100%',
                    boxSizing: 'border-box',
                    padding: '13px 38px 13px 13px',
                    border: '1.5px solid #c7d2fe',
                    borderRadius: 8,
                    fontSize: 16,
                    outline: 'none',
                    background: '#f1f5f9',
                    color: '#1e293b',
                    transition: 'box-shadow 0.2s',
                  }}
                  required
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
                  }}
                  tabIndex={0}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {passwordStrength && (
                <div style={{ width: '100%', margin: '4px 0 10px 0', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ flex: 1, height: 6, borderRadius: 4, background: passwordStrength === 'Weak' ? '#fca5a5' : passwordStrength === 'Medium' ? '#fde68a' : '#bbf7d0', transition: 'background 0.3s' }} />
                  <span style={{ fontSize: 13, color: passwordStrength === 'Weak' ? '#dc2626' : passwordStrength === 'Medium' ? '#b45309' : '#059669', fontWeight: 600 }}>{passwordStrength}</span>
                </div>
              )}
              <div style={{ width: '100%', textAlign: 'right', marginBottom: 16 }}>
                <a href="#" style={{ color: '#2563eb', fontSize: 14, textDecoration: 'none', fontWeight: 500, outline: 'none' }} tabIndex={0} onClick={e => { e.preventDefault(); setShowForgot(true); }} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setShowForgot(true); } }}>Forgot password?</a>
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
                <label htmlFor="remember" style={{ color: '#1e293b', fontWeight: 500, fontSize: 15, cursor: 'pointer' }}>Remember Me</label>
                {showTooltip && (
                  <div style={{ marginLeft: 10, color: '#2563eb', fontSize: 12, background: '#fff', borderRadius: 6, padding: '2px 8px', boxShadow: '0 2px 8px #c7d2fe33', position: 'absolute', zIndex: 2 }}>We&apos;ll keep you signed in for 7 days (securely)!</div>
                )}
              </div>
              <label htmlFor="role" style={{ color: '#1e293b', fontWeight: 600, fontSize: 15 }}>Role</label>
              <div style={{ display: 'flex', gap: 10, marginBottom: 18, width: '100%' }}>
                {roles.map(r => (
                  <button type="button" key={r.value} className={role === r.value ? 'login-role-btn active' : 'login-role-btn'} onClick={() => setRole(r.value)} style={{ flex: 1, background: role === r.value ? '#2563eb' : '#f1f5f9', color: role === r.value ? '#fff' : '#2563eb', border: 'none', borderRadius: 8, padding: '10px 0', fontWeight: 700, fontSize: 15, cursor: 'pointer', transition: 'background 0.2s, color 0.2s' }}>{r.icon} {r.label}</button>
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, gap: 12 }}>
                <button
                  type="submit"
                  disabled={loading}
                  aria-label="Login"
                  className="login-btn"
                  style={{
                    background: '#2563eb',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 8,
                    padding: '13px 26px',
                    fontWeight: 700,
                    fontSize: 16,
                    cursor: loading ? 'not-allowed' : 'pointer',
                    opacity: loading ? 0.7 : 1,
                    boxShadow: '0 2px 8px #c7d2fecc',
                    minWidth: 90,
                  }}
                >
                  {loading ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span>Signing in...</span>
                      <span className="progress-bar" style={{ width: 60, height: 6, background: '#c7d2fe', borderRadius: 4, overflow: 'hidden', margin: 0 }}>
                        <span className="progress-bar-inner" style={{ width: `${progress}%`, display: 'block', height: '100%', background: 'linear-gradient(90deg, #60A5FA 0%, #3B82F6 100%)', transition: 'width 0.3s' }} />
                      </span>
                    </span>
                  ) : 'Login'}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Cancel"
                  className="cancel-btn"
                  style={{
                    background: '#f1f5f9',
                    color: '#2563eb',
                    border: '1.5px solid #c7d2fe',
                    borderRadius: 8,
                    padding: '13px 22px',
                    fontWeight: 600,
                    fontSize: 15,
                    cursor: 'pointer',
                    minWidth: 90,
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
            {error && <div role="alert" aria-live="assertive" style={{ color: '#dc2626', marginTop: 18, fontWeight: 600, fontSize: 15, textAlign: 'center', letterSpacing: 0.2 }}>{error}</div>}
            {success && <div role="status" aria-live="polite" style={{ color: '#059669', marginTop: 18, fontWeight: 600, fontSize: 15, textAlign: 'center', letterSpacing: 0.2 }}>{success}</div>}
            <hr style={{ width: '100%', margin: '28px 0 12px', border: 0, borderTop: '1.5px solid #c7d2fe' }} />
            <button
              onClick={() => navigate('/register-company')}
              aria-label="Register as Company"
              className="cancel-btn"
              style={{
                background: '#f1f5f9',
                color: '#2563eb',
                border: '1.5px solid #c7d2fe',
                borderRadius: 8,
                padding: '12px 22px',
                fontWeight: 600,
                fontSize: 15,
                marginTop: 10,
                cursor: 'pointer',
                width: '100%',
              }}
            >
              🏢 Register as Company
            </button>
            <div style={{ marginTop: 18, color: '#64748b', fontSize: 13, textAlign: 'center', fontWeight: 500, minHeight: 24 }}>
              {funFact.current.replace(/'/g, "&apos;")}
            </div>
            <a href="#" style={{ color: '#2563eb', fontSize: 15, textDecoration: 'none', fontWeight: 500, marginBottom: 18, alignSelf: 'flex-end' }} onClick={e => { e.preventDefault(); setShowRegister(true); }}>New user? Create an account</a>
            {/* Social Login Buttons */}
            <div style={{ width: '100%', margin: '0 0 22px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button type="button" onClick={() => setShowSocial('Google')} style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#fff', color: '#222', border: '1.5px solid #c7d2fe', borderRadius: 8, padding: '10px 0', fontWeight: 600, fontSize: 15, cursor: 'pointer', justifyContent: 'center' }}><FaGoogle style={{ color: '#EA4335' }} /> Continue with Google</button>
              <button type="button" onClick={() => setShowSocial('Facebook')} style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 0', fontWeight: 600, fontSize: 15, cursor: 'pointer', justifyContent: 'center' }}><FaFacebookF /> Continue with Facebook</button>
              <button type="button" onClick={() => setShowSocial('Apple')} style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#111', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 0', fontWeight: 600, fontSize: 15, cursor: 'pointer', justifyContent: 'center' }}><FaApple /> Continue with Apple</button>
            </div>
            <div style={{ width: '100%', textAlign: 'center', color: '#c7d2fe', fontWeight: 600, margin: '0 0 18px 0' }}>or</div>
            <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 8, color: '#2563eb', fontWeight: 600, fontSize: 15, justifyContent: 'center' }}>
              <FaLock /> Secured by SCAD
            </div>
          </section>
        </div>
      </main>
      {showSocial && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.18)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setShowSocial('')}>
          <div style={{ background: '#fff', borderRadius: 16, padding: '2rem 2.5rem', minWidth: 320, boxShadow: '0 8px 32px #0005', fontSize: 17, fontWeight: 500, outline: '3px solid #2563eb', color: '#1e293b' }} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>{showSocial} Login</div>
            <div style={{ marginBottom: 18 }}>This feature is not implemented in the demo.</div>
            <button onClick={() => setShowSocial('')} style={{ background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 22px', fontWeight: 600, fontSize: 16, cursor: 'pointer' }}>Close</button>
          </div>
        </div>
      )}
      {showForgot && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.18)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => { setShowForgot(false); setForgotSent(false); setForgotEmail(''); }}>
          <div style={{ background: '#fff', borderRadius: 16, padding: '2rem 2.5rem', minWidth: 320, boxShadow: '0 8px 32px #0005', fontSize: 17, fontWeight: 500, outline: '3px solid #2563eb', color: '#1e293b' }} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>Forgot Password</div>
            {!forgotSent ? <>
              <div style={{ marginBottom: 18 }}>Enter your email address and we'll send you a reset link.</div>
              <input type="email" value={forgotEmail} onChange={e => setForgotEmail(e.target.value)} placeholder="Email address" style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1.5px solid #c7d2fe', fontSize: 15, marginBottom: 18 }} />
              <button onClick={() => setForgotSent(true)} style={{ background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 22px', fontWeight: 600, fontSize: 16, cursor: 'pointer' }}>Send Reset Link</button>
            </> : <>
              <div style={{ marginBottom: 18 }}>Check your email for a reset link!</div>
              <button onClick={() => { setShowForgot(false); setForgotSent(false); setForgotEmail(''); }} style={{ background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 22px', fontWeight: 600, fontSize: 16, cursor: 'pointer' }}>Close</button>
            </>}
          </div>
        </div>
      )}
      {showRegister && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.18)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => { setShowRegister(false); setRegisterSent(false); setRegisterFields({ username: '', email: '', password: '', role: 'student' }); }}>
          <div style={{ background: '#fff', borderRadius: 16, padding: '2rem 2.5rem', minWidth: 320, boxShadow: '0 8px 32px #0005', fontSize: 17, fontWeight: 500, outline: '3px solid #2563eb', color: '#1e293b' }} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>Create an Account</div>
            {!registerSent ? <>
              <input type="text" value={registerFields.username} onChange={e => setRegisterFields(f => ({ ...f, username: e.target.value }))} placeholder="Username" style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1.5px solid #c7d2fe', fontSize: 15, marginBottom: 12 }} />
              <input type="email" value={registerFields.email} onChange={e => setRegisterFields(f => ({ ...f, email: e.target.value }))} placeholder="Email address" style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1.5px solid #c7d2fe', fontSize: 15, marginBottom: 12 }} />
              <input type="password" value={registerFields.password} onChange={e => setRegisterFields(f => ({ ...f, password: e.target.value }))} placeholder="Password" style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1.5px solid #c7d2fe', fontSize: 15, marginBottom: 12 }} />
              <select value={registerFields.role} onChange={e => setRegisterFields(f => ({ ...f, role: e.target.value }))} style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1.5px solid #c7d2fe', fontSize: 15, marginBottom: 18 }}>
                <option value="student">Student</option>
            <option value="company">Company</option>
            <option value="scad">SCAD Office</option>
                <option value="faculty">Faculty</option>
          </select>
              <button onClick={() => setRegisterSent(true)} style={{ background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 22px', fontWeight: 600, fontSize: 16, cursor: 'pointer' }}>Register</button>
            </> : <>
              <div style={{ marginBottom: 18 }}>Registration successful! You can now log in.</div>
              <button onClick={() => { setShowRegister(false); setRegisterSent(false); setRegisterFields({ username: '', email: '', password: '', role: 'student' }); }} style={{ background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 22px', fontWeight: 600, fontSize: 16, cursor: 'pointer' }}>Close</button>
            </>}
          </div>
        </div>
      )}
    </>
  );
}

export default LoginPage;

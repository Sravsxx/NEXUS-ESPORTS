import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTournament } from '../context/TournamentContext';
import { motion } from 'framer-motion';
import { Eye, EyeOff, ShieldCheck, Gamepad2, AlertCircle, Loader2 } from 'lucide-react';

const Login = () => {
  const [isSignUploading, setIsSignUploading] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    rememberMe: false
  });

  const { login, registeredUsers, registerAccount } = useTournament();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setError(''); // clear error when user types
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSignUploading(true);
    setError('');

    // Simulate real API latency
    setTimeout(() => {
      setIsSignUploading(false);
      
      if (isLoginMode) {
        const user = registeredUsers.find(u => u.username === formData.username && u.password === formData.password);
        if (user) {
          login(formData.username);
          navigate('/about');
        } else {
          setError('Invalid username or password.');
        }
      } else {
        if (formData.password.length < 6) {
          setError('Password must be at least 6 characters long.');
        } else if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match.');
        } else {
          const success = registerAccount({
            email: formData.email,
            username: formData.username,
            password: formData.password
          });
          if (success) {
            login(formData.username);
            navigate('/about');
          } else {
            setError('Username already exists. Please choose another.');
          }
        }
      }
    }, 1500);
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .login-showcase {
          display: flex;
        }
        @media (max-width: 900px) {
          .login-showcase {
            display: none !important;
          }
        }
      `}</style>
      
      {/* Left Column - Showcase (Hidden on small screens) */}
      <div style={{
        flex: 1,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '3rem',
        overflow: 'hidden',
        borderRight: '1px solid rgba(255,255,255,0.05)',
        '@media (max-width: 900px)': { display: 'none' } // Note: Inline media queries don't work like this, we'll use flex basis
      }} className="login-showcase">
        
        {/* Background Image / Overlay */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: 'url("https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.4) contrast(1.2)'
        }} />
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          background: 'linear-gradient(180deg, transparent 0%, rgba(5,5,10,0.9) 100%)'
        }} />

        {/* Branding Overlay */}
        <div style={{ position: 'relative', zIndex: 1, marginBottom: '2rem' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
              <Gamepad2 size={32} color="var(--accent-blue)" />
              <h1 className="gaming-font text-glow-blue" style={{ fontSize: '2.5rem', margin: 0 }}>NEXUS ESPORTS</h1>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '80%', lineHeight: '1.6' }}>
              The ultimate operative management system. Coordinate your squadrons, track real-time analytics, and dominate the brackets.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Right Column - Formal Login/Register */}
      <div style={{
        flex: '0 0 500px',
        maxWidth: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        background: 'var(--bg-secondary)',
        position: 'relative'
      }}>
        {/* Subtle background glow on right panel */}
        <div style={{
          position: 'absolute', top: '10%', right: '-20%', width: '400px', height: '400px',
          background: 'radial-gradient(circle, rgba(157,0,255,0.1) 0%, transparent 60%)',
          zIndex: 0
        }} />

        <motion.div 
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}
          style={{ width: '100%', maxWidth: '400px', zIndex: 1 }}
        >
          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: '600', marginBottom: '0.5rem', fontFamily: 'Inter, sans-serif' }}>
              {isLoginMode ? 'Welcome back' : 'Create an account'}
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              {isLoginMode ? 'Enter your credentials to access your dashboard.' : 'Enter your details to register for the platform.'}
            </p>
          </div>

          {error && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                background: 'rgba(255, 51, 102, 0.1)', border: '1px solid rgba(255, 51, 102, 0.3)',
                padding: '12px', borderRadius: '8px', color: 'var(--accent-red)', marginBottom: '1.5rem', fontSize: '0.9rem'
              }}>
              <AlertCircle size={18} />
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            
            {!isLoginMode && (
              <div>
                <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '500' }}>Email Address</label>
                <input 
                  type="email" name="email"
                  className="input-glass" 
                  placeholder="name@example.com" 
                  value={formData.email} onChange={handleInputChange} required={!isLoginMode}
                  style={{ background: 'rgba(0,0,0,0.5)', padding: '14px' }}
                />
              </div>
            )}

            <div>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '500' }}>Username</label>
              <input 
                type="text" name="username"
                className="input-glass" 
                placeholder="Enter Username" 
                value={formData.username} onChange={handleInputChange} required
                style={{ background: 'rgba(0,0,0,0.5)', padding: '14px' }}
              />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '500' }}>Password</label>
                {isLoginMode && (
                  <a href="#" onClick={(e) => { e.preventDefault(); alert("Forgot password flow not implemented mock."); }} style={{ fontSize: '0.8rem', color: 'var(--accent-blue)', textDecoration: 'none' }}>
                    Forgot password?
                  </a>
                )}
              </div>
              <div style={{ position: 'relative' }}>
                <input 
                  type={showPassword ? "text" : "password"} name="password"
                  className="input-glass" 
                  placeholder="••••••••" 
                  value={formData.password} onChange={handleInputChange} required
                  style={{ background: 'rgba(0,0,0,0.5)', padding: '14px', paddingRight: '45px' }}
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0'
                  }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {!isLoginMode && <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px' }}>Must be at least 6 characters.</p>}
            </div>

            {!isLoginMode && (
              <div>
                <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '500' }}>Confirm Password</label>
                <input 
                  type={showPassword ? "text" : "password"} name="confirmPassword"
                  className="input-glass" 
                  placeholder="••••••••" 
                  value={formData.confirmPassword} onChange={handleInputChange} required={!isLoginMode}
                  style={{ background: 'rgba(0,0,0,0.5)', padding: '14px', width: '100%' }}
                />
              </div>
            )}

            {isLoginMode && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '0.5rem' }}>
                <input 
                  type="checkbox" id="rememberMe" name="rememberMe"
                  checked={formData.rememberMe} onChange={handleInputChange}
                  style={{ width: '16px', height: '16px', cursor: 'pointer', accentColor: 'var(--accent-purple)' }}
                />
                <label htmlFor="rememberMe" style={{ fontSize: '0.85rem', color: 'var(--text-muted)', cursor: 'pointer' }}>Remember me for 30 days</label>
              </div>
            )}

            <button type="submit" className="btn-electric" style={{ background: isSignUploading ? 'var(--bg-primary)' : 'var(--electric-gradient)', padding: '14px', marginTop: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', opacity: isSignUploading ? 0.7 : 1 }} disabled={isSignUploading}>
              {isSignUploading ? (
                <>
                  <Loader2 className="animate-spin" size={18} style={{ animation: 'spin 1.5s linear infinite' }} /> 
                  {isLoginMode ? 'AUTHENTICATING...' : 'CREATING ACCOUNT...'}
                </>
              ) : (
                <>
                  {isLoginMode ? 'SIGN IN' : 'CREATE ACCOUNT'}
                  <ShieldCheck size={18} />
                </>
              )}
            </button>
          </form>

          {/* Social Auth Divider */}
          <div style={{ display: 'flex', alignItems: 'center', margin: '2rem 0' }}>
            <div style={{ flex: 1, height: '1px', background: 'var(--glass-border)' }}></div>
            <span style={{ padding: '0 1rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>OR CONTINUE WITH</span>
            <div style={{ flex: 1, height: '1px', background: 'var(--glass-border)' }}></div>
          </div>

          {/* Social Auth Buttons */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <button className="btn-outline" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', padding: '12px' }}>
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
              Discord
            </button>
            <button className="btn-outline" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', padding: '12px' }}>
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2H3v16h5v4l4-4h5l4-4V2z"></path><path d="M11 11V7"></path><path d="M16 11V7"></path></svg>
              Twitch
            </button>
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            {isLoginMode ? "Don't have an account? " : "Already have an account? "}
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); setIsLoginMode(!isLoginMode); setError(''); }} 
              style={{ color: 'var(--accent-purple)', fontWeight: '600', textDecoration: 'none' }}
            >
              {isLoginMode ? 'Sign up' : 'Log in'}
            </a>
          </div>

        </motion.div>
      </div>

    </div>
  );
};

export default Login;

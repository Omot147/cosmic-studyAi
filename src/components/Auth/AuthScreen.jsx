import React, { useState } from 'react';
import { Mail, Lock, User, Sparkles, BookOpen, GraduationCap, ChevronRight } from 'lucide-react';

export default function AuthScreen({ onLoginSuccess }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [signInData, setSignInData] = useState({ email: '', password: '' });
  const [signUpData, setSignUpData] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignInChange = (e) => {
    setSignInData({ ...signInData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSignUpChange = (e) => {
    setSignUpData({ ...signUpData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSignInSubmit = (e) => {
    e.preventDefault();
    if (!signInData.email || !signInData.password) {
      setError('Please fill in all credentials.');
      return;
    }
    
    setLoading(true);
    // Simulate API request delay
    setTimeout(() => {
      setLoading(false);
      // Auto-extract username from email if not specified
      const mockUsername = signInData.email.split('@')[0];
      const capitalizedUser = mockUsername.charAt(0).toUpperCase() + mockUsername.slice(1);
      onLoginSuccess({
        username: capitalizedUser,
        email: signInData.email,
        xp: 150, // Starting XP
        joinedDate: "May 2026"
      });
    }, 1200);
  };

  const handleSignUpSubmit = (e) => {
    e.preventDefault();
    const { username, email, password, confirmPassword } = signUpData;
    
    if (!username || !email || !password || !confirmPassword) {
      setError('All fields are required.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess({
        username: username,
        email: email,
        xp: 200, // Bonus starting XP for signing up
        joinedDate: "May 2026"
      });
    }, 1200);
  };

  return (
    <div className="auth-container">
      <div className={`auth-card glass-panel ${isSignUp ? 'right-panel-active' : ''}`}>
        
        {/* Sign Up Form Container */}
        <div className="form-container sign-up-container">
          <form className="auth-form" onSubmit={handleSignUpSubmit}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <GraduationCap size={32} className="medal-gold" />
              <h1 style={{ fontSize: '2rem', fontWeight: '800', tracking: '-0.05em' }}>Create Account</h1>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '20px' }}>
              Begin your cosmic study journey today
            </p>

            <div className="auth-input-group">
              <input
                type="text"
                name="username"
                placeholder="Study Username"
                className="auth-input"
                value={signUpData.username}
                onChange={handleSignUpChange}
                disabled={loading}
              />
              <User size={18} className="auth-input-icon" />
            </div>

            <div className="auth-input-group">
              <input
                type="email"
                name="email"
                placeholder="Study Email"
                className="auth-input"
                value={signUpData.email}
                onChange={handleSignUpChange}
                disabled={loading}
              />
              <Mail size={18} className="auth-input-icon" />
            </div>

            <div className="auth-input-group">
              <input
                type="password"
                name="password"
                placeholder="Password"
                className="auth-input"
                value={signUpData.password}
                onChange={handleSignUpChange}
                disabled={loading}
              />
              <Lock size={18} className="auth-input-icon" />
            </div>

            <div className="auth-input-group" style={{ marginBottom: '20px' }}>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                className="auth-input"
                value={signUpData.confirmPassword}
                onChange={handleSignUpChange}
                disabled={loading}
              />
              <Lock size={18} className="auth-input-icon" />
            </div>

            {error && !isSignUp ? null : error && (
              <p style={{ color: 'var(--neon-rose)', fontSize: '0.85rem', marginBottom: '15px', fontWeight: '500' }}>
                {error}
              </p>
            )}

            <button type="submit" className="btn-glow" disabled={loading}>
              {loading ? "Synthesizing..." : "Sign Up"}
              <Sparkles size={16} />
            </button>
          </form>
        </div>

        {/* Sign In Form Container */}
        <div className="form-container sign-in-container">
          <form className="auth-form" onSubmit={handleSignInSubmit}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <GraduationCap size={32} className="medal-gold" />
              <h1 style={{ fontSize: '2rem', fontWeight: '800', tracking: '-0.05em' }}>Welcome Back</h1>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '25px' }}>
              Access your personalized AetherMind portal
            </p>

            <div className="auth-input-group">
              <input
                type="email"
                name="email"
                placeholder="Enter Study Email"
                className="auth-input"
                value={signInData.email}
                onChange={handleSignInChange}
                disabled={loading}
              />
              <Mail size={18} className="auth-input-icon" />
            </div>

            <div className="auth-input-group" style={{ marginBottom: '25px' }}>
              <input
                type="password"
                name="password"
                placeholder="Enter Password"
                className="auth-input"
                value={signInData.password}
                onChange={handleSignInChange}
                disabled={loading}
              />
              <Lock size={18} className="auth-input-icon" />
            </div>

            {error && isSignUp ? null : error && (
              <p style={{ color: 'var(--neon-rose)', fontSize: '0.85rem', marginBottom: '15px', fontWeight: '500' }}>
                {error}
              </p>
            )}

            <button type="submit" className="btn-glow" disabled={loading}>
              {loading ? "Accessing Portal..." : "Log In"}
              <ChevronRight size={16} />
            </button>
          </form>
        </div>

        {/* Sliding Overlay Container */}
        <div className="overlay-container">
          <div className="overlay">
            
            {/* Sliding Overlay Left (Invites to Login when SignUp is open) */}
            <div className="overlay-panel overlay-left">
              <BookOpen size={48} style={{ marginBottom: '15px', filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.4))' }} />
              <h2 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '10px' }}>Already a Scholar?</h2>
              <p style={{ fontSize: '0.9rem', marginBottom: '25px', opacity: 0.9, lineHeight: '1.4' }}>
                Slide back to your workspace and resume your interactive study sessions!
              </p>
              <button 
                type="button" 
                className="btn-glow-outline" 
                onClick={() => { setIsSignUp(false); setError(''); }}
                disabled={loading}
              >
                Log In
              </button>
            </div>

            {/* Sliding Overlay Right (Invites to Signup when Login is open) */}
            <div className="overlay-panel overlay-right">
              <GraduationCap size={48} style={{ marginBottom: '15px', filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.4))' }} />
              <h2 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '10px' }}>New to AetherMind?</h2>
              <p style={{ fontSize: '0.9rem', marginBottom: '25px', opacity: 0.9, lineHeight: '1.4' }}>
                Sign up to upload study materials, unlock instant AI-powered quizzes, and claim your place on the global scoreboard!
              </p>
              <button 
                type="button" 
                className="btn-glow-outline" 
                onClick={() => { setIsSignUp(true); setError(''); }}
                disabled={loading}
              >
                Sign Up
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

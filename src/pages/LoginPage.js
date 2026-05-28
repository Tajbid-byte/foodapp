import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './AuthPages.css';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { dispatch, showToast } = useApp();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) { setError('Please fill in all fields'); return; }
    setLoading(true);
    setTimeout(() => {
      // Simulate auth
      const user = { id: 1, name: email.split('@')[0].replace(/[^a-zA-Z]/g,' ').trim() || 'User', email, avatar: null };
      dispatch({ type: 'SET_USER', payload: user });
      showToast(`Welcome back, ${user.name}!`, 'success');
      navigate('/');
      setLoading(false);
    }, 1200);
  };

  const demoLogin = () => {
    setEmail('demo@feasthub.com');
    setPassword('demo1234');
    setTimeout(() => {
      const user = { id: 1, name: 'Demo User', email: 'demo@feasthub.com' };
      dispatch({ type: 'SET_USER', payload: user });
      showToast('Welcome back, Demo User!', 'success');
      navigate('/');
    }, 500);
  };

  return (
    <div className="auth-page page">
      <div className="auth-container">
        <div className="auth-visual">
          <div className="auth-visual-content">
            <div className="auth-logo">🔥 FeastHub</div>
            <h2>Great Food, Fast Delivery</h2>
            <p>Order from 50+ premium restaurants</p>
            <div className="auth-food-imgs">
              {['https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop',
                'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=200&h=200&fit=crop',
                'https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=200&h=200&fit=crop'].map((src, i) => (
                <div key={i} className="auth-food-img" style={{ animationDelay: `${i * 0.5}s` }}>
                  <img src={src} alt="" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="auth-form-wrap">
          <div className="auth-form animate-fadeInUp">
            <h1>Welcome Back</h1>
            <p className="auth-sub">Sign in to your FeastHub account</p>

            {error && <div className="auth-error">{error}</div>}

            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label>Email Address</label>
                <div className="input-icon-wrap">
                  <Mail size={18} className="input-icon" />
                  <input type="email" className="input-field" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" style={{ paddingLeft: 44 }} />
                </div>
              </div>
              <div className="form-group">
                <div className="label-row"><label>Password</label><Link to="#" className="forgot-link">Forgot Password?</Link></div>
                <div className="input-icon-wrap">
                  <Lock size={18} className="input-icon" />
                  <input type={showPass ? 'text' : 'password'} className="input-field" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" style={{ paddingLeft: 44, paddingRight: 44 }} />
                  <button type="button" className="input-icon-right" onClick={() => setShowPass(!showPass)}>
                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              <button type="submit" className="btn-primary auth-btn" disabled={loading}>
                <span>{loading ? '⏳ Signing in...' : <>Sign In <ArrowRight size={16} /></>}</span>
              </button>
            </form>

            <div className="auth-divider"><span>or</span></div>

            <button className="demo-btn" onClick={demoLogin}>
              🎯 Try Demo Account
            </button>

            <div className="auth-socials">
              {[['🌐', 'Continue with Google'], ['🍎', 'Continue with Apple']].map(([icon, label]) => (
                <button key={label} className="social-btn" onClick={demoLogin}>{icon} {label}</button>
              ))}
            </div>

            <p className="auth-switch">Don't have an account? <Link to="/register">Sign Up Free</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}

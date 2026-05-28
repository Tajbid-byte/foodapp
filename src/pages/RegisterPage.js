import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, Phone, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './AuthPages.css';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [agreed, setAgreed] = useState(false);
  const { dispatch, showToast } = useApp();
  const navigate = useNavigate();

  const update = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');
    if (!form.name || !form.email || !form.password) { setError('Please fill in all required fields'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    if (form.password !== form.confirm) { setError('Passwords do not match'); return; }
    if (!agreed) { setError('Please agree to the Terms of Service'); return; }
    setLoading(true);
    setTimeout(() => {
      const user = { id: Date.now(), name: form.name, email: form.email, phone: form.phone };
      dispatch({ type: 'SET_USER', payload: user });
      showToast(`Welcome to FeastHub, ${form.name}!`, 'success');
      navigate('/');
    }, 1200);
  };

  const strength = form.password.length === 0 ? 0 : form.password.length < 6 ? 1 : form.password.length < 10 ? 2 : 3;
  const strengthLabels = ['', 'Weak', 'Good', 'Strong'];
  const strengthColors = ['', '#ff4444', '#FFB300', 'var(--green)'];

  return (
    <div className="auth-page page">
      <div className="auth-container">
        <div className="auth-visual">
          <div className="auth-visual-content">
            <div className="auth-logo">🔥 FeastHub</div>
            <h2>Join 50,000+ Food Lovers</h2>
            <p>Create your account and start ordering</p>
            <div className="auth-perks">
              {['🎁 20% off your first order', '⚡ Free delivery for 30 days', '🌟 Earn reward points', '📱 Order tracking in real-time'].map(p => (
                <div key={p} className="auth-perk">{p}</div>
              ))}
            </div>
          </div>
        </div>

        <div className="auth-form-wrap">
          <div className="auth-form animate-fadeInUp">
            <h1>Create Account</h1>
            <p className="auth-sub">Join FeastHub — it's free!</p>

            {error && <div className="auth-error">{error}</div>}

            <form onSubmit={handleRegister}>
              <div className="form-grid-2">
                <div className="form-group">
                  <label>Full Name *</label>
                  <div className="input-icon-wrap">
                    <User size={18} className="input-icon" />
                    <input className="input-field" value={form.name} onChange={update('name')} placeholder="John Doe" style={{ paddingLeft: 44 }} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <div className="input-icon-wrap">
                    <Phone size={18} className="input-icon" />
                    <input className="input-field" value={form.phone} onChange={update('phone')} placeholder="+1 555 123 4567" style={{ paddingLeft: 44 }} />
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label>Email Address *</label>
                <div className="input-icon-wrap">
                  <Mail size={18} className="input-icon" />
                  <input type="email" className="input-field" value={form.email} onChange={update('email')} placeholder="you@example.com" style={{ paddingLeft: 44 }} />
                </div>
              </div>
              <div className="form-group">
                <label>Password *</label>
                <div className="input-icon-wrap">
                  <Lock size={18} className="input-icon" />
                  <input type={showPass ? 'text' : 'password'} className="input-field" value={form.password} onChange={update('password')} placeholder="Min. 6 characters" style={{ paddingLeft: 44, paddingRight: 44 }} />
                  <button type="button" className="input-icon-right" onClick={() => setShowPass(!showPass)}>
                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {form.password && (
                  <div className="password-strength">
                    <div className="strength-bars">
                      {[1,2,3].map(i => <div key={i} className="strength-bar" style={{ background: i <= strength ? strengthColors[strength] : 'var(--border)' }} />)}
                    </div>
                    <span style={{ color: strengthColors[strength], fontSize: 12 }}>{strengthLabels[strength]}</span>
                  </div>
                )}
              </div>
              <div className="form-group">
                <label>Confirm Password *</label>
                <div className="input-icon-wrap">
                  <Lock size={18} className="input-icon" />
                  <input type="password" className="input-field" value={form.confirm} onChange={update('confirm')} placeholder="Repeat password" style={{ paddingLeft: 44 }} />
                </div>
              </div>
              <label className="checkbox-label">
                <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} />
                <span>I agree to the <Link to="#">Terms of Service</Link> and <Link to="#">Privacy Policy</Link></span>
              </label>
              <button type="submit" className="btn-primary auth-btn" disabled={loading}>
                <span>{loading ? '⏳ Creating account...' : <>Create Account <ArrowRight size={16} /></>}</span>
              </button>
            </form>

            <p className="auth-switch">Already have an account? <Link to="/login">Sign In</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}

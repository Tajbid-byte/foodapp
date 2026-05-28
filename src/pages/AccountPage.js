import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Plus, Trash2, Edit3, Save, Camera } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './AccountPage.css';

export default function AccountPage() {
  const { state, dispatch, showToast } = useApp();
  const [tab, setTab] = useState('profile');
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: state.user?.name || '', email: state.user?.email || '', phone: state.user?.phone || '' });
  const [newAddr, setNewAddr] = useState({ street: '', city: '', zip: '' });
  const [addingAddr, setAddingAddr] = useState(false);

  const saveProfile = () => {
    dispatch({ type: 'SET_USER', payload: { ...state.user, ...form } });
    showToast('Profile updated!', 'success');
    setEditing(false);
  };

  const addAddress = () => {
    if (!newAddr.street || !newAddr.city) return;
    dispatch({ type: 'ADD_ADDRESS', payload: { ...newAddr, name: state.user.name } });
    showToast('Address saved!', 'success');
    setNewAddr({ street: '', city: '', zip: '' });
    setAddingAddr(false);
  };

  const TABS = [
    { id: 'profile', label: '👤 Profile' },
    { id: 'addresses', label: '📍 Addresses' },
    { id: 'preferences', label: '⚙️ Preferences' },
  ];

  return (
    <div className="account-page page">
      <div className="account-container">
        <div className="account-header">
          <div className="account-avatar-big">
            <span>{state.user?.name?.charAt(0).toUpperCase()}</span>
            <button className="avatar-edit-btn"><Camera size={14} /></button>
          </div>
          <div>
            <h1>{state.user?.name}</h1>
            <p>{state.user?.email}</p>
            <div className="account-badges">
              <span className="acct-badge">🥇 Gold Member</span>
              <span className="acct-badge">⭐ 4.8 Rating</span>
              <span className="acct-badge">📦 {state.orders.length} Orders</span>
            </div>
          </div>
        </div>

        <div className="account-tabs">
          {TABS.map(t => <button key={t.id} className={`account-tab${tab === t.id ? ' active' : ''}`} onClick={() => setTab(t.id)}>{t.label}</button>)}
        </div>

        <div className="account-content">
          {tab === 'profile' && (
            <div className="tab-panel animate-fadeInUp">
              <div className="panel-header">
                <h3>Personal Information</h3>
                <button className={`edit-btn ${editing ? 'save' : ''}`} onClick={editing ? saveProfile : () => setEditing(true)}>
                  {editing ? <><Save size={16} /> Save</> : <><Edit3 size={16} /> Edit</>}
                </button>
              </div>
              <div className="profile-form">
                {[
                  { key: 'name', label: 'Full Name', icon: <User size={18} />, type: 'text' },
                  { key: 'email', label: 'Email Address', icon: <Mail size={18} />, type: 'email' },
                  { key: 'phone', label: 'Phone Number', icon: <Phone size={18} />, type: 'tel' },
                ].map(field => (
                  <div key={field.key} className="profile-field">
                    <label>{field.label}</label>
                    <div className="pf-input-wrap">
                      <span className="pf-icon">{field.icon}</span>
                      <input
                        type={field.type}
                        className="input-field"
                        value={form[field.key]}
                        onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))}
                        disabled={!editing}
                        style={{ paddingLeft: 44 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              {editing && <button className="btn-ghost cancel-btn" onClick={() => setEditing(false)}>Cancel</button>}
            </div>
          )}

          {tab === 'addresses' && (
            <div className="tab-panel animate-fadeInUp">
              <div className="panel-header">
                <h3>Saved Addresses</h3>
                <button className="edit-btn" onClick={() => setAddingAddr(true)}><Plus size={16} /> Add New</button>
              </div>
              {state.addresses.length === 0 && !addingAddr && (
                <div className="empty-tab">
                  <div style={{ fontSize: 48 }}>📍</div>
                  <p>No saved addresses yet</p>
                  <button className="btn-primary" onClick={() => setAddingAddr(true)}><span>Add Address</span></button>
                </div>
              )}
              {state.addresses.map((addr, i) => (
                <div key={i} className="address-card glass">
                  <MapPin size={20} className="addr-icon" />
                  <div className="addr-info">
                    <div className="addr-street">{addr.street}</div>
                    <div className="addr-city">{addr.city}{addr.zip ? `, ${addr.zip}` : ''}</div>
                  </div>
                  {i === 0 && <span className="default-badge">Default</span>}
                </div>
              ))}
              {addingAddr && (
                <div className="add-addr-form animate-fadeInUp glass">
                  <h4>New Address</h4>
                  <div className="form-group">
                    <label>Street Address</label>
                    <input className="input-field" value={newAddr.street} onChange={e => setNewAddr(p => ({ ...p, street: e.target.value }))} placeholder="123 Main St" />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    <div className="form-group">
                      <label>City</label>
                      <input className="input-field" value={newAddr.city} onChange={e => setNewAddr(p => ({ ...p, city: e.target.value }))} placeholder="New York" />
                    </div>
                    <div className="form-group">
                      <label>ZIP</label>
                      <input className="input-field" value={newAddr.zip} onChange={e => setNewAddr(p => ({ ...p, zip: e.target.value }))} placeholder="10001" />
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <button className="btn-primary" onClick={addAddress}><span>Save Address</span></button>
                    <button className="btn-ghost" onClick={() => setAddingAddr(false)}>Cancel</button>
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === 'preferences' && (
            <div className="tab-panel animate-fadeInUp">
              <div className="panel-header"><h3>Preferences</h3></div>
              <div className="prefs-list">
                {[
                  { label: 'Order notifications', desc: 'Get updates on your order status', on: true },
                  { label: 'Promotional emails', desc: 'Receive deals and offers', on: false },
                  { label: 'SMS alerts', desc: 'Text messages for delivery', on: true },
                  { label: 'Dark mode', desc: 'Already enabled by default 🌙', on: true },
                ].map(pref => (
                  <div key={pref.label} className="pref-item glass">
                    <div>
                      <div className="pref-label">{pref.label}</div>
                      <div className="pref-desc">{pref.desc}</div>
                    </div>
                    <div className={`toggle${pref.on ? ' on' : ''}`} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

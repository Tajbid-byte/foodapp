import React from 'react';
import { CheckCircle, ShoppingCart, Heart, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Toast() {
  const { state } = useApp();
  if (!state.toast) return null;
  const { msg, type } = state.toast;
  const icons = { success: <CheckCircle size={18} />, cart: <ShoppingCart size={18} />, wishlist: <Heart size={18} />, default: <Info size={18} /> };
  const icon = icons[type] || icons.default;
  return (
    <div className="toast-container">
      <div className={`toast ${type === 'success' ? 'success' : ''}`}>
        <span style={{ color: type === 'success' ? 'var(--green)' : 'var(--primary)' }}>{icon}</span>
        <span style={{ fontSize: 14, fontWeight: 500 }}>{msg}</span>
      </div>
    </div>
  );
}

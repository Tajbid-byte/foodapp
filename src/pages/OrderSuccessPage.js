import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle, MapPin, Clock, Package, ArrowRight } from 'lucide-react';
import './OrderSuccessPage.css';

const STATUSES = ['Order Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'];

export default function OrderSuccessPage() {
  const { state } = useLocation();
  const order = state?.order;
  const [statusIdx, setStatusIdx] = useState(0);

  useEffect(() => {
    const intervals = [2000, 5000, 10000];
    const timers = intervals.map((delay, i) => setTimeout(() => setStatusIdx(i + 1), delay));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="success-page page">
      <div className="success-container">
        {/* Celebration */}
        <div className="success-hero">
          <div className="success-checkmark animate-bounceIn">
            <CheckCircle size={60} />
          </div>
          <h1 className="success-title">Order Placed! 🎉</h1>
          <p className="success-sub">Your food is being prepared with love</p>
          {order && <div className="order-id">Order ID: <strong>{order.id}</strong></div>}
        </div>

        {/* Live Tracker */}
        <div className="tracker-card glass">
          <h3>Live Order Tracking</h3>
          <div className="tracker-steps">
            {STATUSES.map((status, i) => (
              <div key={status} className={`tracker-step${i <= statusIdx ? ' active' : ''}${i === statusIdx ? ' current' : ''}`}>
                <div className="tracker-circle">
                  {i < statusIdx ? '✓' : i === statusIdx ? <span className="tracker-pulse" /> : i + 1}
                </div>
                <div className="tracker-label">{status}</div>
                {i < STATUSES.length - 1 && <div className={`tracker-line${i < statusIdx ? ' done' : ''}`} />}
              </div>
            ))}
          </div>
          <div className="eta-badge">
            <Clock size={18} />
            <span>Estimated delivery: <strong>{order?.delivery?.desc || '25-35 min'}</strong></span>
          </div>
        </div>

        {/* Order Details */}
        {order && (
          <div className="order-details-card glass">
            <h3>Order Details</h3>
            <div className="detail-rows">
              <div className="detail-row"><Package size={16} /> <span>{order.items?.length} item(s)</span></div>
              <div className="detail-row"><MapPin size={16} /> <span>{order.address?.street}, {order.address?.city}</span></div>
              <div className="detail-row">💳 <span>{order.paymentMethod?.toUpperCase()}</span></div>
              <div className="detail-row total-row">💰 <span>Total: <strong>${order.total?.toFixed(2)}</strong></span></div>
            </div>
            <div className="order-items-preview">
              {order.items?.map(item => (
                <div key={item.id} className="order-item-preview">
                  <img src={item.image} alt={item.name} />
                  <div><div>{item.name}</div><div className="item-qty-label">x{item.qty} · ${(item.price * item.qty).toFixed(2)}</div></div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="success-actions">
          <Link to="/orders" className="btn-primary"><span>Track All Orders <ArrowRight size={16} /></span></Link>
          <Link to="/menu" className="btn-ghost">Order More Food</Link>
        </div>
      </div>
    </div>
  );
}

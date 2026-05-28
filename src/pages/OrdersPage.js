import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Clock, CheckCircle, Truck, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './OrdersPage.css';

const STATUS_CONFIG = {
  confirmed: { label: 'Confirmed', color: 'var(--accent)', icon: <CheckCircle size={16} /> },
  preparing: { label: 'Preparing', color: 'var(--primary)', icon: <Clock size={16} /> },
  delivering: { label: 'Out for Delivery', color: '#7C4DFF', icon: <Truck size={16} /> },
  delivered: { label: 'Delivered', color: 'var(--green)', icon: <CheckCircle size={16} /> },
};

export default function OrdersPage() {
  const { state, showToast } = useApp();
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? state.orders : state.orders.filter(o => o.status === filter);

  const reorder = (order) => {
    showToast('Items added to cart!', 'cart');
  };

  if (state.orders.length === 0) return (
    <div className="orders-page page">
      <div className="orders-container">
        <h1 className="orders-title">My Orders</h1>
        <div className="empty-orders">
          <div style={{ fontSize: 64 }}>📦</div>
          <h3>No orders yet</h3>
          <p>Your order history will appear here</p>
          <Link to="/menu" className="btn-primary"><span>Browse Menu</span></Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="orders-page page">
      <div className="orders-container">
        <h1 className="orders-title">My Orders <span>({state.orders.length})</span></h1>

        <div className="order-filters">
          {['all', 'confirmed', 'delivering', 'delivered'].map(f => (
            <button key={f} className={`order-filter-btn${filter === f ? ' active' : ''}`} onClick={() => setFilter(f)}>
              {f === 'all' ? 'All Orders' : STATUS_CONFIG[f]?.label || f}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-orders"><p>No orders in this category</p></div>
        ) : (
          <div className="orders-list">
            {filtered.map(order => {
              const cfg = STATUS_CONFIG[order.status] || STATUS_CONFIG.confirmed;
              return (
                <div key={order.id} className="order-card glass">
                  <div className="order-card-header">
                    <div>
                      <div className="order-id-text">Order #{order.id}</div>
                      <div className="order-date">{new Date(order.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</div>
                    </div>
                    <div className="order-status-badge" style={{ background: cfg.color + '22', color: cfg.color, border: `1px solid ${cfg.color}44` }}>
                      {cfg.icon} {cfg.label}
                    </div>
                  </div>

                  <div className="order-items-row">
                    {order.items?.slice(0, 4).map(item => (
                      <div key={item.id} className="order-thumb-wrap">
                        <img src={item.image} alt={item.name} className="order-thumb" />
                        {item.qty > 1 && <span className="thumb-qty">x{item.qty}</span>}
                      </div>
                    ))}
                    {order.items?.length > 4 && <div className="more-items">+{order.items.length - 4}</div>}
                    <div className="order-item-names">
                      {order.items?.slice(0, 2).map(i => i.name).join(', ')}
                      {order.items?.length > 2 ? ` +${order.items.length - 2} more` : ''}
                    </div>
                  </div>

                  <div className="order-card-footer">
                    <div className="order-meta">
                      <span><Package size={14} /> {order.items?.length} item(s)</span>
                      <span>💰 Total: <strong>${order.total?.toFixed(2)}</strong></span>
                      <span><Truck size={14} /> {order.delivery?.label || 'Standard'}</span>
                    </div>
                    <div className="order-actions">
                      {order.status === 'delivered' && (
                        <button className="order-action-btn rate" onClick={() => showToast('Thanks for rating!', 'success')}>
                          <Star size={14} /> Rate Order
                        </button>
                      )}
                      <button className="order-action-btn reorder" onClick={() => reorder(order)}>
                        🔄 Reorder
                      </button>
                    </div>
                  </div>

                  {order.status !== 'delivered' && (
                    <div className="order-progress">
                      {['Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'].map((s, i) => {
                        const statusOrder = { confirmed: 0, preparing: 1, delivering: 2, delivered: 3 };
                        const current = statusOrder[order.status] || 0;
                        return (
                          <React.Fragment key={s}>
                            <div className={`op-step${i <= current ? ' done' : ''}`}>
                              <div className="op-dot" />
                              <span>{s}</span>
                            </div>
                            {i < 3 && <div className={`op-line${i < current ? ' done' : ''}`} />}
                          </React.Fragment>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

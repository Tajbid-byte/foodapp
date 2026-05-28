import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingCart, ArrowRight, Tag } from 'lucide-react';
import { useApp, FOODS } from '../context/AppContext';
import FoodCard from '../components/FoodCard';
import './CartPage.css';

const PROMOS = { 'FEAST20': 0.20, 'FIRST10': 0.10, 'SAVE5': 0.05 };

export default function CartPage() {
  const { state, dispatch, cartTotal, showToast } = useApp();
  const navigate = useNavigate();
  const [promoCode, setPromoCode] = React.useState('');
  const [appliedPromo, setAppliedPromo] = React.useState(null);
  const [promoError, setPromoError] = React.useState('');

  const applyPromo = () => {
    const discount = PROMOS[promoCode.toUpperCase()];
    if (discount) { setAppliedPromo({ code: promoCode.toUpperCase(), discount }); setPromoError(''); showToast(`Promo applied! ${discount * 100}% off`, 'success'); }
    else { setPromoError('Invalid code. Try FEAST20, FIRST10, or SAVE5'); }
  };

  const delivery = cartTotal > 30 ? 0 : 2.99;
  const discount = appliedPromo ? cartTotal * appliedPromo.discount : 0;
  const tax = (cartTotal - discount) * 0.08;
  const total = cartTotal - discount + delivery + tax;

  const suggested = FOODS.filter(f => !state.cart.some(c => c.id === f.id) && f.tags?.includes('Bestseller')).slice(0, 4);

  if (state.cart.length === 0) return (
    <div className="cart-page page">
      <div className="empty-cart">
        <div className="empty-cart-icon"><ShoppingCart size={64} /></div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet</p>
        <Link to="/menu" className="btn-primary"><span>Browse Menu</span></Link>
        {suggested.length > 0 && (
          <div className="suggested">
            <h3>You Might Like</h3>
            <div className="foods-grid">{suggested.map(f => <FoodCard key={f.id} item={f} />)}</div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="cart-page page">
      <div className="cart-container">
        <h1 className="cart-title">🛒 Your Cart <span>({state.cart.reduce((s,i)=>s+i.qty,0)} items)</span></h1>
        <div className="cart-grid">
          {/* Items */}
          <div className="cart-items">
            {state.cart.map(item => (
              <div key={item.id} className="cart-item glass">
                <Link to={`/menu/${item.id}`} className="cart-item-img">
                  <img src={item.image} alt={item.name} />
                </Link>
                <div className="cart-item-info">
                  <div className="cart-item-category">{item.category}</div>
                  <Link to={`/menu/${item.id}`} className="cart-item-name">{item.name}</Link>
                  <div className="cart-item-restaurant">🏪 {item.restaurant}</div>
                </div>
                <div className="cart-item-controls">
                  <div className="cart-qty">
                    <button onClick={() => dispatch({ type: 'UPDATE_QTY', payload: { id: item.id, qty: item.qty - 1 } })}><Minus size={14} /></button>
                    <span>{item.qty}</span>
                    <button onClick={() => dispatch({ type: 'UPDATE_QTY', payload: { id: item.id, qty: item.qty + 1 } })}><Plus size={14} /></button>
                  </div>
                  <div className="cart-item-price">${(item.price * item.qty).toFixed(2)}</div>
                  <button className="cart-remove" onClick={() => { dispatch({ type: 'REMOVE_FROM_CART', payload: item.id }); showToast('Item removed', 'default'); }}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
            <div className="cart-clear-row">
              <button className="clear-cart-btn" onClick={() => dispatch({ type: 'CLEAR_CART' })}>Clear All Items</button>
            </div>
          </div>

          {/* Summary */}
          <div className="cart-summary">
            <div className="summary-card glass">
              <h3>Order Summary</h3>

              {/* Promo */}
              <div className="promo-section">
                <div className="promo-input-wrap">
                  <Tag size={16} />
                  <input
                    value={promoCode}
                    onChange={e => setPromoCode(e.target.value)}
                    placeholder="Promo code..."
                    className="promo-input"
                    onKeyDown={e => e.key === 'Enter' && applyPromo()}
                  />
                  <button className="promo-apply-btn" onClick={applyPromo}>Apply</button>
                </div>
                {promoError && <div className="promo-error">{promoError}</div>}
                {appliedPromo && <div className="promo-success">✅ {appliedPromo.code} — {appliedPromo.discount*100}% off applied!</div>}
                <div className="promo-hint">Try: FEAST20, FIRST10, SAVE5</div>
              </div>

              <div className="summary-rows">
                <div className="summary-row"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
                {appliedPromo && <div className="summary-row discount"><span>Discount ({appliedPromo.code})</span><span>-${discount.toFixed(2)}</span></div>}
                <div className="summary-row"><span>Delivery {cartTotal > 30 && <span className="free-label">FREE</span>}</span><span>{delivery === 0 ? '🟢 Free' : `$${delivery.toFixed(2)}`}</span></div>
                <div className="summary-row"><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
                <div className="summary-row total"><span>Total</span><span>${total.toFixed(2)}</span></div>
              </div>

              {cartTotal < 30 && <div className="free-delivery-bar">Add ${(30 - cartTotal).toFixed(2)} more for free delivery!</div>}

              <button className="btn-primary checkout-btn" onClick={() => navigate('/checkout')}>
                <span>Proceed to Checkout <ArrowRight size={16} /></span>
              </button>
              <Link to="/menu" className="continue-shopping">← Continue Shopping</Link>
            </div>

            <div className="cart-badges">
              <div className="trust-badge">🔒 Secure Payment</div>
              <div className="trust-badge">⚡ Fast Delivery</div>
              <div className="trust-badge">↩️ Easy Returns</div>
            </div>
          </div>
        </div>

        {/* Suggested */}
        {suggested.length > 0 && (
          <div className="cart-suggested">
            <h3>Add to Your Order</h3>
            <div className="foods-grid">{suggested.map(f => <FoodCard key={f.id} item={f} />)}</div>
          </div>
        )}
      </div>
    </div>
  );
}

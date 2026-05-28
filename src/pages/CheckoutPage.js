import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, CreditCard, CheckCircle, ChevronRight, Plus, Lock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './CheckoutPage.css';

const STEPS = ['Address', 'Delivery', 'Payment', 'Review'];
const DELIVERY_OPTIONS = [
  { id: 'standard', label: 'Standard Delivery', desc: '30-45 min', price: 2.99, icon: '🚗' },
  { id: 'express', label: 'Express Delivery', desc: '15-25 min', price: 5.99, icon: '⚡' },
  { id: 'scheduled', label: 'Schedule for Later', desc: 'Pick your time', price: 0.99, icon: '📅' },
];
const PAYMENT_METHODS = [
  { id: 'card', label: 'Credit/Debit Card', icon: '💳' },
  { id: 'paypal', label: 'PayPal', icon: '🅿️' },
  { id: 'apple', label: 'Apple Pay', icon: '🍎' },
  { id: 'google', label: 'Google Pay', icon: '📱' },
  { id: 'cod', label: 'Cash on Delivery', icon: '💵' },
];

export default function CheckoutPage() {
  const { state, dispatch, cartTotal, showToast } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [address, setAddress] = useState({ name: state.user?.name || '', phone: '', street: '', city: '', zip: '', instructions: '' });
  const [delivery, setDelivery] = useState('standard');
  const [payment, setPayment] = useState('card');
  const [card, setCard] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [placing, setPlacing] = useState(false);

  const deliveryOpt = DELIVERY_OPTIONS.find(d => d.id === delivery);
  const tax = cartTotal * 0.08;
  const total = cartTotal + deliveryOpt.price + tax;

  const placeOrder = () => {
    setPlacing(true);
    setTimeout(() => {
      const order = {
        id: 'ORD-' + Date.now(),
        items: state.cart,
        total,
        address,
        delivery: deliveryOpt,
        paymentMethod: payment,
        status: 'confirmed',
        date: new Date().toISOString(),
        estimatedTime: deliveryOpt.desc,
      };
      dispatch({ type: 'ADD_ORDER', payload: order });
      showToast('Order placed successfully!', 'success');
      navigate('/order-success', { state: { order } });
    }, 2000);
  };

  const formatCard = (val) => val.replace(/\D/g,'').replace(/(\d{4})/g,'$1 ').trim().slice(0,19);
  const formatExpiry = (val) => val.replace(/\D/g,'').replace(/(\d{2})(\d)/,'$1/$2').slice(0,5);

  return (
    <div className="checkout-page page">
      <div className="checkout-container">
        {/* Steps */}
        <div className="checkout-steps">
          {STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <div className={`step-item${i === step ? ' active' : ''}${i < step ? ' done' : ''}`}>
                <div className="step-circle">
                  {i < step ? <CheckCircle size={18} /> : <span>{i + 1}</span>}
                </div>
                <span className="step-label">{s}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`step-line${i < step ? ' done' : ''}`} />}
            </React.Fragment>
          ))}
        </div>

        <div className="checkout-grid">
          {/* Left: Form */}
          <div className="checkout-form">
            {/* STEP 0: Address */}
            {step === 0 && (
              <div className="form-section animate-fadeInUp">
                <div className="form-header"><MapPin size={22} className="form-icon" /><h2>Delivery Address</h2></div>
                {state.addresses.length > 0 && (
                  <div className="saved-addresses">
                    <h4>Saved Addresses</h4>
                    {state.addresses.map((a, i) => (
                      <button key={i} className="saved-addr-btn" onClick={() => setAddress(a)}>
                        <MapPin size={16} /> {a.street}, {a.city}
                      </button>
                    ))}
                  </div>
                )}
                <div className="form-grid">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input className="input-field" value={address.name} onChange={e => setAddress(p => ({...p, name: e.target.value}))} placeholder="John Doe" />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input className="input-field" value={address.phone} onChange={e => setAddress(p => ({...p, phone: e.target.value}))} placeholder="+1 555 123 4567" />
                  </div>
                  <div className="form-group full">
                    <label>Street Address</label>
                    <input className="input-field" value={address.street} onChange={e => setAddress(p => ({...p, street: e.target.value}))} placeholder="123 Main Street, Apt 4B" />
                  </div>
                  <div className="form-group">
                    <label>City</label>
                    <input className="input-field" value={address.city} onChange={e => setAddress(p => ({...p, city: e.target.value}))} placeholder="New York" />
                  </div>
                  <div className="form-group">
                    <label>ZIP Code</label>
                    <input className="input-field" value={address.zip} onChange={e => setAddress(p => ({...p, zip: e.target.value}))} placeholder="10001" />
                  </div>
                  <div className="form-group full">
                    <label>Delivery Instructions (optional)</label>
                    <input className="input-field" value={address.instructions} onChange={e => setAddress(p => ({...p, instructions: e.target.value}))} placeholder="Ring doorbell, leave at door..." />
                  </div>
                </div>
                <button className="btn-primary step-btn" disabled={!address.name || !address.street || !address.city} onClick={() => { dispatch({ type: 'ADD_ADDRESS', payload: address }); setStep(1); }}>
                  <span>Continue <ChevronRight size={16} /></span>
                </button>
              </div>
            )}

            {/* STEP 1: Delivery */}
            {step === 1 && (
              <div className="form-section animate-fadeInUp">
                <div className="form-header"><span style={{fontSize:22}}>🚚</span><h2>Delivery Method</h2></div>
                <div className="delivery-options">
                  {DELIVERY_OPTIONS.map(opt => (
                    <button key={opt.id} className={`delivery-opt${delivery === opt.id ? ' active' : ''}`} onClick={() => setDelivery(opt.id)}>
                      <span className="del-icon">{opt.icon}</span>
                      <div className="del-info">
                        <div className="del-label">{opt.label}</div>
                        <div className="del-desc">{opt.desc}</div>
                      </div>
                      <div className="del-price">${opt.price.toFixed(2)}</div>
                      <div className={`del-radio${delivery === opt.id ? ' active' : ''}`} />
                    </button>
                  ))}
                </div>
                <div className="step-nav">
                  <button className="btn-ghost" onClick={() => setStep(0)}>← Back</button>
                  <button className="btn-primary step-btn" onClick={() => setStep(2)}><span>Continue <ChevronRight size={16} /></span></button>
                </div>
              </div>
            )}

            {/* STEP 2: Payment */}
            {step === 2 && (
              <div className="form-section animate-fadeInUp">
                <div className="form-header"><CreditCard size={22} className="form-icon" /><h2>Payment Method</h2></div>
                <div className="payment-methods">
                  {PAYMENT_METHODS.map(pm => (
                    <button key={pm.id} className={`payment-opt${payment === pm.id ? ' active' : ''}`} onClick={() => setPayment(pm.id)}>
                      <span className="pm-icon">{pm.icon}</span>
                      <span>{pm.label}</span>
                      <div className={`del-radio${payment === pm.id ? ' active' : ''}`} />
                    </button>
                  ))}
                </div>
                {payment === 'card' && (
                  <div className="card-form animate-fadeInUp">
                    <div className="credit-card-visual">
                      <div className="ccv-chip">💳</div>
                      <div className="ccv-number">{card.number || '•••• •••• •••• ••••'}</div>
                      <div className="ccv-bottom">
                        <div>{card.name || 'YOUR NAME'}</div>
                        <div>{card.expiry || 'MM/YY'}</div>
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group full">
                        <label>Card Number</label>
                        <input className="input-field" value={card.number} onChange={e => setCard(p => ({...p, number: formatCard(e.target.value)}))} placeholder="1234 5678 9012 3456" maxLength={19} />
                      </div>
                      <div className="form-group full">
                        <label>Cardholder Name</label>
                        <input className="input-field" value={card.name} onChange={e => setCard(p => ({...p, name: e.target.value}))} placeholder="John Doe" />
                      </div>
                      <div className="form-group">
                        <label>Expiry Date</label>
                        <input className="input-field" value={card.expiry} onChange={e => setCard(p => ({...p, expiry: formatExpiry(e.target.value)}))} placeholder="MM/YY" maxLength={5} />
                      </div>
                      <div className="form-group">
                        <label>CVV</label>
                        <input className="input-field" value={card.cvv} onChange={e => setCard(p => ({...p, cvv: e.target.value.replace(/\D/,'').slice(0,4)}))} placeholder="•••" maxLength={4} type="password" />
                      </div>
                    </div>
                  </div>
                )}
                <div className="secure-note"><Lock size={14} /> Your payment information is 256-bit SSL encrypted</div>
                <div className="step-nav">
                  <button className="btn-ghost" onClick={() => setStep(1)}>← Back</button>
                  <button className="btn-primary step-btn" onClick={() => setStep(3)}><span>Review Order <ChevronRight size={16} /></span></button>
                </div>
              </div>
            )}

            {/* STEP 3: Review */}
            {step === 3 && (
              <div className="form-section animate-fadeInUp">
                <div className="form-header"><CheckCircle size={22} className="form-icon" /><h2>Review Your Order</h2></div>
                <div className="review-section">
                  <h4>Items ({state.cart.length})</h4>
                  {state.cart.map(item => (
                    <div key={item.id} className="review-item">
                      <img src={item.image} alt={item.name} className="review-img" />
                      <div className="review-item-info"><div className="review-name">{item.name}</div><div className="review-qty">x{item.qty}</div></div>
                      <div className="review-price">${(item.price * item.qty).toFixed(2)}</div>
                    </div>
                  ))}
                </div>
                <div className="review-section">
                  <h4>Delivery to</h4>
                  <div className="review-detail"><MapPin size={16} /> {address.street}, {address.city}, {address.zip}</div>
                  <div className="review-detail">📞 {address.phone}</div>
                  {address.instructions && <div className="review-detail">📝 {address.instructions}</div>}
                </div>
                <div className="review-section">
                  <h4>Payment</h4>
                  <div className="review-detail">{PAYMENT_METHODS.find(p => p.id === payment)?.icon} {PAYMENT_METHODS.find(p => p.id === payment)?.label}</div>
                </div>
                <div className="step-nav">
                  <button className="btn-ghost" onClick={() => setStep(2)}>← Back</button>
                  <button className="btn-primary step-btn place-btn" onClick={placeOrder} disabled={placing}>
                    <span>{placing ? '⏳ Placing Order...' : `✅ Place Order — $${total.toFixed(2)}`}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right: Summary */}
          <div className="checkout-summary">
            <div className="summary-widget glass">
              <h3>Order Summary</h3>
              <div className="summary-items">
                {state.cart.map(item => (
                  <div key={item.id} className="sum-item">
                    <img src={item.image} alt={item.name} />
                    <div><div className="sum-name">{item.name}</div><div className="sum-qty">x{item.qty}</div></div>
                    <div className="sum-price">${(item.price * item.qty).toFixed(2)}</div>
                  </div>
                ))}
              </div>
              <div className="summary-rows">
                <div className="summary-row"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
                <div className="summary-row"><span>Delivery</span><span>${deliveryOpt.price.toFixed(2)}</span></div>
                <div className="summary-row"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
                <div className="summary-row total"><span>Total</span><span>${total.toFixed(2)}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

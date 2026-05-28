import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Heart, Star, Clock, ArrowLeft, Plus, Minus, ShoppingCart, Share2, Flame } from 'lucide-react';
import { FOODS, useApp } from '../context/AppContext';
import FoodCard from '../components/FoodCard';
import './ItemDetailPage.css';

export default function ItemDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, dispatch, showToast } = useApp();
  const item = FOODS.find(f => f.id === parseInt(id));
  const [qty, setQty] = useState(1);
  const [selectedCustom, setSelectedCustom] = useState({});

  if (!item) return <div className="page" style={{ paddingTop: 100, textAlign: 'center' }}><h2>Item not found</h2><Link to="/menu">Back to Menu</Link></div>;

  const inWishlist = state.wishlist.includes(item.id);
  const cartItem = state.cart.find(i => i.id === item.id);

  const addToCart = () => {
    for (let i = 0; i < qty; i++) dispatch({ type: 'ADD_TO_CART', payload: item });
    showToast(`${qty}x ${item.name} added to cart!`, 'cart');
  };
  const toggleWishlist = () => {
    dispatch({ type: 'TOGGLE_WISHLIST', payload: item.id });
    showToast(inWishlist ? 'Removed from wishlist' : 'Added to wishlist!', 'wishlist');
  };

  const related = FOODS.filter(f => f.category === item.category && f.id !== item.id).slice(0, 4);

  const CUSTOMIZATIONS = [
    { name: 'Size', options: ['Regular', 'Large (+$2)', 'XL (+$4)'] },
    { name: 'Add-ons', options: ['Extra Cheese (+$1)', 'Bacon (+$1.5)', 'Avocado (+$2)', 'No extras'] },
    { name: 'Spice', options: ['Mild', 'Medium', 'Hot', 'Extra Hot 🔥'] },
  ];

  return (
    <div className="item-detail page">
      <div className="detail-container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <button onClick={() => navigate(-1)}><ArrowLeft size={16} /> Back</button>
          <span>/</span>
          <Link to="/menu">Menu</Link>
          <span>/</span>
          <Link to={`/menu?cat=${item.category}`}>{item.category}</Link>
          <span>/</span>
          <span>{item.name}</span>
        </div>

        <div className="detail-grid">
          {/* Image */}
          <div className="detail-img-wrap">
            <img src={item.image} alt={item.name} className="detail-img" />
            <div className="detail-img-actions">
              <button className={`img-action-btn${inWishlist ? ' active' : ''}`} onClick={toggleWishlist}>
                <Heart size={20} fill={inWishlist ? 'currentColor' : 'none'} />
              </button>
              <button className="img-action-btn" onClick={() => { navigator.clipboard?.writeText(window.location.href); showToast('Link copied!', 'success'); }}>
                <Share2 size={20} />
              </button>
            </div>
            {item.tags?.map(tag => <span key={tag} className={`food-tag tag-${tag.toLowerCase().replace(' ', '-')}`} style={{ position: 'absolute', top: 20, left: 20 }}>{tag}</span>)}
            {item.originalPrice && (
              <div className="detail-discount">
                <Flame size={14} /> {Math.round((1 - item.price / item.originalPrice) * 100)}% OFF
              </div>
            )}
          </div>

          {/* Info */}
          <div className="detail-info">
            <div className="detail-restaurant">🏪 {item.restaurant}</div>
            <h1 className="detail-name">{item.name}</h1>
            <p className="detail-desc">{item.description}</p>

            <div className="detail-stats">
              <div className="dstat"><Star size={16} fill="var(--accent)" stroke="var(--accent)" /><span className="dstat-val">{item.rating}</span><span className="dstat-label">({item.reviews} reviews)</span></div>
              <div className="dstat"><Clock size={16} /><span className="dstat-val">{item.time} min</span><span className="dstat-label">delivery</span></div>
              <div className="dstat">🔥<span className="dstat-val">{item.calories}</span><span className="dstat-label">calories</span></div>
            </div>

            <div className="detail-price-row">
              <div>
                <span className="detail-price">${item.price.toFixed(2)}</span>
                {item.originalPrice && <span className="detail-original">${item.originalPrice.toFixed(2)}</span>}
              </div>
              <div className="category-badge">{item.category}</div>
            </div>

            {/* Customizations */}
            <div className="customizations">
              {CUSTOMIZATIONS.map(group => (
                <div key={group.name} className="custom-group">
                  <h4>{group.name}</h4>
                  <div className="custom-options">
                    {group.options.map(opt => (
                      <button key={opt}
                        className={`custom-opt${selectedCustom[group.name] === opt ? ' active' : ''}`}
                        onClick={() => setSelectedCustom(p => ({ ...p, [group.name]: opt }))}>
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Qty + Add */}
            <div className="detail-actions">
              <div className="qty-control">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}><Minus size={18} /></button>
                <span>{qty}</span>
                <button onClick={() => setQty(q => q + 1)}><Plus size={18} /></button>
              </div>
              <button className="btn-primary add-to-cart-main" onClick={addToCart}>
                <span><ShoppingCart size={18} /> Add {qty} to Cart — ${(item.price * qty).toFixed(2)}</span>
              </button>
            </div>

            {cartItem && (
              <div className="in-cart-notice">
                ✅ {cartItem.qty} already in cart. <Link to="/cart">View Cart</Link>
              </div>
            )}
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="related-section">
            <h2>You Might Also Like</h2>
            <div className="foods-grid">
              {related.map(f => <FoodCard key={f.id} item={f} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

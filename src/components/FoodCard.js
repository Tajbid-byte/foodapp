import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, Clock, Plus, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './FoodCard.css';

export default function FoodCard({ item, featured }) {
  const { state, dispatch, showToast } = useApp();
  const [adding, setAdding] = useState(false);
  const inWishlist = state.wishlist.includes(item.id);
  const inCart = state.cart.some(i => i.id === item.id);

  const addToCart = (e) => {
    e.preventDefault();
    setAdding(true);
    dispatch({ type: 'ADD_TO_CART', payload: item });
    showToast(`${item.name} added to cart!`, 'cart');
    setTimeout(() => setAdding(false), 1200);
  };

  const toggleWishlist = (e) => {
    e.preventDefault();
    dispatch({ type: 'TOGGLE_WISHLIST', payload: item.id });
    showToast(inWishlist ? 'Removed from wishlist' : 'Added to wishlist!', 'wishlist');
  };

  return (
    <Link to={`/menu/${item.id}`} className={`food-card card-3d${featured ? ' featured' : ''}`}>
      <div className="food-card-img">
        <img src={item.image} alt={item.name} loading="lazy" />
        <button className={`wishlist-btn${inWishlist ? ' active' : ''}`} onClick={toggleWishlist}>
          <Heart size={16} fill={inWishlist ? 'currentColor' : 'none'} />
        </button>
        {item.tags?.map(tag => (
          <span key={tag} className={`food-tag tag-${tag.toLowerCase().replace(' ', '-')}`}>{tag}</span>
        ))}
        {item.originalPrice && (
          <span className="discount-badge">
            -{Math.round((1 - item.price / item.originalPrice) * 100)}%
          </span>
        )}
      </div>
      <div className="food-card-body">
        <div className="food-meta">
          <span className="food-category">{item.category}</span>
          <span className="food-restaurant">🏪 {item.restaurant}</span>
        </div>
        <h3 className="food-name">{item.name}</h3>
        <p className="food-desc">{item.description}</p>
        <div className="food-stats">
          <span><Star size={13} fill="var(--accent)" stroke="var(--accent)" /> {item.rating} ({item.reviews})</span>
          <span><Clock size={13} /> {item.time} min</span>
          <span>🔥 {item.calories} cal</span>
        </div>
        <div className="food-footer">
          <div className="food-price">
            <span className="price-current">${item.price.toFixed(2)}</span>
            {item.originalPrice && <span className="price-original">${item.originalPrice.toFixed(2)}</span>}
          </div>
          <button className={`add-cart-btn${adding ? ' adding' : ''}${inCart ? ' in-cart' : ''}`} onClick={addToCart}>
            {adding ? <Check size={18} /> : <Plus size={18} />}
            {adding ? 'Added!' : inCart ? 'Add More' : 'Add'}
          </button>
        </div>
      </div>
    </Link>
  );
}

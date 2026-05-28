import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useApp, FOODS } from '../context/AppContext';
import FoodCard from '../components/FoodCard';
import './WishlistPage.css';

export default function WishlistPage() {
  const { state, dispatch } = useApp();
  const items = FOODS.filter(f => state.wishlist.includes(f.id));

  return (
    <div className="wishlist-page page">
      <div className="wishlist-container">
        <div className="wishlist-header">
          <Heart size={28} style={{ color: 'var(--primary)' }} />
          <h1>My Wishlist</h1>
          {items.length > 0 && <span className="wishlist-count">{items.length} items</span>}
        </div>

        {items.length === 0 ? (
          <div className="empty-wishlist">
            <Heart size={72} style={{ color: 'var(--text3)', marginBottom: 20 }} />
            <h3>Your wishlist is empty</h3>
            <p>Save your favourite dishes here for quick ordering</p>
            <Link to="/menu" className="btn-primary"><span>Browse Menu</span></Link>
          </div>
        ) : (
          <>
            <div className="foods-grid">
              {items.map(item => <FoodCard key={item.id} item={item} />)}
            </div>
            <div className="wishlist-actions">
              <button className="btn-ghost" onClick={() => items.forEach(i => dispatch({ type: 'TOGGLE_WISHLIST', payload: i.id }))}>
                Clear Wishlist
              </button>
              <button className="btn-primary" onClick={() => items.forEach(i => dispatch({ type: 'ADD_TO_CART', payload: i }))}>
                <span>Add All to Cart</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

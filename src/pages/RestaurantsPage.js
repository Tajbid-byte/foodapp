import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, Search, SlidersHorizontal } from 'lucide-react';
import { RESTAURANTS } from '../context/AppContext';
import './RestaurantsPage.css';

const CUISINES = ['All', 'American', 'Italian', 'Japanese', 'Healthy', 'Desserts', 'Beverages'];

export default function RestaurantsPage() {
  const [search, setSearch] = useState('');
  const [cuisine, setCuisine] = useState('All');
  const [sortBy, setSortBy] = useState('rating');
  const [openOnly, setOpenOnly] = useState(false);

  let list = [...RESTAURANTS];
  if (search) list = list.filter(r => r.name.toLowerCase().includes(search.toLowerCase()) || r.cuisine.toLowerCase().includes(search.toLowerCase()));
  if (cuisine !== 'All') list = list.filter(r => r.cuisine === cuisine);
  if (openOnly) list = list.filter(r => r.open);
  if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
  if (sortBy === 'delivery') list.sort((a, b) => parseInt(a.deliveryTime) - parseInt(b.deliveryTime));
  if (sortBy === 'fee') list.sort((a, b) => a.deliveryFee - b.deliveryFee);

  return (
    <div className="restaurants-page page">
      <div className="rest-hero">
        <h1>All Restaurants</h1>
        <p>Choose from {RESTAURANTS.length} premium dining options</p>
      </div>
      <div className="rest-container">
        <div className="rest-toolbar">
          <div className="rest-search">
            <Search size={18} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search restaurants..." className="search-input-inline" />
          </div>
          <div className="rest-filters">
            <select className="select-field" value={sortBy} onChange={e => setSortBy(e.target.value)}>
              <option value="rating">Top Rated</option>
              <option value="delivery">Fastest</option>
              <option value="fee">Lowest Fee</option>
            </select>
            <label className="toggle-label">
              <div className={`toggle${openOnly ? ' on' : ''}`} onClick={() => setOpenOnly(!openOnly)} />
              Open Now
            </label>
          </div>
        </div>

        <div className="cuisine-scroll">
          {CUISINES.map(c => (
            <button key={c} className={`cat-pill${cuisine === c ? ' active' : ''}`} onClick={() => setCuisine(c)}>{c}</button>
          ))}
        </div>

        <div className="rest-results">{list.length} restaurants found</div>

        <div className="rest-grid">
          {list.map(r => (
            <Link key={r.id} to={`/menu?restaurant=${r.id}`} className="rest-card card-3d">
              <div className="rest-card-img">
                <img src={r.image} alt={r.name} loading="lazy" />
                {!r.open && <div className="rest-closed">Closed</div>}
                {r.promo && <span className="rest-promo-badge">{r.promo}</span>}
                <div className="rest-card-overlay">
                  <span className="rest-overlay-text">View Menu →</span>
                </div>
              </div>
              <div className="rest-card-body">
                <div className="rest-card-header">
                  <h3>{r.name}</h3>
                  <div className="rest-rating"><Star size={14} fill="var(--accent)" stroke="var(--accent)" />{r.rating}</div>
                </div>
                <div className="rest-cuisine">{r.cuisine}</div>
                <div className="rest-card-meta">
                  <span><Clock size={13} /> {r.deliveryTime}</span>
                  <span>🚚 {r.deliveryFee === 0 ? <strong style={{color:'var(--green)'}}>Free delivery</strong> : `$${r.deliveryFee} delivery`}</span>
                  <span>Min. ${r.minOrder}</span>
                </div>
                <div className="rest-tags-row">
                  {r.categories.slice(0, 3).map(c => <span key={c} className="rtag">{c}</span>)}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {list.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">🏪</div>
            <h3>No restaurants found</h3>
            <p>Try adjusting your filters</p>
            <button className="btn-primary" onClick={() => { setSearch(''); setCuisine('All'); setOpenOnly(false); }}><span>Clear Filters</span></button>
          </div>
        )}
      </div>
    </div>
  );
}

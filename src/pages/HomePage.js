import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ChevronRight, Star, Clock, Shield, Truck, Award, ArrowRight } from 'lucide-react';
import { FOODS, CATEGORIES, RESTAURANTS } from '../context/AppContext';
import FoodCard from '../components/FoodCard';
import './HomePage.css';

const HERO_ITEMS = [
  { id: 1, img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=600&fit=crop', name: 'Smash Burger', price: '$12.99', tag: '🔥 Trending' },
  { id: 4, img: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=600&h=600&fit=crop', name: 'Margherita Pizza', price: '$13.99', tag: '⭐ Top Rated' },
  { id: 7, img: 'https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=600&h=600&fit=crop', name: 'Dragon Roll', price: '$17.99', tag: '👨‍🍳 Chef Pick' },
];

const STATS = [
  { icon: '🍽️', value: '500+', label: 'Menu Items' },
  { icon: '🏪', value: '50+', label: 'Restaurants' },
  { icon: '⚡', value: '25 min', label: 'Avg Delivery' },
  { icon: '⭐', value: '4.8', label: 'App Rating' },
];

export default function HomePage() {
  const [heroIdx, setHeroIdx] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [activePromo, setActivePromo] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const t = setInterval(() => setHeroIdx(i => (i + 1) % HERO_ITEMS.length), 4000);
    return () => clearInterval(t);
  }, []);

  const featured = FOODS.filter(f => f.tags?.includes('Bestseller')).slice(0, 8);
  const promoRestaurants = RESTAURANTS.filter(r => r.promo);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate(`/menu?search=${encodeURIComponent(searchQuery)}`);
  };

  return (
    <div className="home-page page">
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-orb orb1" />
          <div className="hero-orb orb2" />
          <div className="hero-orb orb3" />
        </div>
        <div className="hero-container">
          <div className="hero-left animate-fadeInUp">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Free delivery on your first order!
            </div>
            <h1 className="hero-title">
              Delicious Food<br />
              <span className="gradient-text">Delivered Fast</span><br />
              To Your Door
            </h1>
            <p className="hero-subtitle">
              Order from 50+ premium restaurants. Fresh ingredients, gourmet recipes, lightning-fast delivery — all in one place.
            </p>
            <form className="hero-search" onSubmit={handleSearch}>
              <Search size={20} />
              <input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search for burgers, pizza, sushi..."
              />
              <button type="submit" className="btn-primary">
                <span>Find Food</span>
              </button>
            </form>
            <div className="hero-stats">
              {STATS.map(s => (
                <div key={s.label} className="hero-stat">
                  <span className="stat-icon">{s.icon}</span>
                  <span className="stat-value">{s.value}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-visual">
              <div className="hero-food-card animate-float">
                <img src={HERO_ITEMS[heroIdx].img} alt={HERO_ITEMS[heroIdx].name} className="hero-food-img" />
                <div className="hero-food-info">
                  <span className="hero-food-tag">{HERO_ITEMS[heroIdx].tag}</span>
                  <div className="hero-food-name">{HERO_ITEMS[heroIdx].name}</div>
                  <div className="hero-food-price">{HERO_ITEMS[heroIdx].price}</div>
                </div>
                <div className="hero-food-rating"><Star size={14} fill="var(--accent)" stroke="var(--accent)" /> 4.9</div>
              </div>
              <div className="hero-delivery-badge animate-float" style={{ animationDelay: '1s' }}>
                <Truck size={20} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>On the way!</div>
                  <div style={{ fontSize: 12, color: 'var(--text2)' }}>~18 min</div>
                </div>
              </div>
              {/* Orbiting items */}
              <div className="orbit-ring">
                {['🍔', '🍕', '🍱', '🍝'].map((em, i) => (
                  <div key={i} className="orbit-item" style={{ animationDelay: `${i * -2}s`, transform: `rotate(${i * 90}deg) translateX(130px) rotate(-${i * 90}deg)` }}>
                    {em}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* Dots */}
        <div className="hero-dots">
          {HERO_ITEMS.map((_, i) => <button key={i} className={`hero-dot${i === heroIdx ? ' active' : ''}`} onClick={() => setHeroIdx(i)} />)}
        </div>
      </section>

      {/* PROMOS */}
      <section className="promos-section">
        <div className="section-container">
          <div className="promos-grid">
            {promoRestaurants.map((r, i) => (
              <Link key={r.id} to="/restaurants" className={`promo-card promo-${i}`}>
                <div className="promo-img-wrap">
                  <img src={r.image} alt={r.name} />
                </div>
                <div className="promo-info">
                  <span className="promo-tag">{r.promo}</span>
                  <div className="promo-name">{r.name}</div>
                  <div className="promo-sub">{r.cuisine} · {r.deliveryTime}</div>
                </div>
                <ArrowRight size={20} className="promo-arrow" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories-section">
        <div className="section-container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Browse by Category</h2>
              <p className="section-sub">Find exactly what you're craving</p>
            </div>
            <Link to="/menu" className="see-all-btn">See All <ChevronRight size={16} /></Link>
          </div>
          <div className="categories-grid">
            {CATEGORIES.filter(c => c.id !== 'all').map((cat, i) => (
              <Link key={cat.id} to={`/menu?cat=${cat.id}`} className="category-card" style={{ animationDelay: `${i * 0.05}s` }}>
                <div className="cat-emoji">{cat.emoji}</div>
                <div className="cat-name">{cat.name}</div>
                <div className="cat-count">{FOODS.filter(f => f.category === cat.id).length} items</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED FOODS */}
      <section className="featured-section">
        <div className="section-container">
          <div className="section-header">
            <div>
              <h2 className="section-title">🔥 Bestsellers</h2>
              <p className="section-sub">Our most loved dishes this week</p>
            </div>
            <Link to="/menu" className="see-all-btn">View All <ChevronRight size={16} /></Link>
          </div>
          <div className="foods-grid">
            {featured.map(item => <FoodCard key={item.id} item={item} />)}
          </div>
        </div>
      </section>

      {/* RESTAURANTS */}
      <section className="restaurants-section">
        <div className="section-container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Top Restaurants</h2>
              <p className="section-sub">Handpicked for quality & taste</p>
            </div>
            <Link to="/restaurants" className="see-all-btn">All Restaurants <ChevronRight size={16} /></Link>
          </div>
          <div className="restaurant-cards">
            {RESTAURANTS.slice(0, 4).map(r => (
              <Link key={r.id} to={`/menu?restaurant=${r.id}`} className="restaurant-card card-3d">
                <div className="restaurant-img">
                  <img src={r.image} alt={r.name} />
                  {!r.open && <div className="closed-overlay">Closed</div>}
                  {r.promo && <span className="restaurant-promo">{r.promo}</span>}
                </div>
                <div className="restaurant-info">
                  <div className="restaurant-header">
                    <h3>{r.name}</h3>
                    <div className="restaurant-rating"><Star size={14} fill="var(--accent)" stroke="var(--accent)" /> {r.rating}</div>
                  </div>
                  <div className="restaurant-meta">
                    <span>{r.cuisine}</span>
                    <span>·</span>
                    <span><Clock size={12} /> {r.deliveryTime}</span>
                    <span>·</span>
                    <span>{r.deliveryFee === 0 ? '🟢 Free delivery' : `$${r.deliveryFee} delivery`}</span>
                  </div>
                  <div className="restaurant-tags">{r.categories.map(c => <span key={c} className="rtag">{c}</span>)}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-section">
        <div className="section-container">
          <h2 className="section-title centered">Why Choose FeastHub?</h2>
          <div className="why-grid">
            {[
              { icon: <Truck size={28} />, title: 'Lightning Fast', desc: 'Average delivery in 25 minutes or less. Real-time tracking keeps you in the loop.' },
              { icon: <Shield size={28} />, title: 'Safe & Secure', desc: 'SSL encrypted payments. Your data and money are always protected.' },
              { icon: <Award size={28} />, title: 'Premium Quality', desc: 'Every restaurant is vetted for quality. Only the best make our platform.' },
              { icon: <Star size={28} />, title: '4.8★ Rated', desc: 'Over 50,000 happy customers love our service. Join the FeastHub family.' },
            ].map(item => (
              <div key={item.title} className="why-card glass">
                <div className="why-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="section-container">
          <div className="cta-card">
            <div className="cta-content">
              <h2>Ready to Order?</h2>
              <p>Get 20% off your first order with code <strong>FEAST20</strong></p>
              <Link to="/menu" className="btn-primary"><span>Order Now →</span></Link>
            </div>
            <div className="cta-images">
              {['https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=120&h=120&fit=crop',
                'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=120&h=120&fit=crop',
                'https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=120&h=120&fit=crop'].map((img, i) => (
                <img key={i} src={img} alt="" className="cta-img" style={{ animationDelay: `${i * 0.3}s` }} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="section-container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="footer-logo">🔥 FeastHub</div>
              <p>Premium food delivery from the best local restaurants, right to your door.</p>
              <div className="footer-socials">
                {['Twitter', 'Instagram', 'Facebook'].map(s => <a key={s} href="#!">{s}</a>)}
              </div>
            </div>
            <div className="footer-col">
              <h4>Quick Links</h4>
              <Link to="/">Home</Link>
              <Link to="/menu">Menu</Link>
              <Link to="/restaurants">Restaurants</Link>
              <Link to="/cart">Cart</Link>
            </div>
            <div className="footer-col">
              <h4>Account</h4>
              <Link to="/login">Sign In</Link>
              <Link to="/register">Sign Up</Link>
              <Link to="/orders">My Orders</Link>
              <Link to="/account">Profile</Link>
            </div>
            <div className="footer-col">
              <h4>Contact</h4>
              <span>📧 hello@feasthub.com</span>
              <span>📞 +1 (555) 123-4567</span>
              <span>📍 New York, NY</span>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2025 FeastHub. All rights reserved.</span>
            <span>Made with ❤️ for food lovers</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

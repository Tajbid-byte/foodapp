import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, Heart, User, Search, Menu, X, LogOut, Package, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Navbar.css';

export default function Navbar() {
  const { state, dispatch, cartCount } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); setUserMenuOpen(false); }, [location]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/menu?search=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
    navigate('/');
  };

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-container">
          <Link to="/" className="nav-logo">
            <span className="logo-icon">🔥</span>
            <span className="logo-text">Feast<span>Hub</span></span>
          </Link>

          <div className="nav-links hide-mobile">
            <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
            <Link to="/restaurants" className={location.pathname === '/restaurants' ? 'active' : ''}>Restaurants</Link>
            <Link to="/menu" className={location.pathname === '/menu' ? 'active' : ''}>Menu</Link>
          </div>

          <div className="nav-actions">
            <button className="nav-btn" onClick={() => setSearchOpen(!searchOpen)} title="Search">
              <Search size={20} />
            </button>

            <Link to="/wishlist" className="nav-btn" title="Wishlist">
              <Heart size={20} />
              {state.wishlist.length > 0 && <span className="badge">{state.wishlist.length}</span>}
            </Link>

            <Link to="/cart" className="nav-btn cart-btn" title="Cart">
              <ShoppingCart size={20} />
              {cartCount > 0 && <span className="badge animate-bounceIn">{cartCount}</span>}
            </Link>

            {state.user ? (
              <div className="user-menu-wrap">
                <button className="nav-btn user-btn" onClick={() => setUserMenuOpen(!userMenuOpen)}>
                  <div className="user-avatar">{state.user.name?.charAt(0).toUpperCase()}</div>
                </button>
                {userMenuOpen && (
                  <div className="user-dropdown animate-fadeInUp">
                    <div className="dropdown-header">
                      <div className="user-avatar-lg">{state.user.name?.charAt(0).toUpperCase()}</div>
                      <div>
                        <div className="user-name">{state.user.name}</div>
                        <div className="user-email">{state.user.email}</div>
                      </div>
                    </div>
                    <Link to="/account" className="dropdown-item"><User size={16} /> My Account</Link>
                    <Link to="/orders" className="dropdown-item"><Package size={16} /> My Orders</Link>
                    <Link to="/account#addresses" className="dropdown-item"><MapPin size={16} /> Addresses</Link>
                    <button className="dropdown-item danger" onClick={handleLogout}><LogOut size={16} /> Sign Out</button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="btn-primary hide-mobile">
                <span>Sign In</span>
              </Link>
            )}

            <button className="nav-btn hide-desktop" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div className="search-bar animate-fadeInUp">
            <form onSubmit={handleSearch}>
              <Search size={18} />
              <input
                autoFocus
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search for food, restaurants..."
                className="search-input"
              />
              <button type="submit" className="search-btn">Search</button>
            </form>
          </div>
        )}
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="mobile-menu animate-fadeIn">
          <Link to="/">Home</Link>
          <Link to="/restaurants">Restaurants</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/cart">Cart {cartCount > 0 && `(${cartCount})`}</Link>
          {state.user ? (
            <>
              <Link to="/account">My Account</Link>
              <Link to="/orders">My Orders</Link>
              <button onClick={handleLogout} className="mobile-logout">Sign Out</button>
            </>
          ) : (
            <>
              <Link to="/login">Sign In</Link>
              <Link to="/register">Sign Up</Link>
            </>
          )}
        </div>
      )}
    </>
  );
}

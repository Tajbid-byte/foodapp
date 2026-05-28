import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { FOODS, CATEGORIES } from '../context/AppContext';
import FoodCard from '../components/FoodCard';
import './MenuPage.css';

const SORT_OPTIONS = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'time', label: 'Fastest Delivery' },
];

export default function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [activeCategory, setActiveCategory] = useState(searchParams.get('cat') || 'all');
  const [sort, setSort] = useState('popular');
  const [filters, setFilters] = useState({ vegetarian: false, vegan: false, glutenFree: false, spicy: false, maxPrice: 30 });
  const [showFilters, setShowFilters] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);

  useEffect(() => {
    const cat = searchParams.get('cat');
    const s = searchParams.get('search');
    if (cat) setActiveCategory(cat);
    if (s) setSearch(s);
  }, [searchParams]);

  let items = [...FOODS];
  if (search) items = items.filter(f => f.name.toLowerCase().includes(search.toLowerCase()) || f.description.toLowerCase().includes(search.toLowerCase()) || f.category.toLowerCase().includes(search.toLowerCase()));
  if (activeCategory !== 'all') items = items.filter(f => f.category === activeCategory);
  if (filters.vegetarian) items = items.filter(f => f.tags?.includes('Vegetarian'));
  if (filters.vegan) items = items.filter(f => f.tags?.includes('Vegan'));
  if (filters.glutenFree) items = items.filter(f => f.tags?.includes('Gluten Free'));
  if (filters.spicy) items = items.filter(f => f.tags?.includes('Spicy'));
  items = items.filter(f => f.price <= filters.maxPrice);

  items = items.sort((a, b) => {
    if (sort === 'rating') return b.rating - a.rating;
    if (sort === 'price-asc') return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    if (sort === 'time') return parseInt(a.time) - parseInt(b.time);
    return b.reviews - a.reviews;
  });

  const clearFilters = () => {
    setSearch(''); setActiveCategory('all'); setSort('popular');
    setFilters({ vegetarian: false, vegan: false, glutenFree: false, spicy: false, maxPrice: 30 });
    setSearchParams({});
  };
  const hasFilters = search || activeCategory !== 'all' || filters.vegetarian || filters.vegan || filters.glutenFree || filters.spicy || filters.maxPrice < 30;

  return (
    <div className="menu-page page">
      <div className="menu-header">
        <div className="menu-header-inner">
          <h1>Our Menu</h1>
          <p>Discover {FOODS.length}+ dishes from top restaurants</p>
        </div>
      </div>

      <div className="menu-container">
        {/* Categories scroll */}
        <div className="cat-scroll">
          {CATEGORIES.map(cat => (
            <button key={cat.id} className={`cat-pill${activeCategory === cat.id ? ' active' : ''}`} onClick={() => setActiveCategory(cat.id)}>
              <span>{cat.emoji}</span> {cat.name}
            </button>
          ))}
        </div>

        {/* Toolbar */}
        <div className="menu-toolbar">
          <div className="menu-search">
            <Search size={18} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search dishes..."
              className="search-input-inline"
            />
            {search && <button onClick={() => setSearch('')}><X size={16} /></button>}
          </div>
          <div className="toolbar-right">
            <div className="sort-wrap">
              <button className="toolbar-btn" onClick={() => setSortOpen(!sortOpen)}>
                {SORT_OPTIONS.find(o => o.value === sort)?.label} <ChevronDown size={16} />
              </button>
              {sortOpen && (
                <div className="sort-dropdown animate-fadeInUp">
                  {SORT_OPTIONS.map(o => (
                    <button key={o.value} className={`sort-item${sort === o.value ? ' active' : ''}`} onClick={() => { setSort(o.value); setSortOpen(false); }}>
                      {o.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button className={`toolbar-btn${showFilters ? ' active' : ''}`} onClick={() => setShowFilters(!showFilters)}>
              <SlidersHorizontal size={16} /> Filters
              {hasFilters && <span className="filter-dot" />}
            </button>
            {hasFilters && <button className="clear-btn" onClick={clearFilters}><X size={14} /> Clear</button>}
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="filters-panel glass animate-fadeInUp">
            <div className="filter-group">
              <h4>Dietary</h4>
              <div className="filter-pills">
                {[['vegetarian', '🌱 Vegetarian'], ['vegan', '🌿 Vegan'], ['glutenFree', '🌾 Gluten Free'], ['spicy', '🌶️ Spicy']].map(([key, label]) => (
                  <button key={key} className={`filter-pill${filters[key] ? ' active' : ''}`} onClick={() => setFilters(f => ({ ...f, [key]: !f[key] }))}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="filter-group">
              <h4>Max Price: <span style={{ color: 'var(--primary)' }}>${filters.maxPrice}</span></h4>
              <input type="range" min={5} max={30} value={filters.maxPrice} onChange={e => setFilters(f => ({ ...f, maxPrice: +e.target.value }))} className="price-range" />
              <div className="range-labels"><span>$5</span><span>$30</span></div>
            </div>
          </div>
        )}

        {/* Results */}
        <div className="results-bar">
          <span>{items.length} results{activeCategory !== 'all' ? ` in ${activeCategory}` : ''}{search ? ` for "${search}"` : ''}</span>
        </div>

        {items.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🍽️</div>
            <h3>No dishes found</h3>
            <p>Try adjusting your filters or search term</p>
            <button className="btn-primary" onClick={clearFilters}><span>Clear Filters</span></button>
          </div>
        ) : (
          <div className="foods-grid">
            {items.map(item => <FoodCard key={item.id} item={item} />)}
          </div>
        )}
      </div>
    </div>
  );
}

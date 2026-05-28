import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

// Sample food data with Unsplash images
export const FOODS = [
  // Burgers
  { id: 1, name: 'Classic Smash Burger', category: 'Burgers', price: 12.99, originalPrice: 15.99, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop', rating: 4.8, reviews: 324, time: '20-25', calories: 680, description: 'Double smash patty, cheddar, special sauce, lettuce, tomato on brioche bun.', tags: ['Bestseller'], restaurant: 'Burger Republic', restaurantId: 1 },
  { id: 2, name: 'BBQ Bacon Stack', category: 'Burgers', price: 14.99, originalPrice: null, image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop', rating: 4.7, reviews: 218, time: '20-30', calories: 780, description: 'Crispy bacon, BBQ sauce, caramelized onions, Swiss cheese, pickles.', tags: ['Spicy'], restaurant: 'Burger Republic', restaurantId: 1 },
  { id: 3, name: 'Mushroom Swiss Deluxe', category: 'Burgers', price: 13.49, originalPrice: null, image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400&h=300&fit=crop', rating: 4.6, reviews: 156, time: '20-25', calories: 650, description: 'Sautéed mushrooms, Swiss cheese, garlic aioli on toasted pretzel bun.', tags: [], restaurant: 'Burger Republic', restaurantId: 1 },
  // Pizza
  { id: 4, name: 'Margherita Classica', category: 'Pizza', price: 13.99, originalPrice: 16.99, image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=300&fit=crop', rating: 4.9, reviews: 512, time: '25-35', calories: 720, description: 'San Marzano tomatoes, fresh mozzarella, basil, extra virgin olive oil.', tags: ['Vegetarian', 'Bestseller'], restaurant: 'Pizza Italiana', restaurantId: 2 },
  { id: 5, name: 'Pepperoni Supreme', category: 'Pizza', price: 15.99, originalPrice: null, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop', rating: 4.8, reviews: 389, time: '25-35', calories: 890, description: 'Loaded pepperoni, mozzarella, oregano, house tomato sauce.', tags: ['Bestseller'], restaurant: 'Pizza Italiana', restaurantId: 2 },
  { id: 6, name: 'BBQ Chicken Pizza', category: 'Pizza', price: 16.49, originalPrice: null, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop', rating: 4.7, reviews: 201, time: '25-35', calories: 820, description: 'Grilled chicken, BBQ sauce, red onions, cilantro, mozzarella.', tags: [], restaurant: 'Pizza Italiana', restaurantId: 2 },
  // Sushi
  { id: 7, name: 'Dragon Roll', category: 'Sushi', price: 17.99, originalPrice: 21.99, image: 'https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=400&h=300&fit=crop', rating: 4.9, reviews: 267, time: '30-40', calories: 420, description: 'Shrimp tempura inside, avocado on top, eel sauce, sesame seeds.', tags: ['Chef Special'], restaurant: 'Sakura Sushi', restaurantId: 3 },
  { id: 8, name: 'Spicy Tuna Roll', category: 'Sushi', price: 14.99, originalPrice: null, image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop', rating: 4.7, reviews: 198, time: '30-40', calories: 380, description: 'Fresh tuna, spicy mayo, cucumber, avocado, tobiko.', tags: ['Spicy'], restaurant: 'Sakura Sushi', restaurantId: 3 },
  { id: 9, name: 'Rainbow Sashimi Box', category: 'Sushi', price: 22.99, originalPrice: null, image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=400&h=300&fit=crop', rating: 4.9, reviews: 142, time: '30-40', calories: 310, description: 'Chef selection of 12 pieces premium sashimi, ginger, wasabi.', tags: ['Premium'], restaurant: 'Sakura Sushi', restaurantId: 3 },
  // Pasta
  { id: 10, name: 'Carbonara Royale', category: 'Pasta', price: 14.99, originalPrice: 17.99, image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&h=300&fit=crop', rating: 4.8, reviews: 334, time: '20-30', calories: 760, description: 'Guanciale, egg yolk sauce, Pecorino Romano, black pepper. Authentic Roman recipe.', tags: ['Bestseller'], restaurant: 'La Cucina', restaurantId: 4 },
  { id: 11, name: 'Truffle Mushroom Pasta', category: 'Pasta', price: 18.99, originalPrice: null, image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400&h=300&fit=crop', rating: 4.8, reviews: 189, time: '20-30', calories: 680, description: 'Wild mushrooms, truffle oil, parmesan, fresh herbs, pappardelle.', tags: ['Premium', 'Vegetarian'], restaurant: 'La Cucina', restaurantId: 4 },
  { id: 12, name: 'Seafood Linguine', category: 'Pasta', price: 19.99, originalPrice: null, image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&h=300&fit=crop', rating: 4.7, reviews: 156, time: '25-35', calories: 620, description: 'Shrimp, scallops, mussels in white wine garlic sauce, cherry tomatoes.', tags: [], restaurant: 'La Cucina', restaurantId: 4 },
  // Salads
  { id: 13, name: 'Caesar Supreme', category: 'Salads', price: 11.99, originalPrice: 13.99, image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop', rating: 4.6, reviews: 289, time: '10-15', calories: 380, description: 'Romaine hearts, parmesan crisps, house Caesar dressing, focaccia croutons.', tags: ['Healthy', 'Vegetarian'], restaurant: 'Green Bowl', restaurantId: 5 },
  { id: 14, name: 'Poke Power Bowl', category: 'Salads', price: 15.99, originalPrice: null, image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop', rating: 4.8, reviews: 245, time: '10-15', calories: 520, description: 'Sushi-grade tuna, edamame, mango, avocado, ponzu, sesame sushi rice.', tags: ['Healthy', 'Gluten Free'], restaurant: 'Green Bowl', restaurantId: 5 },
  // Desserts
  { id: 15, name: 'Molten Lava Cake', category: 'Desserts', price: 8.99, originalPrice: 10.99, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop', rating: 4.9, reviews: 412, time: '15-20', calories: 540, description: 'Warm dark chocolate cake with liquid center, vanilla ice cream, berry compote.', tags: ['Bestseller'], restaurant: 'Sweet Dreams', restaurantId: 6 },
  { id: 16, name: 'New York Cheesecake', category: 'Desserts', price: 7.99, originalPrice: null, image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=300&fit=crop', rating: 4.8, reviews: 318, time: '10-15', calories: 480, description: 'Classic NY style with graham cracker crust, fresh strawberry sauce.', tags: [], restaurant: 'Sweet Dreams', restaurantId: 6 },
  // Drinks
  { id: 17, name: 'Mango Passion Smoothie', category: 'Drinks', price: 6.99, originalPrice: null, image: 'https://images.unsplash.com/photo-1570696516188-ade861b84a49?w=400&h=300&fit=crop', rating: 4.7, reviews: 198, time: '5-10', calories: 220, description: 'Fresh mango, passion fruit, coconut milk, honey, lime zest.', tags: ['Healthy', 'Vegan'], restaurant: 'Juice Bar', restaurantId: 7 },
  { id: 18, name: 'Cold Brew Latte', category: 'Drinks', price: 5.99, originalPrice: null, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop', rating: 4.8, reviews: 267, time: '5-10', calories: 120, description: '18-hour cold brew concentrate, oat milk, vanilla, served over ice.', tags: [], restaurant: 'Juice Bar', restaurantId: 7 },
  // Chicken
  { id: 19, name: 'Nashville Hot Chicken', category: 'Chicken', price: 14.99, originalPrice: 17.99, image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400&h=300&fit=crop', rating: 4.8, reviews: 356, time: '20-30', calories: 780, description: 'Crispy fried chicken, Nashville hot sauce, pickles, coleslaw, brioche bun.', tags: ['Spicy', 'Bestseller'], restaurant: 'Cluck & Co', restaurantId: 8 },
  { id: 20, name: 'Truffle Parmesan Wings', category: 'Chicken', price: 13.99, originalPrice: null, image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400&h=300&fit=crop', rating: 4.7, reviews: 224, time: '20-25', calories: 640, description: '12 crispy wings tossed in truffle oil, parmesan, fresh herbs.', tags: ['Premium'], restaurant: 'Cluck & Co', restaurantId: 8 },
];

export const CATEGORIES = [
  { id: 'all', name: 'All', emoji: '🍽️' },
  { id: 'Burgers', name: 'Burgers', emoji: '🍔' },
  { id: 'Pizza', name: 'Pizza', emoji: '🍕' },
  { id: 'Sushi', name: 'Sushi', emoji: '🍱' },
  { id: 'Pasta', name: 'Pasta', emoji: '🍝' },
  { id: 'Chicken', name: 'Chicken', emoji: '🍗' },
  { id: 'Salads', name: 'Salads', emoji: '🥗' },
  { id: 'Desserts', name: 'Desserts', emoji: '🍮' },
  { id: 'Drinks', name: 'Drinks', emoji: '🥤' },
];

export const RESTAURANTS = [
  { id: 1, name: 'Burger Republic', cuisine: 'American', rating: 4.8, deliveryTime: '20-30 min', deliveryFee: 1.99, minOrder: 10, image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&h=300&fit=crop', categories: ['Burgers', 'Sides'], promo: '20% OFF', open: true },
  { id: 2, name: 'Pizza Italiana', cuisine: 'Italian', rating: 4.9, deliveryTime: '25-35 min', deliveryFee: 0, minOrder: 12, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=300&fit=crop', categories: ['Pizza', 'Pasta'], promo: 'FREE DELIVERY', open: true },
  { id: 3, name: 'Sakura Sushi', cuisine: 'Japanese', rating: 4.9, deliveryTime: '30-40 min', deliveryFee: 2.99, minOrder: 15, image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&h=300&fit=crop', categories: ['Sushi', 'Japanese'], promo: null, open: true },
  { id: 4, name: 'La Cucina', cuisine: 'Italian', rating: 4.8, deliveryTime: '20-30 min', deliveryFee: 1.49, minOrder: 12, image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=300&fit=crop', categories: ['Pasta', 'Italian'], promo: null, open: true },
  { id: 5, name: 'Green Bowl', cuisine: 'Healthy', rating: 4.7, deliveryTime: '10-20 min', deliveryFee: 0, minOrder: 8, image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&h=300&fit=crop', categories: ['Salads', 'Bowls', 'Vegan'], promo: 'FREE DELIVERY', open: true },
  { id: 6, name: 'Sweet Dreams', cuisine: 'Desserts', rating: 4.9, deliveryTime: '15-25 min', deliveryFee: 0.99, minOrder: 5, image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&h=300&fit=crop', categories: ['Desserts', 'Cakes'], promo: 'BUY 2 GET 1', open: true },
  { id: 7, name: 'Juice Bar', cuisine: 'Beverages', rating: 4.7, deliveryTime: '10-20 min', deliveryFee: 0, minOrder: 6, image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=300&fit=crop', categories: ['Drinks', 'Smoothies', 'Coffee'], promo: 'FREE DELIVERY', open: false },
  { id: 8, name: 'Cluck & Co', cuisine: 'American', rating: 4.8, deliveryTime: '20-30 min', deliveryFee: 1.49, minOrder: 10, image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=600&h=300&fit=crop', categories: ['Chicken', 'Wings'], promo: '15% OFF', open: true },
];

const initialState = {
  user: null,
  cart: [],
  wishlist: [],
  orders: [],
  addresses: [],
  toast: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_USER': return { ...state, user: action.payload };
    case 'LOGOUT': return { ...state, user: null, cart: [], wishlist: [] };
    case 'ADD_TO_CART': {
      const existing = state.cart.find(i => i.id === action.payload.id);
      if (existing) {
        return { ...state, cart: state.cart.map(i => i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i) };
      }
      return { ...state, cart: [...state.cart, { ...action.payload, qty: 1 }] };
    }
    case 'REMOVE_FROM_CART': return { ...state, cart: state.cart.filter(i => i.id !== action.payload) };
    case 'UPDATE_QTY': return { ...state, cart: state.cart.map(i => i.id === action.payload.id ? { ...i, qty: action.payload.qty } : i).filter(i => i.qty > 0) };
    case 'CLEAR_CART': return { ...state, cart: [] };
    case 'TOGGLE_WISHLIST': {
      const has = state.wishlist.includes(action.payload);
      return { ...state, wishlist: has ? state.wishlist.filter(i => i !== action.payload) : [...state.wishlist, action.payload] };
    }
    case 'ADD_ORDER': return { ...state, orders: [action.payload, ...state.orders], cart: [] };
    case 'ADD_ADDRESS': return { ...state, addresses: [...state.addresses, action.payload] };
    case 'SHOW_TOAST': return { ...state, toast: action.payload };
    case 'HIDE_TOAST': return { ...state, toast: null };
    default: return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState, (init) => {
    try {
      const saved = localStorage.getItem('feastapp');
      return saved ? { ...init, ...JSON.parse(saved) } : init;
    } catch { return init; }
  });

  useEffect(() => {
    localStorage.setItem('feastapp', JSON.stringify({ user: state.user, cart: state.cart, wishlist: state.wishlist, orders: state.orders, addresses: state.addresses }));
  }, [state.user, state.cart, state.wishlist, state.orders, state.addresses]);

  useEffect(() => {
    if (state.toast) {
      const t = setTimeout(() => dispatch({ type: 'HIDE_TOAST' }), 3000);
      return () => clearTimeout(t);
    }
  }, [state.toast]);

  const showToast = (msg, type = 'default') => dispatch({ type: 'SHOW_TOAST', payload: { msg, type } });

  const cartTotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartCount = state.cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <AppContext.Provider value={{ state, dispatch, showToast, cartTotal, cartCount }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);

import React, { useState, useEffect, useCallback } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './components/LoginPage';
import ProductsPage from './components/ProductsPage';
import ProductDetailPage from './components/ProductDetailPage';
import CartPage from './components/CartPage';
import Favorites from './components/Favorites';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    const savedFavorites = localStorage.getItem('favorites');
    const savedCart = localStorage.getItem('cart');

    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

const handleLogin = useCallback((user) => {
  setCurrentUser(user);
  localStorage.setItem('currentUser', JSON.stringify(user));
}, []);

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  const handleAddToFavorites = (product) => {
    setFavorites(prev => {
      const exists = prev.some(item => item.id === product.id);
      if (exists) {
        return prev.filter(item => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const handleRemoveFromFavorites = (productId) => {
    setFavorites(prev => prev.filter(item => item.id !== productId));
  };

  const handleAddToCart = (product) => {
    setCart(prev => [...prev, product]);
  };

  const handleRemoveFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const handleAddAllToCart = () => {
    setCart(prev => [...prev, ...favorites]);
  };

  const handleClearFavorites = () => {
    setFavorites([]);
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            currentUser ? (
              <ProductsPage
                user={currentUser}
                onLogout={handleLogout}
                favorites={favorites}
                cart={cart}
                onAddToFavorites={handleAddToFavorites}
                onAddToCart={handleAddToCart}
              />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/product/:id"
          element={
            currentUser ? (
              <ProductDetailPage
                user={currentUser}
                onLogout={handleLogout}
                favorites={favorites}
                cart={cart}
                onAddToFavorites={handleAddToFavorites}
                onAddToCart={handleAddToCart}
              />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/cart"
          element={
            currentUser ? (
              <CartPage
                user={currentUser}
                onLogout={handleLogout}
                cart={cart}
                favorites={favorites}
                onRemoveFromCart={handleRemoveFromCart}
              />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/favorites"
          element={
            currentUser ? (
              <Favorites
                user={currentUser}
                onLogout={handleLogout}
                favoriteItems={favorites}
                cartItems={cart}
                onRemoveFromFavorites={handleRemoveFromFavorites}
                onAddToCart={handleAddToCart}
                onAddAllToCart={handleAddAllToCart}
                onClearFavorites={handleClearFavorites}
              />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
      </Routes>
    </Router>
  );
}

export default App;

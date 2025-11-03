import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { products } from '../pages/products'; 

const ProductDetailPage = ({ user, onLogout }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [favoriteItems, setFavoriteItems] = useState([]);
  const [isFavorite, setIsFavorite] = useState(false);

  const product = useMemo(() => {
    return products.find(p => p.id === parseInt(id));
  }, [id]);

  useEffect(() => {
    const savedCart = localStorage.getItem(`cart_${user?.username || 'guest'}`);
    const savedFavorites = localStorage.getItem(`favorites_${user?.username || 'guest'}`);
    
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
    if (savedFavorites) {
      const favorites = JSON.parse(savedFavorites);
      setFavoriteItems(favorites);
      setIsFavorite(favorites.some(item => item.id === parseInt(id)));
    }
  }, [user, id]);

  useEffect(() => {
    localStorage.setItem(`cart_${user?.username || 'guest'}`, JSON.stringify(cartItems));
  }, [cartItems, user]);

  useEffect(() => {
    localStorage.setItem(`favorites_${user?.username || 'guest'}`, JSON.stringify(favoriteItems));
  }, [favoriteItems, user]);

  const handleAddToCart = (product) => {
    setCartItems(prev => [...prev, product]);
    console.log('Added to cart:', product);
  };

  const handleToggleFavorite = () => {
    if (isFavorite) {
      setFavoriteItems(prev => prev.filter(item => item.id !== product.id));
      setIsFavorite(false);
    } else {
      setFavoriteItems(prev => [...prev, product]);
      setIsFavorite(true);
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  if (!product) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning">Product not found</div>
        <button 
          className="btn btn-primary"
          onClick={handleBack}
        >
          Back to products
        </button>
      </div>
    );
  }

  return (
    <div className="min-vh-100 bg-light">
      <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom shadow-sm">
        <div className="container-fluid">
          <div className="d-flex align-items-center">
            <span className="navbar-brand mb-0 h1 me-4">🏪</span>
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link className="nav-link" to="/">Главная</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/">Продукты</Link>
              </li>
            </ul>
          </div>
          <div className="d-flex align-items-center gap-2">
            <Link
              to="/favorites"
              className="btn btn-light rounded-circle position-relative"
            >
              ❤️
              {favoriteItems.length > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.6rem' }}>
                  {favoriteItems.length}
                </span>
              )}
            </Link>
            <Link
              to="/cart"
              state={{ cartItems }}
              className="btn btn-light rounded-circle position-relative"
            >
              🛒
              {cartItems.length > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary" style={{ fontSize: '0.6rem' }}>
                  {cartItems.length}
                </span>
              )}
            </Link>
            <button
              className="btn btn-light rounded-circle"
              onClick={onLogout}
            >
              👤
            </button>
          </div>
        </div>
      </nav>


      <div className="container py-5">
        <div className="row">
          <div className="col-12">
            <button
              className="btn btn-link text-dark p-0 mb-4"
              onClick={handleBack}
            >
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              <span className="ms-2">Back to products</span>
            </button>
          </div>
        </div>

        <div className="card border-0 shadow-sm">
          <div className="row g-0">
            <div className="col-md-6 bg-white d-flex align-items-center justify-content-center p-5 position-relative">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.title || product.name}
                  className="img-fluid"
                  style={{ maxHeight: '500px', objectFit: 'contain' }}
                />
              ) : (
                <div className="text-center text-muted">
                  <div style={{ fontSize: '5rem' }}>🖼️</div>
                  <div className="fw-bold fs-4">PHOTO</div>
                  <div>COMING SOON</div>
                </div>
              )}
             
              <button
                className="btn btn-light rounded-circle position-absolute top-0 end-0 m-3 shadow"
                onClick={handleToggleFavorite}
                style={{ fontSize: '1.5rem', width: '50px', height: '50px' }}
              >
                {isFavorite ? '❤️' : '🤍'}
              </button>
            </div>

            <div className="col-md-6">
              <div className="card-body p-5">
                <div className="mb-4">
                  <div className="d-flex justify-content-between align-items-start">
                    <h1 className="h2 mb-3">{product.title || product.name}</h1>
                  </div>
                  <p className="text-muted mb-2">
                    <small>Product ID: {product.id}</small>
                  </p>
                  <p className="text-muted mb-3">
                    <small>Category: {product.category}</small>
                  </p>
                  <h3 className="h3 text-primary">сом{product.price}</h3>
                </div>

                <div className="mb-4">
                  <h5 className="mb-3">Description</h5>
                  <p className="text-muted">
                    {product.description || product.desc || 'No description available'}
                  </p>
                </div>

                <div className="mt-5">
                  <div className="d-grid gap-3">
                    <button
                      className="btn btn-primary btn-lg"
                      onClick={() => handleAddToCart(product)}
                    >
                      🛒 ADD TO CART
                    </button>
                    <button
                      className={`btn btn-lg ${isFavorite ? 'btn-danger' : 'btn-outline-danger'}`}
                      onClick={handleToggleFavorite}
                    >
                      {isFavorite ? '❤️ REMOVE FROM FAVORITES' : '🤍 ADD TO FAVORITES'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
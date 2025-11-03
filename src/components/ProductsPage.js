import React, { useState, useMemo, useEffect } from 'react';
import { products } from '../pages/products';
import { Link, useNavigate } from 'react-router-dom';

const ProductCard = ({ product, onAddToCart, onToggleFavorite, isFavorite }) => {
  const navigate = useNavigate();
  
  return (
    <div className="col-md-3 mb-4">
      <div className="card h-100 shadow-sm">
        <div className="position-relative">
          <div className="card-img-top bg-white d-flex align-items-center justify-content-center p-4" style={{ height: '300px' }}>
            {product.image ? (
              <img
                src={product.image}
                alt={product.title || product.name}
                className="img-fluid"
                style={{ maxHeight: '100%', objectFit: 'cover' }}
              />
            ) : (
              <div className="text-center text-muted">
                <div style={{ fontSize: '3rem' }}>🖼️</div>
                <div className="fw-bold fs-5">PHOTO</div>
                <div className="small">COMING SOON</div>
              </div>
            )}
          </div>
          <button
            className="btn btn-light rounded-circle position-absolute top-0 end-0 m-2"
            onClick={() => onToggleFavorite(product)}
            style={{ fontSize: '1.2rem' }}
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
        </div>
        <div className="card-body">
          <h5 className="card-title">{product.title || product.name}</h5>
          <p className="card-text text-muted">Price: сом{product.price}</p>
          <div className="d-flex gap-2">
            <button
              className="btn btn-outline-primary flex-fill"
              onClick={() => navigate(`/product/${product.id}`)}
            >
              MORE DETAIL
            </button>
            <button 
              className="btn btn-primary flex-fill" 
              onClick={() => onAddToCart(product)}
            >
              🛒 ADD TO CART
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductsPage = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [favoriteItems, setFavoriteItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');

useEffect(() => {
  if (!user) return;
  const keyCart = `cart_${user.email || 'guest'}`;
  const keyFav = `favorites_${user.email || 'guest'}`;

  const savedCart = localStorage.getItem(keyCart);
  const savedFavorites = localStorage.getItem(keyFav);

  if (savedCart) setCartItems(JSON.parse(savedCart));
  if (savedFavorites) setFavoriteItems(JSON.parse(savedFavorites));
}, [user]);



  useEffect(() => {
    localStorage.setItem(`cart_${user?.email || 'guest'}`, JSON.stringify(cartItems));
  }, [cartItems, user]);


  useEffect(() => {
    localStorage.setItem(`favorites_${user?.email || 'guest'}`, JSON.stringify(favoriteItems));
  }, [favoriteItems, user]);

  const handleAddToCart = (product) => {
    setCartItems(prev => [...prev, product]);
  };

  const handleToggleFavorite = (product) => {
    setFavoriteItems(prev => {
      const isAlreadyFavorite = prev.some(item => item.id === product.id);
      if (isAlreadyFavorite) {
        return prev.filter(item => item.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  };

  const isFavorite = (productId) => {
    return favoriteItems.some(item => item.id === productId);
  };

  const categories = [
    { value: 'all', label: 'Все категории' },
    { value: 'Ноутбуки', label: 'Ноутбуки' },
    { value: 'Смартфоны', label: 'Смартфоны' },
    { value: 'Наушники', label: 'Наушники' },
    { value: 'Планшеты', label: 'Планшеты' },
    { value: 'Умные часы', label: 'Умные часы' },
    { value: 'Аксессуары', label: 'Аксессуары' },
    { value: 'Другое', label: 'Другое' }
  ];

  const filteredProducts = useMemo(() => {
    if (!products || products.length === 0) return [];

    let filtered = products.filter(product => {
      if (!product) return false;

      const productName = product.title || product.name || '';
      const productDescription = product.description || product.desc || '';

      const matchesSearch = searchTerm === '' ||
        productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        productDescription.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    if (sortBy === 'highest') {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'lowest') {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    }

    return filtered;
  }, [searchTerm, selectedCategory, sortBy]);

  return (
    <div className="min-vh-100 bg-white">
      <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom">
        <div className="container-fluid">
          <div className="d-flex align-items-center">
            <span className="navbar-brand mb-0 h1 me-4">🏪</span>
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link" href="#">Главная</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Продукты</a>
              </li>
            </ul>
          </div>
          <div className="d-flex align-items-center gap-2">
            <Link
              to="/favorites"
              state={{ favoriteItems }}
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

      <div className="container-fluid py-4">
        <div className="row">
          <aside className="col-md-2">
            <div className="list-group">
              {categories.map(category => (
                <button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`list-group-item list-group-item-action ${selectedCategory === category.value ? 'active' : ''}`}
                  style={{ fontSize: '0.9rem' }}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </aside>

          <main className="col-md-10">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div style={{ width: '250px' }}>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="form-select"
                >
                  <option value="default">Сортировка: По умолчанию</option>
                  <option value="highest">Сортировка: Дорогие</option>
                  <option value="lowest">Сортировка: Дешевые</option>
                </select>
              </div>

              <div className="position-relative" style={{ width: '300px' }}>
                <input
                  type="text"
                  placeholder="Поиск..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="form-control"
                />
                <span className="position-absolute end-0 top-50 translate-middle-y me-3 text-muted">🔍</span>
              </div>
            </div>

            <div className="row">
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onToggleFavorite={handleToggleFavorite}
                  isFavorite={isFavorite(product.id)}
                />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="alert alert-info text-center mt-4">
                Товары не найдены
              </div>
            )}
          </main>
        </div>
        
      </div>
    </div>
  );
};

export default ProductsPage;
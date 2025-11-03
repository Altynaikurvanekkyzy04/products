import React from 'react';

const ProductCard = ({ product, onMoreDetails }) => {
  return (
    <div className="col-md-6 col-lg-4 col-xl-3 mb-4">
      <div className="card h-100 shadow-sm">
        <img 
          src={product?.image || 'https://via.placeholder.com/250'} 
          className="card-img-top" 
          alt={product?.title || 'Product'}
          style={{ height: '250px', objectFit: 'cover' }}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{product?.title || 'No Title'}</h5>
          <p className="text-muted small mb-2">ID: {product?.id || '-'}</p>
          <p className="card-text text-primary fw-bold fs-5 mt-auto">
            {(product?.price ?? 0).toLocaleString('ru-RU')} сом
          </p>
          <button className="btn btn-outline-primary w-100" onClick={() => onMoreDetails(product)}>
            Подробнее
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

import { useState } from 'react';
import './ProductCard.css';

export default function ProductCard({
  image,
  category,
  isBestSeller = false,
  isFavorite = false,
  name,
  price,
  description,
  onAddToCart,
  onToggleFavorite
}) {
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(isFavorite);
  const [showModal, setShowModal] = useState(false);

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value) || 1;
    if (value > 0) setQuantity(value);
  };

  const handleToggleFavorite = () => {
    setIsLiked(!isLiked);
    onToggleFavorite?.(!isLiked);
  };

  const handleAddToCart = () => {
    onAddToCart?.({ name, price, quantity });
    setQuantity(1);
  };

  return (
    <>
      <div className="product-card" onClick={() => setShowModal(true)}>
        {/* Image Container */}
        <div className="card-image-container">
          <img src={image} alt={name} className="card-image" />
          
          {/* Category Badge */}
          {category && (
            <span className="category-badge">{category}</span>
          )}

          {/* Best Seller Badge */}
          {isBestSeller && (
            <span className="best-seller-badge">Best Seller</span>
          )}

          {/* Heart Icon */}
          <button 
            className={`heart-icon ${isLiked ? 'liked' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              handleToggleFavorite();
            }}
            aria-label="Add to favorites"
          >
            ❤️
          </button>
        </div>

        {/* Card Content */}
        <div className="card-content">
          {/* Product Name */}
          <h3 className="product-name">{name}</h3>

          {/* Price */}
          <p className="product-price">{price}</p>

          {/* Description */}
          <p className="product-description">{description}</p>

          {/* Quantity and Add to Cart */}
          <div className="card-footer">
            <div className="quantity-selector">
              <label htmlFor="quantity">Qty</label>
              <input
                id="quantity"
                type="number"
                min="1"
                value={quantity}
                onChange={handleQuantityChange}
                onClick={(e) => e.stopPropagation()}
              />
            </div>
            <button 
              className="add-to-cart-btn"
              onClick={(e) => {
                e.stopPropagation();
                handleAddToCart();
              }}
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowModal(false)}>
              ✕
            </button>
            <div className="modal-image">
              <img src={image} alt={name} />
            </div>
            <div className="modal-info">
              <h2 className="modal-title">{name}</h2>
              <p className="modal-price">{price}</p>
              <div className="modal-description">
                <h4>Description</h4>
                <p>{description}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

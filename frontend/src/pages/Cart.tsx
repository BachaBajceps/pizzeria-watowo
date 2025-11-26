import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import './Cart.css';

const Cart = () => {
  const { items, updateQuantity, removeItem, getTotalPrice } = useCartStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const total = getTotalPrice();

  const handleCheckout = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <h1 className="page-title">Koszyk</h1>
          <div className="empty-cart">
            <p>Twój koszyk jest pusty</p>
            <Link to="/menu" className="btn btn-primary">
              Przejdź do menu
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="page-title">Koszyk</h1>

        <div className="cart-content">
          <div className="cart-items">
            {items.map((item) => (
              <div key={item.product.id} className="cart-item">
                {item.product.imageUrl && (
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    className="cart-item-image"
                  />
                )}
                <div className="cart-item-details">
                  <h3 className="cart-item-name">{item.product.name}</h3>
                  <p className="cart-item-price">{item.product.price.toFixed(2)} zł</p>
                </div>
                <div className="cart-item-quantity">
                  <button
                    className="quantity-btn"
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span className="quantity">{item.quantity}</span>
                  <button
                    className="quantity-btn"
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <div className="cart-item-total">
                  {(item.product.price * item.quantity).toFixed(2)} zł
                </div>
                <button
                  className="remove-btn"
                  onClick={() => removeItem(item.product.id)}
                  title="Usuń z koszyka"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Podsumowanie</h2>
            <div className="summary-row">
              <span>Suma:</span>
              <span className="summary-total">{total.toFixed(2)} zł</span>
            </div>
            <button
              className="btn btn-primary w-full"
              onClick={handleCheckout}
            >
              Przejdź do płatności
            </button>
            <Link to="/menu" className="continue-shopping">
              Kontynuuj zakupy
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

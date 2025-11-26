import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const { getTotalItems } = useCartStore();
  const cartItemsCount = getTotalItems();

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🍕</span>
          <span className="logo-text">Pizzeria Watowo</span>
        </Link>

        <div className="navbar-menu">
          <Link to="/" className="navbar-link">
            Strona główna
          </Link>
          <Link to="/menu" className="navbar-link">
            Menu
          </Link>

          {user && (
            <>
              <Link to="/orders" className="navbar-link">
                Moje zamówienia
              </Link>
              {user.role === 'ADMIN' && (
                <Link to="/admin" className="navbar-link">
                  Panel admina
                </Link>
              )}
            </>
          )}
        </div>

        <div className="navbar-actions">
          <Link to="/cart" className="cart-button">
            <span className="cart-icon">🛒</span>
            {cartItemsCount > 0 && (
              <span className="cart-badge">{cartItemsCount}</span>
            )}
          </Link>

          {user ? (
            <div className="user-menu">
              <span className="user-name">
                {user.firstName} {user.lastName}
              </span>
              <button onClick={logout} className="btn btn-outline">
                Wyloguj
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-outline">
                Zaloguj
              </Link>
              <Link to="/register" className="btn btn-primary">
                Rejestracja
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

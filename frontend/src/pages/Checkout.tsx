import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { ordersAPI } from '../services/api';
import type { DeliveryType } from '../types';
import './Checkout.css';

const Checkout = () => {
  const navigate = useNavigate();
  const { items, getTotalPrice, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    deliveryType: 'DOSTAWA' as DeliveryType,
    deliveryAddress: '',
    deliveryCity: '',
    deliveryPostalCode: '',
    deliveryPhone: user?.phone || '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const orderData = {
        items: items.map((item) => ({
          productId: item.product.id,
          quantity: item.quantity,
        })),
        ...formData,
      };

      const response = await ordersAPI.createOrder(orderData);

      // Przekierowanie do Stripe Checkout
      if (response.checkoutUrl) {
        window.location.href = response.checkoutUrl;
      } else {
        throw new Error('Brak URL płatności');
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Błąd podczas tworzenia zamówienia');
      setIsLoading(false);
    }
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  if (!user) {
    navigate('/login');
    return null;
  }

  const total = getTotalPrice();

  return (
    <div className="checkout-page">
      <div className="container">
        <h1 className="page-title">Finalizacja zamówienia</h1>

        {error && <div className="error-message">{error}</div>}

        <div className="checkout-content">
          <form onSubmit={handleSubmit} className="checkout-form">
            <div className="form-section">
              <h2>Sposób dostawy</h2>
              <div className="form-group">
                <select
                  name="deliveryType"
                  value={formData.deliveryType}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option value="DOSTAWA">Dostawa</option>
                  <option value="ODBIOR_OSOBISTY">Odbiór osobisty</option>
                </select>
              </div>
            </div>

            <div className="form-section">
              <h2>Dane kontaktowe i adres</h2>
              <div className="form-group">
                <label htmlFor="deliveryPhone" className="form-label">
                  Telefon kontaktowy
                </label>
                <input
                  type="text"
                  id="deliveryPhone"
                  name="deliveryPhone"
                  value={formData.deliveryPhone}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="deliveryAddress" className="form-label">
                  Ulica i numer {formData.deliveryType === 'DOSTAWA' ? '(adres dostawy)' : '(adres kontaktowy)'}
                </label>
                <input
                  type="text"
                  id="deliveryAddress"
                  name="deliveryAddress"
                  value={formData.deliveryAddress}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="deliveryCity" className="form-label">
                    Miasto
                  </label>
                  <input
                    type="text"
                    id="deliveryCity"
                    name="deliveryCity"
                    value={formData.deliveryCity}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="deliveryPostalCode" className="form-label">
                    Kod pocztowy
                  </label>
                  <input
                    type="text"
                    id="deliveryPostalCode"
                    name="deliveryPostalCode"
                    value={formData.deliveryPostalCode}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="00-000"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={isLoading}
            >
              {isLoading ? 'Przetwarzanie...' : 'Przejdź do płatności'}
            </button>
          </form>

          <div className="order-summary">
            <h2>Podsumowanie zamówienia</h2>
            <div className="summary-items">
              {items.map((item) => (
                <div key={item.product.id} className="summary-item">
                  <span>
                    {item.product.name} x {item.quantity}
                  </span>
                  <span>{(item.product.price * item.quantity).toFixed(2)} zł</span>
                </div>
              ))}
            </div>
            <div className="summary-total-row">
              <span>Suma całkowita:</span>
              <span className="summary-total">{total.toFixed(2)} zł</span>
            </div>
            <div className="payment-info">
              <p>Płatność online przez Stripe</p>
              <p className="text-small">Bezpieczna i szyfrowana płatność</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

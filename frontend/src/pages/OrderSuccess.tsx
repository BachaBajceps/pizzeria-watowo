import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ordersAPI } from '../services/api';
import { useCartStore } from '../store/cartStore';
import './OrderSuccess.css';

const OrderSuccess = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const orderId = searchParams.get('order_id');
  const [isProcessing, setIsProcessing] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { clearCart } = useCartStore();

  useEffect(() => {
    const confirmPayment = async () => {
      if (!sessionId || !orderId) {
        setError('Brak wymaganych parametrów');
        setIsProcessing(false);
        return;
      }

      try {
        await ordersAPI.confirmPayment(sessionId, orderId);
        clearCart();
        setIsProcessing(false);
      } catch (err: any) {
        setError(err.response?.data?.error || 'Błąd podczas potwierdzania płatności');
        setIsProcessing(false);
      }
    };

    confirmPayment();
  }, [sessionId, orderId, clearCart]);

  if (isProcessing) {
    return (
      <div className="order-success-page">
        <div className="container">
          <div className="success-card">
            <div className="loading">Przetwarzanie płatności...</div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="order-success-page">
        <div className="container">
          <div className="success-card">
            <div className="error-icon">❌</div>
            <h1>Błąd płatności</h1>
            <p className="error-message">{error}</p>
            <Link to="/cart" className="btn btn-primary">
              Powrót do koszyka
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="order-success-page">
      <div className="container">
        <div className="success-card">
          <div className="success-icon">✓</div>
          <h1>Zamówienie złożone pomyślnie!</h1>
          <p>Dziękujemy za zamówienie. Płatność została zrealizowana.</p>
          <p className="info-text">
            Twoje zamówienie jest teraz w trakcie przygotowania.
          </p>
          <div className="action-buttons">
            <Link to="/orders" className="btn btn-primary">
              Moje zamówienia
            </Link>
            <Link to="/menu" className="btn btn-outline">
              Kontynuuj zakupy
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;

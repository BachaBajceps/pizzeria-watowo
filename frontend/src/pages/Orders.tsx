import { useEffect, useState } from 'react';
import { ordersAPI } from '../services/api';
import type { Order, OrderStatus } from '../types';
import './Orders.css';

const STATUS_LABELS: Record<OrderStatus, string> = {
  PRZYJETE: 'Przyjęte',
  PRZYGOTOWANIE: 'W przygotowaniu',
  GOTOWE: 'Gotowe',
  W_DOSTAWIE: 'W dostawie',
  ZREALIZOWANE: 'Zrealizowane',
};

const STATUS_CLASSES: Record<OrderStatus, string> = {
  PRZYJETE: 'badge-info',
  PRZYGOTOWANIE: 'badge-warning',
  GOTOWE: 'badge-success',
  W_DOSTAWIE: 'badge-warning',
  ZREALIZOWANE: 'badge-success',
};

const Orders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const data = await ordersAPI.getUserOrders();
      setOrders(data.orders);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Błąd pobierania zamówień');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleOrderDetails = (orderId: string) => {
    setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
  };

  if (isLoading) {
    return (
      <div className="orders-page">
        <div className="container">
          <div className="loading">Ładowanie zamówień...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="orders-page">
        <div className="container">
          <div className="error-message">{error}</div>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="orders-page">
        <div className="container">
          <h1 className="page-title">Moje zamówienia</h1>
          <div className="empty-orders">
            <p>Nie masz jeszcze żadnych zamówień</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="container">
        <h1 className="page-title">Moje zamówienia</h1>

        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header" onClick={() => toggleOrderDetails(order.id)}>
                <div className="order-info">
                  <h3>Zamówienie #{order.orderNumber}</h3>
                  <p className="order-date">
                    {new Date(order.createdAt).toLocaleDateString('pl-PL', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
                <div className="order-meta">
                  <span className={`badge ${STATUS_CLASSES[order.status]}`}>
                    {STATUS_LABELS[order.status]}
                  </span>
                  <span className="order-total">{order.totalAmount.toFixed(2)} zł</span>
                  <span className="expand-icon">
                    {expandedOrderId === order.id ? '▲' : '▼'}
                  </span>
                </div>
              </div>

              {expandedOrderId === order.id && (
                <div className="order-details">
                  <div className="order-delivery-info">
                    <h4>Informacje o dostawie</h4>
                    <p>
                      <strong>Typ:</strong>{' '}
                      {order.deliveryType === 'DOSTAWA' ? 'Dostawa' : 'Odbiór osobisty'}
                    </p>
                    <p>
                      <strong>Adres:</strong> {order.deliveryAddress}, {order.deliveryCity}{' '}
                      {order.deliveryPostalCode}
                    </p>
                    <p>
                      <strong>Telefon:</strong> {order.deliveryPhone}
                    </p>
                    <p>
                      <strong>Szacowany czas:</strong> {order.estimatedDeliveryTime} min
                    </p>
                  </div>

                  <div className="order-items-list">
                    <h4>Zamówione produkty</h4>
                    {order.orderItems.map((item) => (
                      <div key={item.id} className="order-item">
                        <span>
                          {item.product.name} x {item.quantity}
                        </span>
                        <span>{(item.price * item.quantity).toFixed(2)} zł</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Orders;

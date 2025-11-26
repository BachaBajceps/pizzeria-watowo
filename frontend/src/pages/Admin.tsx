import { useEffect, useState } from 'react';
import { ordersAPI } from '../services/api';
import type { Order, OrderStatus } from '../types';
import './Admin.css';

const STATUS_OPTIONS: OrderStatus[] = [
  'PRZYJETE',
  'PRZYGOTOWANIE',
  'GOTOWE',
  'W_DOSTAWIE',
  'ZREALIZOWANE',
];

const STATUS_LABELS: Record<OrderStatus, string> = {
  PRZYJETE: 'Przyjęte',
  PRZYGOTOWANIE: 'W przygotowaniu',
  GOTOWE: 'Gotowe',
  W_DOSTAWIE: 'W dostawie',
  ZREALIZOWANE: 'Zrealizowane',
};

const Admin = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filteredStatus, setFilteredStatus] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchOrders();
  }, [filteredStatus]);

  const fetchOrders = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await ordersAPI.getAllOrders(filteredStatus || undefined);
      setOrders(data.orders);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Błąd pobierania zamówień');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (orderId: string, newStatus: OrderStatus) => {
    try {
      await ordersAPI.updateOrderStatus(orderId, newStatus);
      // Aktualizacja lokalnego stanu
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order.id === orderId ? { ...order, status: newStatus } : order
        )
      );
    } catch (err: any) {
      alert(err.response?.data?.error || 'Błąd aktualizacji statusu');
    }
  };

  if (isLoading) {
    return (
      <div className="admin-page">
        <div className="container">
          <div className="loading">Ładowanie zamówień...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-page">
        <div className="container">
          <div className="error-message">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="container">
        <h1 className="page-title">Panel Administratora</h1>

        <div className="admin-controls">
          <div className="filter-controls">
            <label htmlFor="statusFilter">Filtruj po statusie:</label>
            <select
              id="statusFilter"
              value={filteredStatus}
              onChange={(e) => setFilteredStatus(e.target.value)}
              className="form-select"
            >
              <option value="">Wszystkie</option>
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {STATUS_LABELS[status]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="empty-orders">
            <p>Brak zamówień do wyświetlenia</p>
          </div>
        ) : (
          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Numer zamówienia</th>
                  <th>Klient</th>
                  <th>Data</th>
                  <th>Typ</th>
                  <th>Kwota</th>
                  <th>Status</th>
                  <th>Akcje</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>#{order.orderNumber}</td>
                    <td>
                      {order.user?.firstName} {order.user?.lastName}
                      <br />
                      <small>{order.user?.email}</small>
                    </td>
                    <td>
                      {new Date(order.createdAt).toLocaleDateString('pl-PL', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td>
                      {order.deliveryType === 'DOSTAWA' ? 'Dostawa' : 'Odbiór osobisty'}
                    </td>
                    <td>{order.totalAmount.toFixed(2)} zł</td>
                    <td>
                      <span className="status-badge">{STATUS_LABELS[order.status]}</span>
                    </td>
                    <td>
                      <select
                        value={order.status}
                        onChange={(e) =>
                          handleStatusChange(order.id, e.target.value as OrderStatus)
                        }
                        className="status-select"
                      >
                        {STATUS_OPTIONS.map((status) => (
                          <option key={status} value={status}>
                            {STATUS_LABELS[status]}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;

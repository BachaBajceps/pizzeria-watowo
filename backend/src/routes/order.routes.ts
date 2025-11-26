import { Router } from 'express';
import {
  createOrder,
  confirmPayment,
  getUserOrders,
  getOrder,
  getAllOrders,
  updateOrderStatus,
} from '../controllers/order.controller';
import { authenticateToken, requireAdmin } from '../middleware/auth';

const router = Router();

// Endpointy dla zalogowanych użytkowników
router.post('/', authenticateToken, createOrder);
router.post('/confirm-payment', authenticateToken, confirmPayment);
router.get('/my-orders', authenticateToken, getUserOrders);
router.get('/:id', authenticateToken, getOrder);

// Endpointy dla administratora
router.get('/admin/all', authenticateToken, requireAdmin, getAllOrders);
router.patch('/admin/:id/status', authenticateToken, requireAdmin, updateOrderStatus);

export default router;

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  role: 'USER' | 'ADMIN';
}

export interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  imageUrl: string | null;
  category: string;
  available: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  price: number;
  createdAt: string;
}

export type OrderStatus = 'PRZYJETE' | 'PRZYGOTOWANIE' | 'GOTOWE' | 'W_DOSTAWIE' | 'ZREALIZOWANE';
export type DeliveryType = 'ODBIOR_OSOBISTY' | 'DOSTAWA';

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  status: OrderStatus;
  deliveryType: DeliveryType;
  deliveryAddress: string;
  deliveryCity: string;
  deliveryPostalCode: string;
  deliveryPhone: string;
  totalAmount: number;
  stripePaymentId: string | null;
  paid: boolean;
  estimatedDeliveryTime: number;
  createdAt: string;
  updatedAt: string;
  orderItems: OrderItem[];
  user?: User;
}

export interface PaginationResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface CreateOrderData {
  items: { productId: string; quantity: number }[];
  deliveryType: DeliveryType;
  deliveryAddress: string;
  deliveryCity: string;
  deliveryPostalCode: string;
  deliveryPhone: string;
}

import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2025-11-17.clover',
});

const generateOrderNumber = () => {
  const timestamp = Date.now().toString().slice(-8);
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, '0');
  return `ORD${timestamp}${random}`;
};

export const createOrder = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Nieautoryzowany' });
    }

    const {
      items, // [{ productId, quantity }]
      deliveryType,
      deliveryAddress,
      deliveryCity,
      deliveryPostalCode,
      deliveryPhone,
    } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Brak produktów w zamówieniu' });
    }

    const productIds = items.map((item) => item.productId);
    const products = await prisma.product.findMany({
      where: {
        id: { in: productIds },
      },
    });

    let totalAmount = 0;
    const orderItems = items.map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) {
        throw new Error('Produkt nie znaleziony');
      }
      const itemTotal = product.price * item.quantity;
      totalAmount += itemTotal;
      return {
        productId: product.id,
        quantity: item.quantity,
        price: product.price,
      };
    });

    const order = await prisma.order.create({
      data: {
        orderNumber: generateOrderNumber(),
        userId: req.user.id,
        deliveryType,
        deliveryAddress,
        deliveryCity,
        deliveryPostalCode,
        deliveryPhone,
        totalAmount,
        estimatedDeliveryTime: deliveryType === 'DOSTAWA' ? 45 : 30,
        orderItems: {
          create: orderItems,
        },
      },
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
      },
    });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: orderItems.map((item) => {
        const product = products.find((p) => p.id === item.productId)!;
        return {
          price_data: {
            currency: 'pln',
            product_data: {
              name: product.name,
              description: product.description || undefined,
            },
            unit_amount: Math.round(product.price * 100),
          },
          quantity: item.quantity,
        };
      }),
      mode: 'payment',
      success_url: `${process.env.FRONTEND_URL}/order-success?session_id={CHECKOUT_SESSION_ID}&order_id=${order.id}`,
      cancel_url: `${process.env.FRONTEND_URL}/cart`,
      metadata: {
        orderId: order.id,
      },
    });

    await prisma.order.update({
      where: { id: order.id },
      data: { stripePaymentId: session.id },
    });

    res.status(201).json({
      order,
      checkoutUrl: session.url,
    });
  } catch (error) {
    console.error('Błąd tworzenia zamówienia:', error);
    res.status(500).json({ error: 'Błąd serwera podczas tworzenia zamówienia' });
  }
};

export const confirmPayment = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Nieautoryzowany' });
    }

    const { sessionId, orderId } = req.body;

    if (!sessionId || !orderId) {
      return res.status(400).json({ error: 'Brak wymaganych danych' });
    }

    const order = await prisma.order.findFirst({
      where: {
        id: orderId,
        userId: req.user.id
      },
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!order) {
      return res.status(404).json({ error: 'Zamówienie nie znalezione' });
    }

    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status === 'paid') {
      const updatedOrder = await prisma.order.update({
        where: { id: orderId },
        data: { paid: true },
        include: {
          orderItems: {
            include: {
              product: true,
            },
          },
        },
      });

      res.json({ success: true, order: updatedOrder });
    } else {
      res.status(400).json({ error: 'Płatność nie została zrealizowana' });
    }
  } catch (error) {
    console.error('Błąd potwierdzania płatności:', error);
    res.status(500).json({ error: 'Błąd serwera podczas potwierdzania płatności' });
  }
};

export const getUserOrders = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Nieautoryzowany' });
    }

    const orders = await prisma.order.findMany({
      where: { userId: req.user.id },
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ orders });
  } catch (error) {
    console.error('Błąd pobierania zamówień:', error);
    res.status(500).json({ error: 'Błąd serwera podczas pobierania zamówień' });
  }
};

export const getOrder = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Nieautoryzowany' });
    }

    const { id } = req.params;

    const order = await prisma.order.findFirst({
      where: {
        id,
        userId: req.user.id,
      },
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!order) {
      return res.status(404).json({ error: 'Zamówienie nie zostało znalezione' });
    }

    res.json(order);
  } catch (error) {
    console.error('Błąd pobierania zamówienia:', error);
    res.status(500).json({ error: 'Błąd serwera podczas pobierania zamówienia' });
  }
};

export const getAllOrders = async (req: Request, res: Response) => {
  try {
    const status = req.query.status as string;

    const where: any = {};
    if (status) {
      where.status = status;
    }

    const orders = await prisma.order.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            phone: true,
          },
        },
        orderItems: {
          include: {
            product: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ orders });
  } catch (error) {
    console.error('Błąd pobierania wszystkich zamówień:', error);
    res.status(500).json({ error: 'Błąd serwera podczas pobierania zamówień' });
  }
};

export const updateOrderStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ error: 'Status jest wymagany' });
    }

    const validStatuses = ['PRZYJETE', 'PRZYGOTOWANIE', 'GOTOWE', 'W_DOSTAWIE', 'ZREALIZOWANE'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Nieprawidłowy status' });
    }

    const order = await prisma.order.update({
      where: { id },
      data: { status },
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
      },
    });

    res.json(order);
  } catch (error) {
    console.error('Błąd aktualizacji statusu zamówienia:', error);
    res.status(500).json({ error: 'Błąd serwera podczas aktualizacji statusu' });
  }
};

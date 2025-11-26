import { Request, Response } from 'express';
import prisma from '../utils/prisma';

export const getProducts = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const sortBy = (req.query.sortBy as string) || 'name';
    const sortOrder = (req.query.sortOrder as string) || 'asc';
    const category = req.query.category as string;

    const skip = (page - 1) * limit;

    const where: any = { available: true };
    if (category) {
      where.category = category;
    }

    const orderBy: any = {};
    if (sortBy === 'name') {
      orderBy.name = sortOrder;
    } else if (sortBy === 'price') {
      orderBy.price = sortOrder;
    } else {
      orderBy.createdAt = sortOrder;
    }

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip,
        take: limit,
      }),
      prisma.product.count({ where }),
    ]);

    res.json({
      products,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Błąd pobierania produktów:', error);
    res.status(500).json({ error: 'Błąd serwera podczas pobierania produktów' });
  }
};

export const getProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const product = await prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      return res.status(404).json({ error: 'Produkt nie został znaleziony' });
    }

    res.json(product);
  } catch (error) {
    console.error('Błąd pobierania produktu:', error);
    res.status(500).json({ error: 'Błąd serwera podczas pobierania produktu' });
  }
};

export const getCategories = async (req: Request, res: Response) => {
  try {
    const categories = await prisma.product.findMany({
      where: { available: true },
      select: { category: true },
      distinct: ['category'],
    });

    res.json({
      categories: categories.map((c) => c.category),
    });
  } catch (error) {
    console.error('Błąd pobierania kategorii:', error);
    res.status(500).json({ error: 'Błąd serwera podczas pobierania kategorii' });
  }
};

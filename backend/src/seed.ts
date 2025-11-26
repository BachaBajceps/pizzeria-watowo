import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Rozpoczęcie seedowania bazy danych...');

  // Usunięcie istniejących danych
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();

  // Utworzenie użytkownika testowego
  const hashedPassword = await bcrypt.hash('password123', 10);

  const testUser = await prisma.user.create({
    data: {
      email: 'test@watowo.pl',
      password: hashedPassword,
      firstName: 'Jan',
      lastName: 'Kowalski',
      phone: '123456789',
      role: 'USER',
    },
  });

  // Utworzenie administratora
  const admin = await prisma.user.create({
    data: {
      email: 'admin@watowo.pl',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'Watowo',
      phone: '987654321',
      role: 'ADMIN',
    },
  });

  console.log('✅ Utworzono użytkowników testowych');

  // Pizze
  const pizzas = [
    {
      name: 'Margherita',
      description: 'Sos pomidorowy, mozzarella, bazylia',
      price: 25.00,
      category: 'Pizza',
      imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400',
    },
    {
      name: 'Pepperoni',
      description: 'Sos pomidorowy, mozzarella, pepperoni',
      price: 30.00,
      category: 'Pizza',
      imageUrl: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400',
    },
    {
      name: 'Capricciosa',
      description: 'Sos pomidorowy, mozzarella, szynka, pieczarki',
      price: 32.00,
      category: 'Pizza',
      imageUrl: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=400',
    },
    {
      name: 'Hawajska',
      description: 'Sos pomidorowy, mozzarella, szynka, ananas',
      price: 31.00,
      category: 'Pizza',
      imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
    },
    {
      name: 'Wegetariańska',
      description: 'Sos pomidorowy, mozzarella, papryka, cukinia, bakłażan, pieczarki',
      price: 29.00,
      category: 'Pizza',
      imageUrl: 'https://images.unsplash.com/photo-1511689660979-10d2b1aada49?w=400',
    },
    {
      name: 'Quattro Formaggi',
      description: 'Sos śmietanowy, mozzarella, gorgonzola, parmezan, ser kozi',
      price: 35.00,
      category: 'Pizza',
      imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400',
    },
    {
      name: 'Diavola',
      description: 'Sos pomidorowy, mozzarella, pikantne salami, papryczki chili',
      price: 33.00,
      category: 'Pizza',
      imageUrl: 'https://images.unsplash.com/photo-1595708684082-a173bb3a06c5?w=400',
    },
    {
      name: 'Prosciutto e Funghi',
      description: 'Sos pomidorowy, mozzarella, szynka dojrzewająca, świeże pieczarki',
      price: 36.00,
      category: 'Pizza',
      imageUrl: 'https://images.unsplash.com/photo-1598023696416-0193a0bcd302?w=400',
    },
    {
      name: 'Carbonara',
      description: 'Sos śmietanowy, mozzarella, boczek, jajko, parmezan',
      price: 34.00,
      category: 'Pizza',
      imageUrl: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=400',
    },
    {
      name: 'Mexicana',
      description: 'Sos pomidorowy, mozzarella, mięso mielone, kukurydza, papryka, jalapeño',
      price: 33.00,
      category: 'Pizza',
      imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
    },
    {
      name: 'Tonno',
      description: 'Sos pomidorowy, mozzarella, tuńczyk, cebula',
      price: 32.00,
      category: 'Pizza',
      imageUrl: 'https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?w=400',
    },
    {
      name: 'BBQ Chicken',
      description: 'Sos BBQ, mozzarella, kurczak, cebula, papryka',
      price: 35.00,
      category: 'Pizza',
      imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
    },
  ];

  await prisma.product.createMany({ data: pizzas });
  console.log('✅ Utworzono pizze');

  // Napoje
  const drinks = [
    {
      name: 'Coca-Cola 0.5L',
      description: 'Klasyczna Coca-Cola',
      price: 7.00,
      category: 'Napoje',
      imageUrl: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400',
    },
    {
      name: 'Sprite 0.5L',
      description: 'Orzeźwiający napój cytrynowy',
      price: 7.00,
      category: 'Napoje',
      imageUrl: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=400',
    },
    {
      name: 'Fanta 0.5L',
      description: 'Napój pomarańczowy',
      price: 7.00,
      category: 'Napoje',
      imageUrl: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=400',
    },
    {
      name: 'Woda mineralna 0.5L',
      description: 'Woda niegazowana',
      price: 5.00,
      category: 'Napoje',
      imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400',
    },
    {
      name: 'Sok pomarańczowy 0.3L',
      description: '100% sok pomarańczowy',
      price: 8.00,
      category: 'Napoje',
      imageUrl: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400',
    },
    {
      name: 'Sok jabłkowy 0.3L',
      description: '100% sok jabłkowy',
      price: 8.00,
      category: 'Napoje',
      imageUrl: 'https://images.unsplash.com/photo-1576673442511-7e39b6545c87?w=400',
    },
  ];

  await prisma.product.createMany({ data: drinks });
  console.log('✅ Utworzono napoje');

  // Dodatki
  const extras = [
    {
      name: 'Sos czosnkowy',
      description: 'Kremowy sos czosnkowy',
      price: 5.00,
      category: 'Dodatki',
      imageUrl: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=400',
    },
    {
      name: 'Sos BBQ',
      description: 'Pikantny sos BBQ',
      price: 5.00,
      category: 'Dodatki',
      imageUrl: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=400',
    },
    {
      name: 'Sos ostry',
      description: 'Bardzo ostry sos chili',
      price: 5.00,
      category: 'Dodatki',
      imageUrl: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=400',
    },
    {
      name: 'Frytki',
      description: 'Chrupiące frytki ziemniaczane',
      price: 12.00,
      category: 'Dodatki',
      imageUrl: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400',
    },
    {
      name: 'Nuggetsy kurczaka (6 szt.)',
      description: 'Chrupiące nuggetsy z kurczaka',
      price: 15.00,
      category: 'Dodatki',
      imageUrl: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400',
    },
    {
      name: 'Sałatka grecka',
      description: 'Świeża sałatka z fetą, oliwkami i pomidorami',
      price: 18.00,
      category: 'Dodatki',
      imageUrl: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400',
    },
  ];

  await prisma.product.createMany({ data: extras });
  console.log('✅ Utworzono dodatki');

  const totalProducts = await prisma.product.count();
  console.log(`\n✅ Seedowanie zakończone pomyślnie!`);
  console.log(`📊 Utworzono łącznie ${totalProducts} produktów`);
  console.log(`\n👤 Użytkownicy testowi:`);
  console.log(`   User: test@watowo.pl / password123`);
  console.log(`   Admin: admin@watowo.pl / password123`);
}

main()
  .catch((e) => {
    console.error('❌ Błąd podczas seedowania:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

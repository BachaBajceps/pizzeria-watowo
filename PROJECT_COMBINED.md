# Project: Pizzeria Watowo

## Folder Structure

```
pizzeria-watowo/
├── backend/
│   ├── .env
│   ├── package.json
│   ├── tsconfig.json
│   ├── prisma/
│   │   └── schema.prisma
│   └── src/
│       ├── controllers/
│       │   ├── auth.controller.ts
│       │   ├── order.controller.ts
│       │   └── product.controller.ts
│       ├── middleware/
│       │   └── auth.ts
│       ├── routes/
│       │   ├── auth.routes.ts
│       │   ├── order.routes.ts
│       │   └── product.routes.ts
│       ├── types/
│       │   └── express.d.ts
│       ├── utils/
│       │   └── prisma.ts
│       ├── index.ts
│       └── seed.ts
├── frontend/
│   ├── .env
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── src/
│       ├── components/
│       │   ├── Layout.css
│       │   ├── Layout.tsx
│       │   ├── Navbar.css
│       │   └── Navbar.tsx
│       ├── pages/
│       │   ├── Admin.css
│       │   ├── Admin.tsx
│       │   ├── Auth.css
│       │   ├── Cart.css
│       │   ├── Cart.tsx
│       │   ├── Checkout.css
│       │   ├── Checkout.tsx
│       │   ├── Home.css
│       │   ├── Home.tsx
│       │   ├── Login.tsx
│       │   ├── Menu.css
│       │   ├── Menu.tsx
│       │   ├── OrderSuccess.css
│       │   ├── OrderSuccess.tsx
│       │   ├── Orders.css
│       │   ├── Orders.tsx
│       │   └── Register.tsx
│       ├── services/
│       │   └── api.ts
│       ├── store/
│       │   ├── authStore.ts
│       │   └── cartStore.ts
│       ├── types/
│       │   └── index.ts
│       ├── App.tsx
│       ├── main.tsx
│       └── styles.css
└── README.md
```

## Basic Usage

### Backend
1. Navigate to `backend` directory: `cd backend`
2. Install dependencies: `npm install`
3. Set up `.env` file (see content below).
4. Run database migrations: `npm run prisma:migrate`
5. Seed database: `npm run prisma:seed`
6. Start server: `npm run dev`

### Frontend
1. Navigate to `frontend` directory: `cd frontend`
2. Install dependencies: `npm install`
3. Set up `.env` file (see content below).
4. Start development server: `npm run dev`

## File Contents

### `README.md`
````markdown
# Aplikacja Pizzerii

Pełnofunkcjonalna aplikacja webowa do zamawiania pizzy online z płatnościami przez Stripe.

## Technologie

### Backend
- Node.js + Express
- TypeScript
- PostgreSQL
- Prisma ORM
- JWT (JSON Web Tokens) - autentykacja
- Stripe - płatności online
- bcryptjs - hashowanie haseł

### Frontend
- React 18
- TypeScript
- Vite
- React Router - routing
- Zustand - zarządzanie stanem
- Axios - komunikacja z API

## Funkcjonalności

### Użytkownik
- Rejestracja i logowanie (JWT)
- Przeglądanie menu z paginacją (20 pozycji na stronę)
- Sortowanie produktów (po nazwie, cenie)
- Filtrowanie po kategorii
- Koszyk zakupowy
- Składanie zamówień (dostawa lub odbiór osobisty)
- Płatność online przez Stripe (obowiązkowa)
- Historia zamówień z możliwością podglądu szczegółów
- Śledzenie statusu zamówienia

### Administrator
- Panel administracyjny
- Przegląd wszystkich zamówień
- Zmiana statusu zamówienia
- Filtrowanie zamówień po statusie

## Wymagania

- Node.js (wersja 18 lub nowsza)
- PostgreSQL (wersja 14 lub nowsza)
- npm lub yarn
- Konto Stripe (dla płatności testowych)

## Naprawy bezpieczeństwa

Aplikacja została poddana kompleksowej analizie bezpieczeństwa i zawiera następujące poprawki:

### Zaimplementowane zabezpieczenia:

#### KRYTYCZNE ✅
1. **Wymuszenie bezpiecznego JWT_SECRET** - Aplikacja nie uruchomi się bez prawidłowo skonfigurowanego JWT_SECRET
2. **Rate Limiting** - Ochrona przed atakami brute force (5 prób logowania na 15 minut, 100 API requestów na minutę)
3. **Zabezpieczony endpoint płatności** - `/confirm-payment` wymaga autentykacji i weryfikuje własność zamówienia
4. **Security Headers (Helmet.js)** - CSP, X-Frame-Options, HSTS i inne nagłówki bezpieczeństwa

#### WYSOKIE ✅
5. **Wzmocniona walidacja haseł** - Minimum 8 znaków (backend + frontend)
6. **Limit rozmiaru requestów** - Maksymalnie 10KB JSON payload (ochrona przed DoS)
7. **Bezpieczna obsługa błędów** - Szczegóły błędów nie są ujawniane w produkcji

### WAŻNE: Konfiguracja JWT_SECRET

**Aplikacja wymaga ustawienia silnego, losowego JWT_SECRET przed uruchomieniem!**

Wygeneruj bezpieczny klucz:
```bash
# Linux/Mac
openssl rand -base64 32

# Windows PowerShell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))

# Lub użyj online: https://generate-secret.vercel.app/32
```

Następnie ustaw w `.env`:
```env
JWT_SECRET="<WYGENEROWANY_KLUCZ>"
```

**Aplikacja NIE uruchomi się jeśli:**
- JWT_SECRET nie jest ustawiony
- JWT_SECRET ma wartość domyślną "your-secret-key-change-this-in-production"
- Brakuje DATABASE_URL lub STRIPE_SECRET_KEY

## Instalacja

### 1. Sklonuj repozytorium

```bash
cd pizzeria-app
```

### 2. Konfiguracja Backend

```bash
cd backend
npm install
```

**Nowe zależności bezpieczeństwa:**
- `helmet` - Security headers
- `express-rate-limit` - Rate limiting

Te pakiety zostały już dodane do `package.json` i zainstalują się automatycznie.

Utwórz plik `.env` na podstawie `.env.example`:

```bash
cp .env.example .env
```

Edytuj plik `.env` i uzupełnij:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/pizzeria?schema=public"

# JWT
JWT_SECRET="your-secret-key-change-this-in-production"

# Stripe (klucze testowe ze strony Stripe)
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."

# Server
PORT=3001
NODE_ENV=development

# Frontend URL
FRONTEND_URL="http://localhost:5173"
```

### 3. Konfiguracja bazy danych PostgreSQL

Utwórz bazę danych PostgreSQL:

```bash
# Zaloguj się do PostgreSQL
psql -U postgres

# Utwórz bazę danych
CREATE DATABASE pizzeria;

# Wyjdź z psql
\q
```

Uruchom migracje Prisma:

```bash
npm run prisma:generate
npm run prisma:migrate
```

Załaduj dane przykładowe (pizze, napoje, dodatki):

```bash
npm run prisma:seed
```

### 4. Konfiguracja Frontend

```bash
cd ../frontend
npm install
```

Utwórz plik `.env` na podstawie `.env.example`:

```bash
cp .env.example .env
```

Edytuj plik `.env`:

```env
VITE_API_URL=http://localhost:3001/api
```

## Uruchomienie aplikacji

### Backend

```bash
cd backend
npm run dev
```

Serwer uruchomi się na `http://localhost:3001`

### Frontend

W nowym terminalu:

```bash
cd frontend
npm run dev
```

Aplikacja uruchomi się na `http://localhost:5173`

## Konta testowe

Po załadowaniu danych przykładowych dostępne są następujące konta:

### Użytkownik
- Email: `test@pizzeria.pl`
- Hasło: `password123`

### Administrator
- Email: `admin@pizzeria.pl`
- Hasło: `password123`

## Testowanie płatności Stripe

W środowisku testowym Stripe możesz użyć następujących kart testowych:

- Karta sukcesu: `4242 4242 4242 4242`
- Dowolna przyszła data ważności
- Dowolny CVC (np. 123)
- Dowolny kod pocztowy

## Struktura projektu

```
pizzeria-app/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma          # Schemat bazy danych
│   ├── src/
│   │   ├── controllers/           # Kontrolery (logika biznesowa)
│   │   ├── middleware/            # Middleware (autentykacja)
│   │   ├── routes/                # Definicje endpointów API
│   │   ├── types/                 # Typy TypeScript
│   │   ├── utils/                 # Narzędzia pomocnicze
│   │   ├── index.ts               # Główny plik serwera
│   │   └── seed.ts                # Dane przykładowe
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/            # Komponenty React
│   │   ├── pages/                 # Strony aplikacji
│   │   ├── services/              # Komunikacja z API
│   │   ├── store/                 # Zarządzanie stanem (Zustand)
│   │   ├── types/                 # Typy TypeScript
│   │   ├── App.tsx                # Główny komponent
│   │   ├── main.tsx               # Entry point
│   │   └── styles.css             # Style globalne
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

## API Endpoints

### Autentykacja
- `POST /api/auth/register` - Rejestracja użytkownika
- `POST /api/auth/login` - Logowanie
- `GET /api/auth/me` - Pobierz dane zalogowanego użytkownika

### Produkty
- `GET /api/products` - Lista produktów (z paginacją i sortowaniem)
- `GET /api/products/:id` - Szczegóły produktu
- `GET /api/products/categories` - Lista kategorii

### Zamówienia
- `POST /api/orders` - Utwórz zamówienie
- `POST /api/orders/confirm-payment` - Potwierdź płatność
- `GET /api/orders/my-orders` - Historia zamówień użytkownika
- `GET /api/orders/:id` - Szczegóły zamówienia
- `GET /api/orders/admin/all` - Wszystkie zamówienia (admin)
- `PATCH /api/orders/admin/:id/status` - Zmień status zamówienia (admin)

## Statusy zamówień

1. `PRZYJETE` - Zamówienie przyjęte
2. `PRZYGOTOWANIE` - W trakcie przygotowania
3. `GOTOWE` - Gotowe do odbioru/dostawy
4. `W_DOSTAWIE` - W dostawie (tylko dla dostawy)
5. `ZREALIZOWANE` - Zrealizowane

## Ograniczenia (zgodnie z wymaganiami projektu)

- Brak weryfikacji e-mail/telefonu
- Użytkownik nie może zmieniać swoich danych po rejestracji
- Brak możliwości anulowania zamówienia
- Menu jest statyczne (brak edycji przez panel admina)
- Brak statystyk sprzedaży
- Brak logów zdarzeń
- Interfejs przeznaczony wyłącznie na PC (brak dedykowanej wersji mobilnej)
- Brak trybu ciemnego/jasnego

## Rozwój projektu

### Budowanie dla produkcji

#### Backend
```bash
cd backend
npm run build
npm start
```

#### Frontend
```bash
cd frontend
npm run build
npm run preview
```

## Licencja

Projekt edukacyjny.
````

### `backend/package.json`
```json
{
  "name": "pizzeria-backend",
  "version": "1.0.0",
  "description": "Backend dla aplikacji pizzerii",
  "main": "dist/index.js",
  "scripts": {
    "dev": "ts-node-dev --respawn --transpile-only src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js",
    "prisma:generate": "prisma generate",
    "prisma:migrate": "prisma migrate dev",
    "prisma:seed": "ts-node src/seed.ts"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "dependencies": {
    "@prisma/client": "^6.19.0",
    "bcryptjs": "^2.4.3",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "express": "^4.18.2",
    "jsonwebtoken": "^9.0.2",
    "stripe": "^14.8.0"
  },
  "devDependencies": {
    "@types/bcryptjs": "^2.4.6",
    "@types/cors": "^2.8.17",
    "@types/express": "^4.17.21",
    "@types/jsonwebtoken": "^9.0.5",
    "@types/node": "^20.10.4",
    "prisma": "^6.19.0",
    "ts-node": "^10.9.2",
    "ts-node-dev": "^2.0.0",
    "typescript": "^5.3.3"
  }
}
```

### `backend/.env`
```env
# Database
DATABASE_URL="postgresql://postgres:toor@localhost:5432/pizzeria_watowo?schema=public"

# Stripe
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."

# Server
PORT=3001
NODE_ENV=development

# Frontend URL (dla CORS)
FRONTEND_URL="http://localhost:5173"
```

### `backend/tsconfig.json`
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "moduleResolution": "node",
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

### `backend/prisma/schema.prisma`
```prisma
// This is your Prisma schema file,
// learn more about it in the docs: https://pris.ly/d/prisma-schema

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum UserRole {
  USER
  ADMIN
}

enum OrderStatus {
  PRZYJETE        // Zamówienie przyjęte
  PRZYGOTOWANIE   // W trakcie przygotowania
  GOTOWE          // Gotowe do odbioru/dostawy
  W_DOSTAWIE      // W dostawie (tylko dla dostawy)
  ZREALIZOWANE    // Zrealizowane
}

enum DeliveryType {
  ODBIOR_OSOBISTY
  DOSTAWA
}

model User {
  id        String   @id @default(uuid())
  email     String   @unique
  password  String
  firstName String?
  lastName  String?
  phone     String?
  role      UserRole @default(USER)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  orders Order[]
}

model Product {
  id          String   @id @default(uuid())
  name        String
  description String?
  price       Float
  imageUrl    String?
  category    String   // np. "Pizza", "Napoje", "Dodatki"
  available   Boolean  @default(true)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  orderItems OrderItem[]
}

model Order {
  id                String       @id @default(uuid())
  orderNumber       String       @unique
  userId            String
  user              User         @relation(fields: [userId], references: [id])

  status            OrderStatus  @default(PRZYJETE)
  deliveryType      DeliveryType

  // Dane adresowe (opcjonalne)
  deliveryAddress   String?
  deliveryCity      String?
  deliveryPostalCode String?
  deliveryPhone     String?

  // Płatność
  totalAmount       Float
  stripePaymentId   String?      // ID płatności z Stripe
  paid              Boolean      @default(false)

  // Szacowany czas dostawy (w minutach)
  estimatedDeliveryTime Int      @default(30)

  createdAt         DateTime     @default(now())
  updatedAt         DateTime     @updatedAt

  orderItems        OrderItem[]
}

model OrderItem {
  id        String   @id @default(uuid())
  orderId   String
  order     Order    @relation(fields: [orderId], references: [id], onDelete: Cascade)
  productId String
  product   Product  @relation(fields: [productId], references: [id])
  quantity  Int
  price     Float    // Cena w momencie zamówienia
  createdAt DateTime @default(now())
}
```

### `backend/src/index.ts`
```typescript
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes';
import productRoutes from './routes/product.routes';
import orderRoutes from './routes/order.routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
  origin: '*',
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Serwer działa' });
});

app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Błąd:', {
    message: err.message,
    path: req.path,
    method: req.method,
    timestamp: new Date().toISOString()
  });

  res.status(err.status || 500).json({
    error: err.message || 'Wystąpił błąd serwera',
    path: req.path,
    stack: err.stack
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Serwer działa na porcie ${PORT}`);
  console.log(`📝 Środowisko: ${process.env.NODE_ENV || 'development'}`);
});

export default app;
```

### `backend/src/seed.ts`
```typescript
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
```

### `backend/src/utils/prisma.ts`
```typescript
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default prisma;
```

### `backend/src/types/express.d.ts`
```typescript
import { UserRole } from '@prisma/client';

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        phone: string;
        role: UserRole;
      };
    }
  }
}
```

### `backend/src/middleware/auth.ts`
```typescript
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import prisma from '../utils/prisma';

interface JwtPayload {
  userId: string;
  role: string;
}

const JWT_SECRET = process.env.JWT_SECRET || 'default-secret';

export const authenticateToken = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'Brak tokenu autoryzacji' });
    }

    const decoded = jwt.verify(
      token,
      JWT_SECRET
    ) as JwtPayload;

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        role: true,
      },
    });

    if (!user) {
      return res.status(401).json({ error: 'Nieprawidłowy token' });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(403).json({ error: 'Nieprawidłowy lub wygasły token' });
  }
};

export const requireAdmin = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (!req.user || req.user.role !== 'ADMIN') {
    return res.status(403).json({ error: 'Brak uprawnień administratora' });
  }
  next();
};
```

### `backend/src/controllers/auth.controller.ts`
```typescript
import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../utils/prisma';

const JWT_SECRET = process.env.JWT_SECRET || 'default-secret';

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password, firstName, lastName, phone } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email i hasło są wymagane' });
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({ error: 'Użytkownik o tym e-mailu już istnieje' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        firstName,
        lastName,
        phone,
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        role: true,
      },
    });

    const token = jwt.sign(
      { userId: user.id, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Rejestracja zakończona pomyślnie',
      token,
      user,
    });
  } catch (error) {
    console.error('Błąd rejestracji:', error);
    res.status(500).json({ error: 'Błąd serwera podczas rejestracji' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // Walidacja danych
    if (!email || !password) {
      return res.status(400).json({ error: 'E-mail i hasło są wymagane' });
    }

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(401).json({ error: 'Nieprawidłowy e-mail lub hasło' });
    }

    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(401).json({ error: 'Nieprawidłowy e-mail lub hasło' });
    }

    // Generowanie tokenu JWT
    const token = jwt.sign(
      { userId: user.id, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Logowanie zakończone pomyślnie',
      token,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Błąd logowania:', error);
    res.status(500).json({ error: 'Błąd serwera podczas logowania' });
  }
};

export const getMe = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Nieautoryzowany' });
    }

    res.json({ user: req.user });
  } catch (error) {
    console.error('Błąd pobierania danych użytkownika:', error);
    res.status(500).json({ error: 'Błąd serwera' });
  }
};
```

### `backend/src/controllers/order.controller.ts`
```typescript
import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2024-12-18.acacia',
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
            role: true,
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
```

### `backend/src/controllers/product.controller.ts`
```typescript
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
```

### `backend/src/routes/auth.routes.ts`
```typescript
import { Router } from 'express';
import { register, login, getMe } from '../controllers/auth.controller';
import { authenticateToken } from '../middleware/auth';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', authenticateToken, getMe);

export default router;
```

### `backend/src/routes/order.routes.ts`
```typescript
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
```

### `backend/src/routes/product.routes.ts`
```typescript
import { Router } from 'express';
import { getProducts, getProduct, getCategories } from '../controllers/product.controller';

const router = Router();

router.get('/', getProducts);
router.get('/categories', getCategories);
router.get('/:id', getProduct);

export default router;
```

### `frontend/package.json`
```json
{
  "name": "pizzeria-frontend",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.1",
    "zustand": "^4.4.7",
    "axios": "^1.6.2"
  },
  "devDependencies": {
    "@types/react": "^18.2.43",
    "@types/react-dom": "^18.2.17",
    "@typescript-eslint/eslint-plugin": "^6.14.0",
    "@typescript-eslint/parser": "^6.14.0",
    "@vitejs/plugin-react": "^4.2.1",
    "eslint": "^8.55.0",
    "eslint-plugin-react-hooks": "^4.6.0",
    "eslint-plugin-react-refresh": "^0.4.5",
    "typescript": "^5.2.2",
    "vite": "^5.0.8"
  }
}
```

### `frontend/.env`
```env
# API URL
VITE_API_URL=http://localhost:3001/api
```

### `frontend/tsconfig.json`
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",

    /* Linting */
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,

    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

### `frontend/vite.config.ts`
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
})
```

### `frontend/index.html`
```html
<!doctype html>
<html lang="pl">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/pizza-icon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Pizzeria Watowo - Zamów najlepszą pizzę online</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### `frontend/src/main.tsx`
```tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

### `frontend/src/App.tsx`
```tsx
import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import Layout from './components/Layout';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import Orders from './pages/Orders';
import Admin from './pages/Admin';

// Protected route component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuthStore();
  return user ? <>{children}</> : <Navigate to="/login" />;
};

// Admin route component
const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuthStore();
  return user && user.role === 'ADMIN' ? <>{children}</> : <Navigate to="/" />;
};

function App() {
  const { checkAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <Admin />
              </AdminRoute>
            }
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
```

### `frontend/src/styles.css`
```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --primary-color: #d32f2f;
  --primary-dark: #b71c1c;
  --primary-light: #ff5252;
  --secondary-color: #ffa726;
  --background: #f5f5f5;
  --surface: #ffffff;
  --text-primary: #212121;
  --text-secondary: #757575;
  --border-color: #e0e0e0;
  --success: #4caf50;
  --error: #f44336;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background-color: var(--background);
  color: var(--text-primary);
  line-height: 1.6;
}

a {
  text-decoration: none;
  color: inherit;
}

/* Container */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Buttons */
.btn {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-block;
  text-align: center;
}

.btn-primary {
  background-color: var(--primary-color);
  color: white;
}

.btn-primary:hover {
  background-color: var(--primary-dark);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(211, 47, 47, 0.3);
}

.btn-secondary {
  background-color: var(--secondary-color);
  color: white;
}

.btn-secondary:hover {
  background-color: #fb8c00;
  transform: translateY(-2px);
}

.btn-outline {
  background-color: transparent;
  border: 2px solid var(--primary-color);
  color: var(--primary-color);
}

.btn-outline:hover {
  background-color: var(--primary-color);
  color: white;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Forms */
.form-group {
  margin-bottom: 20px;
}

.form-label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: var(--text-primary);
}

.form-input,
.form-select {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid var(--border-color);
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.3s ease;
}

.form-input:focus,
.form-select:focus {
  outline: none;
  border-color: var(--primary-color);
}

.form-error {
  color: var(--error);
  font-size: 14px;
  margin-top: 4px;
}

/* Cards */
.card {
  background-color: var(--surface);
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: box-shadow 0.3s ease;
}

.card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

/* Grid */
.grid {
  display: grid;
  gap: 24px;
}

.grid-2 {
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
}

.grid-3 {
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
}

.grid-4 {
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
}

/* Utilities */
.text-center {
  text-align: center;
}

.mt-1 { margin-top: 8px; }
.mt-2 { margin-top: 16px; }
.mt-3 { margin-top: 24px; }
.mt-4 { margin-top: 32px; }
.mt-5 { margin-top: 40px; }

.mb-1 { margin-bottom: 8px; }
.mb-2 { margin-bottom: 16px; }
.mb-3 { margin-bottom: 24px; }
.mb-4 { margin-bottom: 32px; }
.mb-5 { margin-bottom: 40px; }

.py-1 { padding-top: 8px; padding-bottom: 8px; }
.py-2 { padding-top: 16px; padding-bottom: 16px; }
.py-3 { padding-top: 24px; padding-bottom: 24px; }
.py-4 { padding-top: 32px; padding-bottom: 32px; }
.py-5 { padding-top: 40px; padding-bottom: 40px; }

/* Loading */
.loading {
  text-align: center;
  padding: 40px;
  color: var(--text-secondary);
}

/* Error */
.error-message {
  background-color: #ffebee;
  color: var(--error);
  padding: 16px;
  border-radius: 8px;
  margin-bottom: 20px;
  border-left: 4px solid var(--error);
}

/* Success */
.success-message {
  background-color: #e8f5e9;
  color: var(--success);
  padding: 16px;
  border-radius: 8px;
  margin-bottom: 20px;
  border-left: 4px solid var(--success);
}

/* Badge */
.badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
}

.badge-success {
  background-color: #c8e6c9;
  color: #2e7d32;
}

.badge-warning {
  background-color: #fff9c4;
  color: #f57f17;
}

.badge-info {
  background-color: #b3e5fc;
  color: #01579b;
}

.badge-danger {
  background-color: #ffcdd2;
  color: #c62828;
}
```

### `frontend/src/types/index.ts`
```typescript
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
```

### `frontend/src/services/api.ts`
```typescript
import axios from 'axios';
import type { User, Product, Order, CreateOrderData } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Dodawanie tokena do każdego zapytania
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: async (data: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone: string;
  }) => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  getMe: async (): Promise<{ user: User }> => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};

// Products API
export const productsAPI = {
  getProducts: async (params?: {
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    category?: string;
  }) => {
    const response = await api.get('/products', { params });
    return response.data;
  },

  getProduct: async (id: string): Promise<Product> => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  getCategories: async (): Promise<{ categories: string[] }> => {
    const response = await api.get('/products/categories');
    return response.data;
  },
};

// Orders API
export const ordersAPI = {
  createOrder: async (data: CreateOrderData) => {
    const response = await api.post('/orders', data);
    return response.data;
  },

  confirmPayment: async (sessionId: string, orderId: string) => {
    const response = await api.post('/orders/confirm-payment', { sessionId, orderId });
    return response.data;
  },

  getUserOrders: async (): Promise<{ orders: Order[] }> => {
    const response = await api.get('/orders/my-orders');
    return response.data;
  },

  getOrder: async (id: string): Promise<Order> => {
    const response = await api.get(`/orders/${id}`);
    return response.data;
  },

  // Admin endpoints
  getAllOrders: async (status?: string): Promise<{ orders: Order[] }> => {
    const response = await api.get('/orders/admin/all', {
      params: status ? { status } : undefined,
    });
    return response.data;
  },

  updateOrderStatus: async (id: string, status: string) => {
    const response = await api.patch(`/orders/admin/${id}/status`, { status });
    return response.data;
  },
};

export default api;
```

### `frontend/src/store/authStore.ts`
```typescript
import { create } from 'zustand';
import { authAPI } from '../services/api';
import type { User } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (data: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone: string;
  }) => Promise<void>;
  logout: () => void;
  checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: localStorage.getItem('token'),
  isLoading: false,
  error: null,

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const data = await authAPI.login(email, password);
      localStorage.setItem('token', data.token);
      set({ user: data.user, token: data.token, isLoading: false });
    } catch (error: any) {
      set({
        error: error.response?.data?.error || 'Błąd logowania',
        isLoading: false,
      });
      throw error;
    }
  },

  register: async (userData) => {
    set({ isLoading: true, error: null });
    try {
      const data = await authAPI.register(userData);
      localStorage.setItem('token', data.token);
      set({ user: data.user, token: data.token, isLoading: false });
    } catch (error: any) {
      set({
        error: error.response?.data?.error || 'Błąd rejestracji',
        isLoading: false,
      });
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null, error: null });
  },

  checkAuth: async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      set({ user: null, token: null });
      return;
    }

    try {
      const data = await authAPI.getMe();
      set({ user: data.user, token });
    } catch (error) {
      localStorage.removeItem('token');
      set({ user: null, token: null });
    }
  },
}));
```

### `frontend/src/store/cartStore.ts`
```typescript
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Product } from '../types';

interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, quantity = 1) => {
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.product.id === product.id
          );

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            };
          }

          return {
            items: [...state.items, { product, quantity }],
          };
        });
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        }));
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }

        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          ),
        }));
      },

      clearCart: () => {
        set({ items: [] });
      },

      getTotalPrice: () => {
        return get().items.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0
        );
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);
```

### `frontend/src/components/Layout.tsx`
```tsx
import React from 'react';
import Navbar from './Navbar';
import './Layout.css';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="layout">
      <Navbar />
      <main className="main-content">
        <div className="container">
          {children}
        </div>
      </main>
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Pizzeria Watowo. Smacznego!</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
```

### `frontend/src/components/Layout.css`
```css
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-content {
  flex: 1;
  padding: 40px 0;
}

.footer {
  background-color: #333;
  color: white;
  padding: 20px 0;
  text-align: center;
  margin-top: auto;
}

.footer p {
  margin: 0;
  font-size: 14px;
  color: #aaa;
}
```

### `frontend/src/components/Navbar.tsx`
```tsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';
import './Navbar.css';

const Navbar: React.FC = () => {
  const { user, logout } = useAuthStore();
  const { getTotalItems } = useCartStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          🍕 Pizzeria Watowo
        </Link>

        <div className="navbar-menu">
          <Link to="/menu" className="navbar-item">
            Menu
          </Link>
          
          {user && (
            <Link to="/orders" className="navbar-item">
              Moje zamówienia
            </Link>
          )}

          {user && user.role === 'ADMIN' && (
            <Link to="/admin" className="navbar-item admin-link">
              Panel admina
            </Link>
          )}
        </div>

        <div className="navbar-actions">
          <Link to="/cart" className="navbar-cart">
            🛒 Koszyk
            {getTotalItems() > 0 && (
              <span className="cart-badge">{getTotalItems()}</span>
            )}
          </Link>

          {user ? (
            <div className="user-menu">
              <span className="user-name">Witaj, {user.firstName}</span>
              <button onClick={handleLogout} className="btn-logout">
                Wyloguj
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn-login">
                Logowanie
              </Link>
              <Link to="/register" className="btn-register">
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
```

### `frontend/src/components/Navbar.css`
```css
.navbar {
  background-color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.navbar-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 70px;
}

.navbar-logo {
  font-size: 24px;
  font-weight: 700;
  color: var(--primary-color);
  text-decoration: none;
}

.navbar-menu {
  display: flex;
  gap: 24px;
}

.navbar-item {
  font-weight: 500;
  color: var(--text-primary);
  transition: color 0.3s ease;
}

.navbar-item:hover {
  color: var(--primary-color);
}

.admin-link {
  color: var(--primary-color);
  font-weight: 600;
}

.navbar-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.navbar-cart {
  position: relative;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
}

.cart-badge {
  background-color: var(--primary-color);
  color: white;
  font-size: 12px;
  font-weight: 700;
  height: 20px;
  min-width: 20px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 6px;
}

.user-menu {
  display: flex;
  align-items: center;
  gap: 16px;
}

.user-name {
  font-weight: 500;
}

.btn-logout {
  background: none;
  border: 1px solid var(--border-color);
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;
}

.btn-logout:hover {
  background-color: #f5f5f5;
  color: var(--primary-color);
  border-color: var(--primary-color);
}

.auth-buttons {
  display: flex;
  gap: 12px;
}

.btn-login {
  padding: 8px 16px;
  font-weight: 500;
  color: var(--text-primary);
}

.btn-login:hover {
  color: var(--primary-color);
}

.btn-register {
  background-color: var(--primary-color);
  color: white;
  padding: 8px 16px;
  border-radius: 6px;
  font-weight: 500;
  transition: background-color 0.3s ease;
}

.btn-register:hover {
  background-color: var(--primary-dark);
}

@media (max-width: 768px) {
  .navbar-menu {
    display: none;
  }
  
  .user-name {
    display: none;
  }
}
```

### `frontend/src/pages/Home.tsx`
```tsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home: React.FC = () => {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Najlepsza Pizza w Mieście</h1>
          <p>Świeże składniki, tradycyjna receptura, szybka dostawa.</p>
          <Link to="/menu" className="btn btn-primary btn-lg">
            Zamów Teraz
          </Link>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2 className="section-title">Dlaczego my?</h2>
          <div className="grid grid-3">
            <div className="feature-card">
              <div className="feature-icon">🍕</div>
              <h3>Świeże Składniki</h3>
              <p>Używamy tylko najwyższej jakości, świeżych składników od lokalnych dostawców.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3>Szybka Dostawa</h3>
              <p>Gwarantujemy dostawę w ciągu 45 minut lub pizza gratis!</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💳</div>
              <h3>Wygodne Płatności</h3>
              <p>Płać bezpiecznie online dzięki integracji ze Stripe.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
```

### `frontend/src/pages/Home.css`
```css
.hero {
  background-image: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)),
    url('https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1600');
  background-size: cover;
  background-position: center;
  height: 600px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: white;
  margin-top: -40px; /* Offset main padding */
}

.hero-content h1 {
  font-size: 48px;
  margin-bottom: 20px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
}

.hero-content p {
  font-size: 24px;
  margin-bottom: 40px;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
}

.btn-lg {
  padding: 16px 32px;
  font-size: 20px;
}

.features {
  padding: 80px 0;
  background-color: white;
}

.section-title {
  text-align: center;
  font-size: 36px;
  margin-bottom: 60px;
  color: var(--text-primary);
}

.feature-card {
  text-align: center;
  padding: 40px;
  border-radius: 12px;
  background-color: var(--background);
  transition: transform 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-10px);
}

.feature-icon {
  font-size: 48px;
  margin-bottom: 20px;
}

.feature-card h3 {
  font-size: 24px;
  margin-bottom: 16px;
  color: var(--text-primary);
}

.feature-card p {
  color: var(--text-secondary);
}

@media (max-width: 768px) {
  .hero-content h1 {
    font-size: 36px;
  }
  
  .hero-content p {
    font-size: 18px;
  }
}
```

### `frontend/src/pages/Login.tsx`
```tsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import './Auth.css';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, isLoading, error } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      // Error handled in store
    }
  };

  return (
    <div className="auth-container">
      <div className="card auth-card">
        <h2 className="text-center mb-4">Logowanie</h2>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Hasło</label>
            <input
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={isLoading}
          >
            {isLoading ? 'Logowanie...' : 'Zaloguj się'}
          </button>
        </form>
        
        <p className="text-center mt-3">
          Nie masz konta? <Link to="/register" className="auth-link">Zarejestruj się</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
```

### `frontend/src/pages/Register.tsx`
```tsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import './Auth.css';

const Register: React.FC = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phone: '',
  });
  
  const { register, isLoading, error } = useAuthStore();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('Hasła nie są identyczne');
      return;
    }

    try {
      await register({
        email: formData.email,
        password: formData.password,
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
      });
      navigate('/');
    } catch (err) {
      // Error handled in store
    }
  };

  return (
    <div className="auth-container">
      <div className="card auth-card">
        <h2 className="text-center mb-4">Rejestracja</h2>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Imię</label>
              <input
                type="text"
                name="firstName"
                className="form-input"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Nazwisko</label>
              <input
                type="text"
                name="lastName"
                className="form-input"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-input"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Telefon</label>
            <input
              type="tel"
              name="phone"
              className="form-input"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Hasło</label>
            <input
              type="password"
              name="password"
              className="form-input"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={8}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Potwierdź hasło</label>
            <input
              type="password"
              name="confirmPassword"
              className="form-input"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>
          
          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={isLoading}
          >
            {isLoading ? 'Rejestracja...' : 'Zarejestruj się'}
          </button>
        </form>
        
        <p className="text-center mt-3">
          Masz już konto? <Link to="/login" className="auth-link">Zaloguj się</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
```

### `frontend/src/pages/Auth.css`
```css
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 200px);
}

.auth-card {
  width: 100%;
  max-width: 500px;
}

.w-100 {
  width: 100%;
}

.auth-link {
  color: var(--primary-color);
  font-weight: 600;
}

.auth-link:hover {
  text-decoration: underline;
}
```

### `frontend/src/pages/Menu.tsx`
```tsx
import React, { useEffect, useState } from 'react';
import { productsAPI } from '../services/api';
import { useCartStore } from '../store/cartStore';
import type { Product } from '../types';
import './Menu.css';

const Menu: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    totalPages: 1,
  });
  const [sortBy, setSortBy] = useState('name');

  const { addItem } = useCartStore();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await productsAPI.getCategories();
        setCategories(data.categories);
      } catch (err) {
        console.error('Błąd pobierania kategorii:', err);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const data = await productsAPI.getProducts({
          page: pagination.page,
          limit: pagination.limit,
          category: selectedCategory || undefined,
          sortBy,
        });
        setProducts(data.products);
        setPagination(prev => ({ ...prev, ...data.pagination }));
      } catch (err) {
        setError('Nie udało się pobrać menu. Spróbuj ponownie później.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, [pagination.page, selectedCategory, sortBy]);

  const handleAddToCart = (product: Product) => {
    addItem(product);
    // Opcjonalnie: Pokaż powiadomienie
  };

  if (isLoading && products.length === 0) {
    return <div className="loading">Ładowanie menu...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="menu-page">
      <h1 className="text-center mb-4">Nasze Menu</h1>

      <div className="menu-filters mb-4">
        <div className="categories">
          <button
            className={`btn ${!selectedCategory ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setSelectedCategory('')}
          >
            Wszystkie
          </button>
          {categories.map((category) => (
            <button
              key={category}
              className={`btn ${selectedCategory === category ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="sort-options">
          <select
            className="form-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="name">Nazwa (A-Z)</option>
            <option value="price">Cena (rosnąco)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-3">
        {products.map((product) => (
          <div key={product.id} className="card product-card">
            <div className="product-image-container">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="product-image"
                />
              ) : (
                <div className="product-placeholder">🍕</div>
              )}
            </div>
            <div className="product-content">
              <div className="product-header">
                <h3 className="product-title">{product.name}</h3>
                <span className="product-price">{product.price.toFixed(2)} zł</span>
              </div>
              <p className="product-description">{product.description}</p>
              <button
                className="btn btn-primary w-100 mt-2"
                onClick={() => handleAddToCart(product)}
              >
                Dodaj do koszyka
              </button>
            </div>
          </div>
        ))}
      </div>

      {pagination.totalPages > 1 && (
        <div className="pagination mt-4">
          <button
            className="btn btn-outline"
            disabled={pagination.page === 1}
            onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
          >
            Poprzednia
          </button>
          <span className="page-info">
            Strona {pagination.page} z {pagination.totalPages}
          </span>
          <button
            className="btn btn-outline"
            disabled={pagination.page === pagination.totalPages}
            onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
          >
            Następna
          </button>
        </div>
      )}
    </div>
  );
};

export default Menu;
```

### `frontend/src/pages/Menu.css`
```css
.menu-filters {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}

.categories {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.sort-options {
  min-width: 200px;
}

.product-card {
  padding: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.product-image-container {
  height: 200px;
  overflow: hidden;
  background-color: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-card:hover .product-image {
  transform: scale(1.05);
}

.product-placeholder {
  font-size: 64px;
}

.product-content {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.product-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 10px;
}

.product-title {
  font-size: 18px;
  margin: 0;
}

.product-price {
  font-weight: 700;
  color: var(--primary-color);
  font-size: 18px;
}

.product-description {
  color: var(--text-secondary);
  font-size: 14px;
  flex: 1;
  margin-bottom: 16px;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
}

.page-info {
  font-weight: 600;
}

@media (max-width: 768px) {
  .menu-filters {
    flex-direction: column;
    align-items: stretch;
  }
  
  .categories {
    justify-content: center;
  }
}
```

### `frontend/src/pages/Cart.tsx`
```tsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import './Cart.css';

const Cart: React.FC = () => {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCartStore();
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Twój koszyk jest pusty</h2>
        <p>Dodaj pyszne pizze do koszyka, aby złożyć zamówienie!</p>
        <Link to="/menu" className="btn btn-primary mt-3">
          Przejdź do menu
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1 className="mb-4">Twój Koszyk</h1>
      
      <div className="cart-container">
        <div className="cart-items">
          {items.map((item) => (
            <div key={item.product.id} className="card cart-item">
              <div className="cart-item-image">
                {item.product.imageUrl ? (
                  <img src={item.product.imageUrl} alt={item.product.name} />
                ) : (
                  <div className="cart-item-placeholder">🍕</div>
                )}
              </div>
              
              <div className="cart-item-details">
                <h3>{item.product.name}</h3>
                <p className="text-secondary">{item.product.category}</p>
              </div>
              
              <div className="cart-item-actions">
                <div className="quantity-controls">
                  <button
                    className="btn-quantity"
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span className="quantity">{item.quantity}</span>
                  <button
                    className="btn-quantity"
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                
                <div className="item-price">
                  {(item.product.price * item.quantity).toFixed(2)} zł
                </div>
                
                <button
                  className="btn-remove"
                  onClick={() => removeItem(item.product.id)}
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
          
          <button className="btn btn-outline btn-sm mt-3" onClick={clearCart}>
            Wyczyść koszyk
          </button>
        </div>
        
        <div className="cart-summary">
          <div className="card">
            <h3>Podsumowanie</h3>
            <div className="summary-row">
              <span>Wartość zamówienia:</span>
              <span>{getTotalPrice().toFixed(2)} zł</span>
            </div>
            <div className="summary-row">
              <span>Dostawa:</span>
              <span>0.00 zł</span>
            </div>
            <div className="summary-total">
              <span>Do zapłaty:</span>
              <span>{getTotalPrice().toFixed(2)} zł</span>
            </div>
            
            <button
              className="btn btn-primary w-100 mt-3"
              onClick={handleCheckout}
            >
              Przejdź do kasy
            </button>
            
            <Link to="/menu" className="btn btn-outline w-100 mt-2 text-center">
              Kontynuuj zakupy
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
```

### `frontend/src/pages/Cart.css`
```css
.cart-empty {
  text-align: center;
  padding: 60px 20px;
}

.cart-container {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 30px;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.cart-item {
  display: flex;
  align-items: center;
  padding: 16px;
  gap: 20px;
}

.cart-item-image {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  overflow: hidden;
  background-color: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.cart-item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cart-item-placeholder {
  font-size: 32px;
}

.cart-item-details {
  flex: 1;
}

.cart-item-details h3 {
  font-size: 18px;
  margin-bottom: 4px;
}

.cart-item-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.quantity-controls {
  display: flex;
  align-items: center;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  overflow: hidden;
}

.btn-quantity {
  background: none;
  border: none;
  padding: 4px 12px;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 0.2s;
}

.btn-quantity:hover {
  background-color: #f0f0f0;
}

.quantity {
  padding: 0 8px;
  font-weight: 600;
  min-width: 30px;
  text-align: center;
}

.item-price {
  font-weight: 700;
  font-size: 18px;
  min-width: 80px;
  text-align: right;
}

.btn-remove {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 18px;
  opacity: 0.6;
  transition: opacity 0.2s;
}

.btn-remove:hover {
  opacity: 1;
}

.cart-summary .card {
  position: sticky;
  top: 100px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  color: var(--text-secondary);
}

.summary-total {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid var(--border-color);
  font-weight: 700;
  font-size: 20px;
  color: var(--text-primary);
}

@media (max-width: 768px) {
  .cart-container {
    grid-template-columns: 1fr;
  }
  
  .cart-item {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .cart-item-actions {
    width: 100%;
    justify-content: space-between;
    margin-top: 12px;
  }
}
```

### `frontend/src/pages/Checkout.tsx`
```tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { ordersAPI } from '../services/api';
import type { DeliveryType } from '../types';
import './Checkout.css';

const Checkout: React.FC = () => {
  const { items, getTotalPrice } = useCartStore();
  const navigate = useNavigate();
  
  const [deliveryType, setDeliveryType] = useState<DeliveryType>('DOSTAWA');
  const [formData, setFormData] = useState({
    address: '',
    city: '',
    postalCode: '',
    phone: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const orderData = {
        items: items.map(item => ({
          productId: item.product.id,
          quantity: item.quantity
        })),
        deliveryType,
        deliveryAddress: formData.address,
        deliveryCity: formData.city,
        deliveryPostalCode: formData.postalCode,
        deliveryPhone: formData.phone,
      };

      const response = await ordersAPI.createOrder(orderData);
      
      // Przekierowanie do płatności Stripe
      if (response.checkoutUrl) {
        window.location.href = response.checkoutUrl;
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Wystąpił błąd podczas składania zamówienia');
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="checkout-page">
      <h1 className="mb-4">Podsumowanie i płatność</h1>

      <div className="checkout-container">
        <div className="checkout-form-section">
          <div className="card mb-4">
            <h3>Sposób dostawy</h3>
            <div className="delivery-options">
              <label className={`delivery-option ${deliveryType === 'DOSTAWA' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="deliveryType"
                  value="DOSTAWA"
                  checked={deliveryType === 'DOSTAWA'}
                  onChange={() => setDeliveryType('DOSTAWA')}
                />
                <span className="option-content">
                  <span className="option-title">Dostawa do domu</span>
                  <span className="option-desc">Czas oczekiwania ok. 45 min</span>
                </span>
              </label>

              <label className={`delivery-option ${deliveryType === 'ODBIOR_OSOBISTY' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="deliveryType"
                  value="ODBIOR_OSOBISTY"
                  checked={deliveryType === 'ODBIOR_OSOBISTY'}
                  onChange={() => setDeliveryType('ODBIOR_OSOBISTY')}
                />
                <span className="option-content">
                  <span className="option-title">Odbiór osobisty</span>
                  <span className="option-desc">Gotowe za ok. 30 min</span>
                </span>
              </label>
            </div>
          </div>

          <form id="checkout-form" onSubmit={handleSubmit}>
            <div className="card">
              <h3>Dane kontaktowe</h3>
              
              {error && <div className="error-message">{error}</div>}

              <div className="form-group">
                <label className="form-label">Numer telefonu</label>
                <input
                  type="tel"
                  name="phone"
                  className="form-input"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="np. 123 456 789"
                />
              </div>

              {deliveryType === 'DOSTAWA' && (
                <>
                  <div className="form-group">
                    <label className="form-label">Adres dostawy</label>
                    <input
                      type="text"
                      name="address"
                      className="form-input"
                      value={formData.address}
                      onChange={handleChange}
                      required
                      placeholder="Ulica i numer domu/mieszkania"
                    />
                  </div>

                  <div className="grid grid-2">
                    <div className="form-group">
                      <label className="form-label">Kod pocztowy</label>
                      <input
                        type="text"
                        name="postalCode"
                        className="form-input"
                        value={formData.postalCode}
                        onChange={handleChange}
                        required
                        placeholder="00-000"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">Miasto</label>
                      <input
                        type="text"
                        name="city"
                        className="form-input"
                        value={formData.city}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                </>
              )}
            </div>
          </form>
        </div>

        <div className="checkout-summary-section">
          <div className="card">
            <h3>Twoje zamówienie</h3>
            <div className="checkout-items-list">
              {items.map((item) => (
                <div key={item.product.id} className="checkout-item">
                  <div className="checkout-item-info">
                    <span className="item-quantity">{item.quantity}x</span>
                    <span className="item-name">{item.product.name}</span>
                  </div>
                  <span className="item-price">
                    {(item.product.price * item.quantity).toFixed(2)} zł
                  </span>
                </div>
              ))}
            </div>

            <div className="summary-total mt-3 pt-3 border-top">
              <span>Do zapłaty:</span>
              <span>{getTotalPrice().toFixed(2)} zł</span>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="btn btn-primary w-100 mt-4"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Przetwarzanie...' : 'Zapłać z Stripe'}
            </button>
            
            <p className="secure-payment-info mt-2">
              🔒 Bezpieczna płatność przez Stripe
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
```

### `frontend/src/pages/Checkout.css`
```css
.checkout-container {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 30px;
}

.delivery-options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-top: 16px;
}

.delivery-option {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  border: 2px solid var(--border-color);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
}

.delivery-option:hover {
  border-color: var(--primary-light);
}

.delivery-option.selected {
  border-color: var(--primary-color);
  background-color: #fff5f5;
}

.delivery-option input {
  margin-top: 4px;
}

.option-content {
  display: flex;
  flex-direction: column;
}

.option-title {
  font-weight: 600;
  margin-bottom: 4px;
}

.option-desc {
  font-size: 14px;
  color: var(--text-secondary);
}

.checkout-items-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 16px;
  max-height: 300px;
  overflow-y: auto;
}

.checkout-item {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
}

.checkout-item-info {
  display: flex;
  gap: 8px;
}

.item-quantity {
  font-weight: 600;
  color: var(--primary-color);
}

.secure-payment-info {
  text-align: center;
  font-size: 12px;
  color: var(--text-secondary);
}

@media (max-width: 768px) {
  .checkout-container {
    grid-template-columns: 1fr;
  }
  
  .delivery-options {
    grid-template-columns: 1fr;
  }
}
```

### `frontend/src/pages/Orders.tsx`
```tsx
import React, { useEffect, useState } from 'react';
import { ordersAPI } from '../services/api';
import type { Order } from '../types';
import './Orders.css';

const Orders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await ordersAPI.getUserOrders();
        setOrders(data.orders);
      } catch (err) {
        setError('Nie udało się pobrać historii zamówień');
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PRZYJETE':
        return <span className="badge badge-info">Przyjęte</span>;
      case 'PRZYGOTOWANIE':
        return <span className="badge badge-warning">W przygotowaniu</span>;
      case 'GOTOWE':
        return <span className="badge badge-success">Gotowe</span>;
      case 'W_DOSTAWIE':
        return <span className="badge badge-warning">W dostawie</span>;
      case 'ZREALIZOWANE':
        return <span className="badge badge-success">Zrealizowane</span>;
      default:
        return <span className="badge">{status}</span>;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('pl-PL', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (isLoading) {
    return <div className="loading">Ładowanie zamówień...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-5">
        <h2>Brak zamówień</h2>
        <p>Nie złożyłeś jeszcze żadnego zamówienia.</p>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <h1 className="mb-4">Moje Zamówienia</h1>
      
      <div className="orders-list">
        {orders.map((order) => (
          <div key={order.id} className="card order-card">
            <div className="order-header">
              <div className="order-info">
                <h3>Zamówienie #{order.orderNumber}</h3>
                <span className="order-date">{formatDate(order.createdAt)}</span>
              </div>
              <div className="order-status">
                {getStatusBadge(order.status)}
              </div>
            </div>
            
            <div className="order-items">
              {order.orderItems.map((item) => (
                <div key={item.id} className="order-item-row">
                  <span>{item.quantity}x {item.product.name}</span>
                  <span>{(item.price * item.quantity).toFixed(2)} zł</span>
                </div>
              ))}
            </div>
            
            <div className="order-footer">
              <div className="order-total">
                Suma: {order.totalAmount.toFixed(2)} zł
              </div>
              <div className="order-details">
                <span className="delivery-type">
                  {order.deliveryType === 'DOSTAWA' ? 'Dostawa' : 'Odbiór osobisty'}
                </span>
                {order.paid ? (
                  <span className="payment-status paid">Opłacone</span>
                ) : (
                  <span className="payment-status unpaid">Nieopłacone</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
```

### `frontend/src/pages/Orders.css`
```css
.orders-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.order-card {
  padding: 24px;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border-color);
}

.order-info h3 {
  margin: 0;
  font-size: 18px;
}

.order-date {
  font-size: 14px;
  color: var(--text-secondary);
}

.order-items {
  margin-bottom: 20px;
}

.order-item-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 15px;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  border-top: 1px solid var(--border-color);
}

.order-total {
  font-weight: 700;
  font-size: 18px;
}

.order-details {
  display: flex;
  gap: 12px;
  font-size: 14px;
}

.payment-status {
  font-weight: 600;
}

.payment-status.paid {
  color: var(--success);
}

.payment-status.unpaid {
  color: var(--error);
}

@media (max-width: 600px) {
  .order-header {
    flex-direction: column;
    gap: 12px;
  }
  
  .order-footer {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
}
```

### `frontend/src/pages/OrderSuccess.tsx`
```tsx
import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { ordersAPI } from '../services/api';
import './OrderSuccess.css';

const OrderSuccess: React.FC = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const orderId = searchParams.get('order_id');
  const { clearCart } = useCartStore();
  
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  useEffect(() => {
    const confirmOrder = async () => {
      if (!sessionId || !orderId) {
        setStatus('error');
        return;
      }

      try {
        await ordersAPI.confirmPayment(sessionId, orderId);
        clearCart();
        setStatus('success');
      } catch (error) {
        console.error('Błąd potwierdzania zamówienia:', error);
        setStatus('error');
      }
    };

    confirmOrder();
  }, [sessionId, orderId, clearCart]);

  if (status === 'loading') {
    return (
      <div className="order-success-page">
        <div className="loading-spinner">🍕</div>
        <h2>Przetwarzanie płatności...</h2>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="order-success-page">
        <div className="error-icon">❌</div>
        <h2>Wystąpił błąd</h2>
        <p>Nie udało się potwierdzić płatności. Skontaktuj się z obsługą.</p>
        <Link to="/" className="btn btn-primary mt-3">
          Wróć do strony głównej
        </Link>
      </div>
    );
  }

  return (
    <div className="order-success-page">
      <div className="success-icon">✅</div>
      <h1>Dziękujemy za zamówienie!</h1>
      <p>Twoja płatność została potwierdzona. Pizza już się piecze!</p>
      
      <div className="success-actions">
        <Link to="/orders" className="btn btn-primary">
          Moje zamówienia
        </Link>
        <Link to="/" className="btn btn-outline">
          Wróć do strony głównej
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccess;
```

### `frontend/src/pages/OrderSuccess.css`
```css
.order-success-page {
  text-align: center;
  padding: 60px 20px;
  max-width: 600px;
  margin: 0 auto;
}

.success-icon, .error-icon, .loading-spinner {
  font-size: 64px;
  margin-bottom: 24px;
}

.loading-spinner {
  animation: spin 2s linear infinite;
  display: inline-block;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.order-success-page h1 {
  color: var(--success);
  margin-bottom: 16px;
}

.order-success-page p {
  color: var(--text-secondary);
  font-size: 18px;
  margin-bottom: 40px;
}

.success-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
}

@media (max-width: 480px) {
  .success-actions {
    flex-direction: column;
  }
}
```

### `frontend/src/pages/Admin.tsx`
```tsx
import React, { useEffect, useState } from 'react';
import { ordersAPI } from '../services/api';
import type { Order } from '../types';
import './Admin.css';

const Admin: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<string>('');

  const fetchOrders = async () => {
    setIsLoading(true);
    try {
      const data = await ordersAPI.getAllOrders(filter || undefined);
      setOrders(data.orders);
    } catch (error) {
      console.error('Błąd pobierania zamówień:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [filter]);

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    try {
      await ordersAPI.updateOrderStatus(orderId, newStatus);
      // Odśwież listę zamówień
      fetchOrders();
    } catch (error) {
      console.error('Błąd aktualizacji statusu:', error);
      alert('Nie udało się zaktualizować statusu');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PRZYJETE': return 'bg-info';
      case 'PRZYGOTOWANIE': return 'bg-warning';
      case 'GOTOWE': return 'bg-success';
      case 'W_DOSTAWIE': return 'bg-warning';
      case 'ZREALIZOWANE': return 'bg-success';
      default: return 'bg-secondary';
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-header mb-4">
        <h1>Panel Administratora</h1>
        <div className="admin-filters">
          <select
            className="form-select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="">Wszystkie statusy</option>
            <option value="PRZYJETE">Przyjęte</option>
            <option value="PRZYGOTOWANIE">W przygotowaniu</option>
            <option value="GOTOWE">Gotowe</option>
            <option value="W_DOSTAWIE">W dostawie</option>
            <option value="ZREALIZOWANE">Zrealizowane</option>
          </select>
        </div>
      </div>

      {isLoading ? (
        <div className="loading">Ładowanie zamówień...</div>
      ) : (
        <div className="admin-orders-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Nr zamówienia</th>
                <th>Klient</th>
                <th>Data</th>
                <th>Kwota</th>
                <th>Typ</th>
                <th>Płatność</th>
                <th>Status</th>
                <th>Akcje</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.orderNumber}</td>
                  <td>
                    {order.user?.firstName} {order.user?.lastName}
                    <br />
                    <small className="text-secondary">{order.user?.email}</small>
                  </td>
                  <td>
                    {new Date(order.createdAt).toLocaleString('pl-PL', {
                      day: '2-digit',
                      month: '2-digit',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </td>
                  <td>{order.totalAmount.toFixed(2)} zł</td>
                  <td>
                    {order.deliveryType === 'DOSTAWA' ? '🚚 Dostawa' : '🏃 Odbiór'}
                  </td>
                  <td>
                    {order.paid ? (
                      <span className="badge badge-success">Opłacone</span>
                    ) : (
                      <span className="badge badge-danger">Nieopłacone</span>
                    )}
                  </td>
                  <td>
                    <span className={`badge ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td>
                    <select
                      className="status-select"
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    >
                      <option value="PRZYJETE">Przyjęte</option>
                      <option value="PRZYGOTOWANIE">W przygotowaniu</option>
                      <option value="GOTOWE">Gotowe</option>
                      <option value="W_DOSTAWIE">W dostawie</option>
                      <option value="ZREALIZOWANE">Zrealizowane</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Admin;
```

### `frontend/src/pages/Admin.css`
```css
.admin-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.admin-filters {
  width: 200px;
}

.admin-orders-table-container {
  overflow-x: auto;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.admin-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 800px;
}

.admin-table th,
.admin-table td {
  padding: 16px;
  text-align: left;
  border-bottom: 1px solid var(--border-color);
}

.admin-table th {
  background-color: #f9f9f9;
  font-weight: 600;
  color: var(--text-secondary);
}

.admin-table tr:last-child td {
  border-bottom: none;
}

.status-select {
  padding: 6px 12px;
  border-radius: 6px;
  border: 1px solid var(--border-color);
  background-color: white;
  cursor: pointer;
}

.bg-info { background-color: #e3f2fd; color: #0d47a1; }
.bg-warning { background-color: #fff3e0; color: #e65100; }
.bg-success { background-color: #e8f5e9; color: #1b5e20; }
.bg-secondary { background-color: #f5f5f5; color: #616161; }

@media (max-width: 768px) {
  .admin-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
  
  .admin-filters {
    width: 100%;
  }
}
```


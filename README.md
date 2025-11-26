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

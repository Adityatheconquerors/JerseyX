# JerseyHub - Sports Jersey E-commerce Website

A modern e-commerce application for purchasing authentic sports jerseys, built with React, Express.js, Supabase, and Stripe.

## Features

- 🏀 Browse sports jerseys from multiple leagues (NBA, NFL, Premier League, MLB)
- 🔐 User authentication (signup/login) with Supabase
- 💳 Secure payment processing with Stripe Checkout
- 📱 Responsive design with Tailwind CSS
- 🛒 "Buy Now" functionality with order management
- ⚡ Real-time product browsing and search

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** + shadcn/ui for styling
- **React Hook Form** + Zod for form validation
- **TanStack Query** for data fetching
- **Wouter** for routing

### Backend
- **Express.js** with TypeScript
- **Drizzle ORM** for database operations
- **bcrypt** for password hashing
- **Stripe** for payment processing

### Database & Services
- **Supabase** (PostgreSQL) for data storage
- **Stripe** for payment processing
- **Neon Database** as backup option

## Setup Instructions

### Prerequisites
- Node.js 20+
- Supabase account
- Stripe account

### 1. Clone and Install
```bash
git clone <your-repo-url>
cd jerseyhub
npm install
```

### 2. Environment Variables
Set up these secrets in your Replit environment or create a `.env` file:

```env
DATABASE_URL=postgresql://[username]:[password]@[host]:[port]/[database]
STRIPE_SECRET_KEY=sk_test_...
VITE_STRIPE_PUBLIC_KEY=pk_test_...
```

#### Getting Database URL (Supabase):
1. Go to [Supabase Dashboard](https://supabase.com/dashboard/projects)
2. Create a new project
3. Click "Connect" → "Connection string" → "Transaction pooler"
4. Replace `[YOUR-PASSWORD]` with your database password

#### Getting Stripe Keys:
1. Go to [Stripe Dashboard](https://dashboard.stripe.com/apikeys)
2. Copy "Publishable key" (starts with `pk_`) for `VITE_STRIPE_PUBLIC_KEY`
3. Copy "Secret key" (starts with `sk_`) for `STRIPE_SECRET_KEY`

### 3. Database Setup
The application uses Drizzle ORM with automatic schema management:

```bash
# Push schema to database
npm run db:push
```

### 4. Run the Application
```bash
npm run dev
```

The application will be available at `http://localhost:5000`

## Application Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Route pages
│   │   ├── lib/           # Utilities and services
│   │   └── hooks/         # Custom React hooks
├── server/                # Backend Express application
│   ├── index.ts          # Server entry point
│   ├── routes.ts         # API routes
│   └── storage.ts        # Data layer with in-memory fallback
├── shared/               # Shared types and schemas
│   └── schema.ts         # Database schema and types
```

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/category/:category` - Get products by category
- `GET /api/products/:id` - Get single product

### Authentication
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/signin` - Sign in user

### Payments & Orders
- `POST /api/create-payment-intent` - Create Stripe payment intent
- `POST /api/orders` - Create new order
- `GET /api/orders/user/:userId` - Get user orders

## Usage

1. **Browse Products**: Visit the home page to see featured jerseys and categories
2. **Create Account**: Click "Sign In" → "Create Account" to register
3. **Shop**: Browse all jerseys on the products page with search and filtering
4. **Purchase**: Click "Buy Now" on any jersey to proceed to Stripe Checkout
5. **Complete Order**: Enter payment details and complete the purchase
6. **Success**: View order confirmation on the success page

## Payment Flow

1. User clicks "Buy Now" on a product
2. Application creates a Stripe Payment Intent
3. User is redirected to checkout page with Stripe Elements
4. User completes payment securely through Stripe
5. On success, user sees confirmation page with order details

## Development Notes

- Uses in-memory storage for development with sample jersey data
- Real database integration via Supabase for production
- Stripe test mode for development (use test card: 4242 4242 4242 4242)
- Responsive design works on desktop and mobile devices

## Sample Products

The application includes sample jerseys from:
- **NBA**: Lakers, Warriors, Celtics
- **NFL**: Patriots, Cowboys  
- **Soccer**: Manchester United, Real Madrid
- **MLB**: Yankees

## Security Features

- Password hashing with bcrypt
- Secure payment processing through Stripe
- Environment-based configuration
- Input validation with Zod schemas
- HTTPS-ready for production deployment

## Deployment

The application is configured for easy deployment on Replit and other platforms:
- Single port configuration (5000)
- Environment variable configuration
- Production-ready build scripts
- Database migration support
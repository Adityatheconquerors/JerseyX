# replit.md

## Overview

JerseyHub is a modern e-commerce application for purchasing authentic sports jerseys. Built as a full-stack application with a React frontend and Express.js backend, it provides a complete shopping experience for sports merchandise across multiple leagues (NBA, NFL, Premier League, etc.). The application features product browsing, categorization by sport, secure payment processing via Stripe, and user authentication.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **UI Components**: Comprehensive component library using Radix UI primitives

### Backend Architecture
- **Framework**: Express.js with TypeScript for the REST API
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Authentication**: Custom JWT-based authentication with bcrypt for password hashing
- **Session Management**: Express sessions with PostgreSQL session store
- **Development**: Hot module replacement via Vite integration in development mode

### Data Storage
- **Database Schema**: Three main entities - users, products, and orders
- **ORM**: Drizzle ORM with PostgreSQL dialect for database operations
- **Migrations**: Drizzle Kit for schema management and migrations
- **Storage Strategy**: Memory storage fallback for development with sample data initialization

### Authentication & Authorization
- **Authentication Method**: Email/password based authentication
- **Password Security**: bcrypt for password hashing
- **Session Management**: Server-side sessions stored in PostgreSQL
- **Client State**: React Context API for auth state management
- **Token Storage**: localStorage for client-side user data persistence

### Payment Processing
- **Payment Provider**: Stripe integration for secure payment processing
- **Implementation**: Stripe Elements for PCI-compliant payment forms
- **Flow**: Payment Intent creation on server, client-side confirmation
- **Security**: Server-side payment validation and order creation

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL client for Neon Database
- **stripe**: Payment processing and financial transactions
- **@stripe/stripe-js & @stripe/react-stripe-js**: Client-side Stripe integration
- **bcrypt**: Password hashing and security
- **drizzle-orm & drizzle-kit**: Database ORM and migration tooling

### UI & Styling
- **@radix-ui/***: Headless UI component primitives for accessibility
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe CSS class variant management
- **clsx**: Conditional className utility

### Development Tools
- **vite**: Build tool and development server
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **tsx**: TypeScript execution for Node.js
- **esbuild**: Fast JavaScript bundler for production builds

### State & Data Management
- **@tanstack/react-query**: Server state management and caching
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Form validation resolvers
- **zod**: Runtime type validation and schema definition

### Routing & Navigation
- **wouter**: Lightweight React router alternative

The application follows a modern full-stack architecture with clear separation between frontend and backend concerns, type safety throughout the stack, and integration with reliable third-party services for payments and database hosting.
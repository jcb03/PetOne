# Overview

PetOne is a comprehensive pet marketplace platform built for the Indian market. It serves as a multi-purpose platform that combines e-commerce for pet products, pet adoption/sales connections, service provider bookings, and shelter donation features. The application targets pet owners, sellers, service providers, and animal welfare organizations, providing a trusted ecosystem for all pet-related needs.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript, using functional components and hooks
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: Zustand for cart management with persistence, React Query for server state
- **UI Framework**: Radix UI components with shadcn/ui design system
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **API Design**: RESTful API with resource-based endpoints
- **Session Management**: Express sessions with PostgreSQL session store
- **Development**: Hot module replacement with Vite middleware integration

## Data Architecture
- **ORM**: Drizzle ORM with schema-first approach and Zod validation
- **Database Schema**: Multi-tenant design supporting users, products, pets, service providers, shelters, bookings, donations, and inquiries
- **Type Safety**: Shared TypeScript schemas between frontend and backend
- **Migrations**: Drizzle Kit for database migrations and schema management

## Authentication & Authorization
- **User Roles**: Multi-role system (user, seller, service_provider, admin)
- **Verification System**: Built-in verification badges for sellers and service providers
- **Session-based Authentication**: Express sessions for user authentication

## Key Design Patterns
- **Separation of Concerns**: Clear separation between client, server, and shared code
- **Component Composition**: Reusable UI components with consistent design patterns
- **Hook-based Logic**: Custom hooks for cart management, mobile detection, and toast notifications
- **Modal Pattern**: Consistent modal implementations for user interactions (booking, donations, contact)
- **Filtering & Search**: Query parameter-based filtering with real-time search functionality

# External Dependencies

## Database & ORM
- **Neon Database**: Serverless PostgreSQL database hosting
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect
- **connect-pg-simple**: PostgreSQL session store for Express

## UI & Styling
- **Radix UI**: Accessible component primitives for complex UI elements
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Lucide React**: Icon library for consistent iconography
- **shadcn/ui**: Pre-built component library built on Radix UI and Tailwind

## State Management & Data Fetching
- **TanStack React Query**: Server state management with caching and synchronization
- **Zustand**: Lightweight state management for client-side state (cart)
- **React Hook Form**: Form management with Zod schema validation

## Development & Build Tools
- **Vite**: Build tool and development server with HMR support
- **TypeScript**: Static type checking across the entire application
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS post-processing with Tailwind and Autoprefixer

## Additional Libraries
- **Wouter**: Minimalist routing library for React
- **date-fns**: Date manipulation and formatting utilities
- **class-variance-authority**: Utility for creating variant-based component APIs
- **embla-carousel-react**: Touch-friendly carousel component
- **cmdk**: Command palette component for search interfaces
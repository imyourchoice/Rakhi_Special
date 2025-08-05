# Project Overview

## Overview

This is a full-stack web application built with React and Express, featuring a modern UI design system based on shadcn/ui components. The application appears to be a Raksha Bandhan celebration website with photo galleries and interactive elements. It uses a monorepo structure with shared schema definitions between frontend and backend, PostgreSQL for data persistence via Drizzle ORM, and is configured for deployment on Replit.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for build tooling
- **UI Library**: Comprehensive shadcn/ui component system with Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and dark/light theme support
- **State Management**: TanStack Query for server state, React hooks for local state
- **Routing**: Wouter for lightweight client-side routing
- **Animations**: Framer Motion for smooth transitions and interactive elements

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API structure with `/api` prefix routing
- **Middleware**: Request logging, JSON parsing, error handling, and development hot reload
- **Development**: Custom Vite integration for SSR-like development experience

### Data Storage
- **Database**: PostgreSQL with Neon serverless hosting
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema**: Shared TypeScript schema definitions between client and server
- **Migrations**: Drizzle Kit for database schema management
- **Validation**: Zod for runtime type validation and form schemas

### Authentication & Sessions
- **Session Management**: PostgreSQL-backed sessions using connect-pg-simple
- **Storage Interface**: Abstracted storage layer with both memory and database implementations
- **User Management**: Basic user schema with username/password authentication

### Development & Build
- **Build System**: Vite for frontend, esbuild for backend bundling
- **Development**: Hot reload for both client and server code
- **TypeScript**: Strict type checking with path mapping for clean imports
- **Code Quality**: Consistent formatting and linting configurations

## External Dependencies

### Core Framework Dependencies
- **@vitejs/plugin-react**: React support for Vite build system
- **express**: Web application framework for Node.js
- **typescript**: Static type checking and compilation

### UI Component Libraries
- **@radix-ui/***: Complete set of accessible UI primitives (accordion, dialog, dropdown, etc.)
- **@tanstack/react-query**: Powerful data synchronization for React
- **framer-motion**: Production-ready motion library for React
- **lucide-react**: Beautiful and consistent icon library

### Database & ORM
- **drizzle-orm**: TypeScript ORM with excellent performance
- **drizzle-kit**: Schema management and migration tools
- **@neondatabase/serverless**: Serverless PostgreSQL client for Neon
- **connect-pg-simple**: PostgreSQL session store for Express

### Styling & Design
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe variant handling for components
- **clsx**: Utility for constructing className strings conditionally

### Form Handling & Validation
- **react-hook-form**: Performant forms with easy validation
- **@hookform/resolvers**: Resolver library for validation schemas
- **zod**: TypeScript-first schema validation library

### Development Tools
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Replit-specific development enhancements
- **wouter**: Minimalist routing library for React applications
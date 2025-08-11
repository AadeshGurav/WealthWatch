# ExpenseSync - Personal Expense Tracking Application

## Overview

ExpenseSync is a modern, mobile-first personal expense tracking application built with a full-stack architecture. The application allows users to manually add expenses, categorize them, view spending analytics, and sync transactions from external sources. It features a clean, intuitive interface optimized for mobile devices with comprehensive expense management capabilities including budgeting, transaction filtering, and visual spending insights.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing with a simple API
- **State Management**: TanStack Query (React Query) for server state management, caching, and synchronization
- **UI Framework**: Radix UI components with shadcn/ui for accessible, customizable component library
- **Styling**: Tailwind CSS with CSS variables for consistent theming and responsive design
- **Build Tool**: Vite for fast development and optimized production builds
- **Mobile-First Design**: Optimized for mobile screens with bottom navigation and responsive layouts

### Backend Architecture
- **Runtime**: Node.js with Express.js for RESTful API endpoints
- **Language**: TypeScript for type safety across the entire stack
- **Architecture Pattern**: RESTful API with clear separation of concerns
- **Storage Layer**: Abstracted storage interface with in-memory implementation for development
- **Validation**: Zod schemas for runtime type validation and data integrity
- **Error Handling**: Centralized error handling middleware with structured error responses

### Data Storage & Schema
- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Database**: PostgreSQL configured for production with Neon Database integration
- **Schema Design**: 
  - Categories table with customizable icons, colors, and default/custom flags
  - Expenses table with decimal precision, private flags, and source tracking
  - Budgets table for spending limits with configurable periods
- **Migrations**: Drizzle Kit for schema migrations and database version control

### Component Architecture
- **Design System**: Consistent component library with variants and theming
- **Form Management**: React Hook Form with Zod resolvers for validation
- **Charts & Visualization**: Recharts for interactive spending analytics and pie charts
- **Modal System**: Radix Dialog primitives for accessible modal interactions
- **Navigation**: Bottom tab navigation optimized for mobile interaction patterns

### Development & Build Process
- **Development Server**: Integrated Vite dev server with Express backend
- **Type Checking**: Comprehensive TypeScript configuration with strict mode
- **Code Organization**: Monorepo structure with shared types and schemas
- **Path Aliases**: Configured import aliases for clean import statements
- **Hot Reload**: Vite HMR for rapid development iteration

## External Dependencies

### Database & Storage
- **Neon Database**: Serverless PostgreSQL for production data storage
- **Drizzle ORM**: Type-safe database operations and schema management
- **Connect-pg-simple**: PostgreSQL session store for Express sessions

### Frontend Libraries
- **TanStack Query**: Server state management and caching
- **Radix UI**: Accessible component primitives for modals, forms, and navigation
- **React Hook Form**: Form state management with validation
- **Wouter**: Lightweight routing for single-page application navigation
- **Recharts**: Charting library for spending analytics and data visualization
- **Date-fns**: Date manipulation and formatting utilities
- **Lucide React**: Modern icon library for consistent iconography

### Development Tools
- **Vite**: Build tool and development server with hot module replacement
- **ESBuild**: Fast JavaScript bundler for production builds
- **TypeScript**: Static type checking and enhanced developer experience
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **PostCSS**: CSS processing with Autoprefixer for browser compatibility

### Validation & Utilities
- **Zod**: Runtime type validation and schema definition
- **Class Variance Authority**: Utility for managing component variants
- **clsx**: Conditional CSS class management
- **Nanoid**: Secure URL-friendly unique ID generation

### Replit Integration
- **Replit Plugins**: Cartographer for code mapping and runtime error overlays for development
- **Development Banner**: Replit-specific development environment indicators
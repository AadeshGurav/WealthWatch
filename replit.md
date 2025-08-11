# ExpenseSync - Personal Expense Tracking Application

## Overview

ExpenseSync is a comprehensive web-based expense tracking application that automatically syncs with bank accounts and UPI platforms to monitor transactions, with intelligent categorization and predictive analytics for spending patterns. Built with modern fintech-inspired design following the motto "simply clever", the app provides an intuitive mobile-first interface that makes complex financial data easy to understand.

## Recent Changes (January 2025)

✓ **Complete Fintech-Inspired Design System** - Implemented warm cream background (#FFEAA7) with purple primary (#6C5CE7) and mint green (#00B894) accents
✓ **Mock Bank/UPI Sync Integration** - Built transaction confirmation modals simulating real bank sync workflows  
✓ **Interactive Analytics Dashboard** - Added pie charts, spending breakdowns, budget tracking with visual progress indicators
✓ **Private Transaction Support** - Anonymous transaction handling with discrete grey styling for sensitive expenses
✓ **Mobile-First Responsive Design** - Bottom navigation, floating action buttons, and touch-optimized interactions
✓ **Comprehensive Settings System** - Notifications, privacy controls, connected accounts management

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
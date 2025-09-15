# Geeman Consulting Website

## Overview

Geeman Consulting is a comprehensive business consulting platform offering services across multiple industries including Information Technology, Travel & Tourism, Business Consulting, Education & Training, Artificial Intelligence, Support Services, Clothing & Apparel, and Data Visualization. The website serves as both a marketing platform showcasing services and an educational platform offering professional courses. It features a modern, professional design with both public-facing pages and administrative functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React-based SPA**: Built with React 18 and TypeScript for type safety and modern development patterns
- **Client-Side Routing**: Uses Wouter for lightweight, hook-based routing without unnecessary complexity
- **Component Architecture**: Modular design with reusable components organized by feature areas (services, courses, contact, etc.)
- **UI Framework**: Implements shadcn/ui component library built on Radix UI primitives for accessible, customizable components
- **Styling System**: TailwindCSS with custom design system following professional consulting firm aesthetics
- **State Management**: React Query (@tanstack/react-query) for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing

### Design System
- **Color Scheme**: Navy blue primary (#222 85% 15%), golden yellow accent (#45 95% 65%), professional grayscale palette
- **Typography**: Montserrat for headings, Inter for body text, Poppins for CTAs
- **Layout System**: Consistent spacing using Tailwind's 4, 8, 12, 16, 24 unit system
- **Dark Mode**: Comprehensive dark theme support with CSS custom properties
- **Responsive Design**: Mobile-first approach with breakpoints for tablet and desktop

### Backend Architecture
- **Node.js/Express**: RESTful API server with middleware for logging, error handling, and request processing
- **TypeScript**: Full type safety across the backend with shared type definitions
- **Modular Structure**: Separated concerns with dedicated modules for routes, storage, and database operations
- **Development Tools**: Hot reload with Vite integration and comprehensive error handling

### Data Storage
- **Database**: PostgreSQL via Neon serverless database for scalability and performance
- **ORM**: Drizzle ORM for type-safe database queries and schema management
- **Schema Design**: User management system with extensible schema structure
- **Connection Pooling**: Neon serverless connection pooling for optimal database performance
- **Migrations**: Version-controlled database migrations with Drizzle Kit

### Authentication & Authorization
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **Admin Authentication**: Simple credential-based admin system for content management
- **Route Protection**: Middleware-based route protection for administrative functions

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL database connection and pooling
- **drizzle-orm**: Type-safe ORM for database operations and query building
- **@tanstack/react-query**: Server state management, caching, and data fetching
- **wouter**: Lightweight client-side routing for React applications

### UI/UX Libraries
- **@radix-ui/***: Comprehensive set of accessible, unstyled UI primitives
- **tailwindcss**: Utility-first CSS framework with custom configuration
- **class-variance-authority**: Type-safe variant handling for component styling
- **clsx**: Conditional className utility for dynamic styling

### Development Tools
- **vite**: Build tool and development server with React plugin support
- **tsx**: TypeScript execution for Node.js development workflow
- **@replit/vite-plugin-runtime-error-modal**: Development error handling and debugging

### Form & Validation
- **react-hook-form**: Performant forms with minimal re-renders
- **@hookform/resolvers**: Integration layer for external validation libraries
- **drizzle-zod**: Schema validation integration between Drizzle ORM and Zod

### Utility Libraries
- **date-fns**: Modern date utility library for formatting and manipulation
- **cmdk**: Command menu component for search and navigation functionality
- **lucide-react**: Consistent icon library with extensive icon set
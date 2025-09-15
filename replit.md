# FocusedTech Coaching - Tech Coaching Service Platform

## Overview

FocusedTech Coaching is a production-ready website for a tech coaching service that provides patient one-on-one technology help for phones, computers, smart homes, and cybersecurity. The platform serves both local markets (Rockingham County NH, Rowley MA, and Sarasota FL) and nationwide customers through in-home visits and Zoom sessions. The application is built as a modern React-based marketing and booking platform with a clean, professional design inspired by Linear, Notion, and Stripe.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript, built using Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing with hash-based navigation for smooth scrolling to sections
- **Styling**: Tailwind CSS with a custom design system featuring shadcn/ui components for consistent UI patterns
- **Theme System**: Custom theme provider supporting light/dark modes and a "senior mode" for enhanced accessibility
- **Forms**: React Hook Form with Zod validation for type-safe form handling and user input validation
- **State Management**: Minimal client state with TanStack Query for server state management and API interactions

### UI/UX Design System
- **Component Library**: shadcn/ui providing accessible, customizable components built on Radix UI primitives
- **Design Tokens**: CSS custom properties for consistent colors, spacing, and typography across themes
- **Typography**: Inter as primary font with JetBrains Mono for code/technical elements
- **Accessibility**: WCAG AA compliance with proper ARIA labels, focus management, and semantic HTML
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities

### Backend Architecture
- **Server**: Express.js with TypeScript providing REST API endpoints
- **Development**: Hot module replacement and middleware-based request/response logging
- **File Structure**: Modular route registration system with separation of concerns between routing and business logic
- **Storage Interface**: Abstracted storage layer with in-memory implementation (designed for future database integration)

### Data Layer
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe database operations
- **Database**: PostgreSQL (via Neon serverless) with connection pooling and migration support
- **Schema Management**: Centralized schema definitions with Zod validation for API contracts
- **Migrations**: Drizzle Kit for database schema migrations and version control

### Authentication & Security
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **Validation**: Zod schemas for both client and server-side data validation
- **CSRF Protection**: Honeypot fields in forms for spam prevention
- **Input Sanitization**: Form validation with proper error handling and user feedback

## External Dependencies

### Payment Processing
- **Stripe**: Integration for gift card sales, session bundles, and membership payments with React Stripe.js components
- **Environment**: Stripe keys managed through environment variables with development/production key separation

### Scheduling & Booking
- **Calendly Integration**: Embedded scheduling widgets for different service types (in-home visits per location, Zoom sessions)
- **Custom Booking Flow**: Multi-step booking form with service type selection, location validation, and time preferences

### Email & Notifications
- **SMTP Integration**: Configurable email service for booking confirmations and notifications
- **Environment Variables**: SMTP configuration managed through .env files with example templates

### Asset Management
- **Generated Images**: AI-generated images for services, locations, and hero sections stored in attached_assets
- **Image Optimization**: Vite-based asset optimization with proper loading and responsive image handling

### Development Tools
- **Replit Integration**: Development banner and cartographer plugin for Replit environment
- **Error Handling**: Runtime error overlay for development with proper error boundaries
- **Code Quality**: TypeScript strict mode with comprehensive type checking and ESLint configuration
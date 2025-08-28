# Personal Portfolio Website

## Overview

This is a professional portfolio website for Lenah Mbae, a software engineer transitioning from finance to full-stack development. The site showcases her skills, projects, and professional background through a modern, responsive single-page application built with React and TypeScript.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with a comprehensive design system using CSS custom properties for theming
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible design
- **Animations**: Framer Motion for smooth page transitions and scroll-based animations
- **State Management**: TanStack Query for server state management and React hooks for local state
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing

### Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **Language**: TypeScript for full-stack type safety
- **API Design**: RESTful API endpoints with structured error handling
- **Email Service**: Nodemailer integration for contact form submissions
- **Storage**: In-memory storage implementation with interface for future database integration
- **Development**: Vite development server with hot module replacement

### Project Structure
- **Monorepo Layout**: Shared schema and types between client and server
- **Component Organization**: Feature-based component structure with reusable UI components
- **Asset Management**: Static asset handling with proper build optimization
- **Path Aliases**: Configured for clean imports (@/, @shared/, @assets/)

### Data Layer
- **Schema Definition**: Drizzle ORM with PostgreSQL schema definition for future database integration
- **Validation**: Zod schemas for runtime type validation and form validation
- **Contact Management**: Contact message storage with email notification system
- **Type Safety**: End-to-end TypeScript types from database to frontend

### Development Features
- **Build System**: Vite for fast development and optimized production builds
- **Code Quality**: TypeScript strict mode with comprehensive type checking
- **CSS Processing**: PostCSS with Tailwind CSS and Autoprefixer
- **Development Tools**: Replit integration with runtime error overlay and cartographer

## External Dependencies

### UI and Styling
- **Radix UI**: Complete set of unstyled, accessible UI primitives
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Framer Motion**: Animation library for smooth transitions and interactions
- **Lucide React**: Consistent icon library for UI elements

### Backend Services
- **Nodemailer**: Email service for contact form submissions to Gmail
- **Express.js**: Web application framework for API endpoints

### Database and ORM
- **Drizzle ORM**: Type-safe SQL query builder configured for PostgreSQL
- **Drizzle Kit**: Database migration and schema management tools
- **Neon Database**: PostgreSQL hosting service (configured but not yet implemented)

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Static type checking and enhanced development experience
- **React Hook Form**: Performant form library with validation
- **TanStack Query**: Server state management and caching

### Utilities
- **Zod**: Schema validation library for runtime type checking
- **clsx & tailwind-merge**: Utility for conditional CSS class management
- **date-fns**: Date manipulation and formatting library
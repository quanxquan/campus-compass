# Enrollment Guide - North State University

## Overview

A web-based enrollment roadmap application for university students. The app displays a multi-stage checklist that guides new students through enrollment tasks (accepting admission, orientation, financial aid, etc.). Progress is tracked locally and persists across sessions. Built as a full-stack TypeScript application with React frontend and Express backend.

Key Features:
- 5-stage interactive enrollment roadmap with progress tracking
- Tuition Estimator calculator (credits, housing, insurance)
- Student Perks portal with links to education discounts
- AI Academic Advisor chatbot powered by OpenAI

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: 
  - TanStack Query for server state and API caching
  - Zustand with persist middleware for local progress tracking (stored in localStorage)
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom theme extending academic-themed colors (navy, gold, crimson)
- **Animations**: Framer Motion for smooth accordion and progress bar animations
- **Build Tool**: Vite with path aliases (@/, @shared/, @assets/)

### Backend Architecture
- **Framework**: Express 5 on Node.js
- **API Pattern**: RESTful endpoints defined in shared route definitions
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Validation**: Zod schemas generated from Drizzle tables via drizzle-zod
- **Development**: tsx for TypeScript execution, Vite dev server with HMR

### Data Flow
1. Server seeds roadmap data on startup if database is empty
2. Client fetches stages/tasks via GET /api/roadmap
3. Task completion state is stored client-side in localStorage (key: persist store)
4. Progress percentage calculated from completed task IDs vs total tasks

### Database Schema
- **stages**: id, title, slug, description, order
- **tasks**: id, stageId (foreign key), text, order
- Relationship: One stage has many tasks

### Build System
- Development: Vite dev server with Express middleware integration
- Production: esbuild bundles server code, Vite builds client to dist/public
- Selective dependency bundling via allowlist for optimized cold starts

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via DATABASE_URL environment variable
- **Drizzle Kit**: Schema migrations stored in /migrations directory

### UI Libraries
- **Radix UI**: Comprehensive primitive components (accordion, dialog, checkbox, etc.)
- **Lucide React**: Icon library
- **react-icons**: Additional icons (SiGithub, SiFigma, etc. for student perks section)

### AI Integration
- **OpenAI**: GPT-4o-mini model for the AI Academic Advisor chatbot
- API key stored in Replit Secrets as OPENAI_API_KEY
- Chat endpoint: POST /api/chat with messages array

### Fonts (External CDN)
- Google Fonts: Inter (sans-serif), Playfair Display (serif), DM Sans, Fira Code, Geist Mono

### Development Tooling
- Replit-specific plugins: vite-plugin-runtime-error-modal, vite-plugin-cartographer, vite-plugin-dev-banner
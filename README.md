# Lord of Mercy School Management System

A comprehensive school management system with a backend API built with Prisma, PostgreSQL, and Express.js, and an admin dashboard built with React, TypeScript, and Tailwind CSS.

## Features

### Backend API
- **Authentication**: JWT-based authentication with login/signup
- **User Management**: Role-based access control (Super Admin, Admin)
- **School Content Management**:
  - School Information (name, motto, contact details, social media)
  - Hero Section
  - About Section (Mission & Vision)
  - Features (What Makes Us Different)
  - Programs (Nursery, Primary, Extracurricular)
  - Gallery Images
  - Testimonials
  - Admissions
  - Applications Management
  - Contact Messages
  - Newsletter Subscribers

### Admin Dashboard
- Secure login with JWT authentication
- Dashboard with statistics and recent activity
- Full CRUD operations for all content
- User management (Super Admin only)
- Application management with status updates
- Message management with read/unread status
- Newsletter subscriber management
- Password change functionality

## Project Structure

```
school-management-system/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma    # Database schema
│   │   └── seed.ts          # Seed data
│   ├── src/
│   │   ├── controllers/     # API controllers
│   │   ├── middleware/      # Auth & validation middleware
│   │   ├── routes/          # API routes
│   │   ├── types/           # TypeScript types
│   │   └── utils/           # Utilities (JWT)
│   ├── .env                 # Environment variables
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── stores/          # Zustand stores
│   │   ├── types/           # TypeScript types
│   │   └── utils/           # API utilities
│   └── package.json
└── README.md
```

## Prerequisites

- Node.js 18+ 
- PostgreSQL 14+
- npm or yarn

## Setup Instructions

### 1. Database Setup

Create a PostgreSQL database:

```sql
CREATE DATABASE school_management;
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Edit .env with your database credentials:
# DATABASE_URL="postgresql://username:password@localhost:5432/school_management?schema=public"
# JWT_SECRET="your-super-secret-jwt-key"

# Generate Prisma client
npm run db:generate

# Run database migrations
npm run db:migrate

# Seed the database with initial data
npm run db:seed

# Start the development server
npm run dev
```

The backend API will be available at `http://localhost:5000`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The admin dashboard will be available at `http://localhost:5173`

## Default Credentials

- **Super Admin**: `superadmin@lordofmercy.ac.ug` / `admin123`
- **Admin**: `admin@lordofmercy.ac.ug` / `admin123`

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/signup` - Signup (Super Admin only)
- `GET /api/auth/me` - Get current user
- `POST /api/auth/change-password` - Change password

### School Info
- `GET /api/school-info` - Get school info
- `PUT /api/school-info` - Update school info

### Content Management
- `GET /api/hero` - Get hero section
- `GET /api/about` - Get about section
- `GET /api/features` - Get all features
- `GET /api/programs` - Get all programs
- `GET /api/gallery` - Get all gallery images
- `GET /api/testimonials` - Get all testimonials
- `GET /api/admissions` - Get admission info

### Applications
- `GET /api/applications` - Get all applications
- `POST /api/applications` - Submit application (public)
- `PUT /api/applications/:id/status` - Update application status

### Contact
- `POST /api/contact` - Send message (public)
- `GET /api/contact` - Get all messages

### Newsletter
- `POST /api/newsletter/subscribe` - Subscribe (public)
- `GET /api/newsletter` - Get all subscribers

### Users (Super Admin only)
- `GET /api/users` - Get all users
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Deployment

### Backend Deployment

1. Set up environment variables for production
2. Build the project: `npm run build`
3. Start the server: `npm start`

### Frontend Deployment

1. Update the API URL in `vite.config.ts`
2. Build the project: `npm run build`
3. Deploy the `dist` folder

## Environment Variables

### Backend
```env
DATABASE_URL="postgresql://username:password@localhost:5432/school_management?schema=public"
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRES_IN="7d"
PORT=5000
NODE_ENV="development"
FRONTEND_URL="http://localhost:5173"
```

### Frontend
```env
VITE_API_URL="http://localhost:5000/api"
```

## License

MIT

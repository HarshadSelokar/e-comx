# E-Commerce Foundation

Production-ready monorepo foundation for an e-commerce platform.

## Stack

- Frontend: Next.js 15, TypeScript, Tailwind CSS, ShadCN UI, Axios, TanStack Query, Zustand
- Backend: NestJS, TypeScript, Mongoose, Redis, Winston, Validation
- Database: MongoDB, Redis
- Payment gateway placeholder: Razorpay

## Folder Structure

- `frontend/` - Next.js app
- `backend/` - NestJS API

## Setup Commands

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
npm run start:dev
```

### Docker

```bash
docker-compose up --build
```

## Service URLs

- Frontend: http://localhost:3000
- Backend: http://localhost:3001/api/v1

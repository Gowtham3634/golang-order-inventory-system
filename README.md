# Order Inventory Platform

This repository contains a full-stack order and inventory management system built using Golang and React. 
The project demonstrates backend API development with Go (Gin framework), authentication using JWT, 
database interaction with GORM, and a modern frontend built with React and TypeScript.

The application supports product management, order processing, and inventory tracking, 
and can be run locally using Docker Compose.

## What is inside
- **Backend:** Golang, Gin, GORM, JWT auth, SQLite
- **Frontend:** React + TypeScript + Vite
- **Features:**
  - User registration and login
  - Product catalog
  - Add product
  - Update stock
  - Create orders
  - Dashboard with product/order summary
  - Docker support

## Project structure

```text
order-inventory-platform/
├── backend/
│   ├── cmd/server/main.go
│   ├── internal/
│   ├── Dockerfile
│   └── go.mod
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   └── package.json
└── docker-compose.yml
```

## How to run locally

### Backend
```bash
cd backend
go mod tidy
go run ./cmd/server
```

Backend runs on `http://localhost:8080`

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

## Demo flow
1. Open frontend
2. Register a new user
3. Login
4. View seeded products
5. Add a product
6. Create an order
7. View dashboard and order history

## API endpoints

### Public
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/products`
- `GET /api/health`

### Protected
- `GET /api/orders`
- `GET /api/orders/:id`
- `POST /api/orders`
- `POST /api/products`
- `PUT /api/products/:id/stock`

## Docker
```bash
docker compose up --build
```

## Resume / interview description
Built a full-stack order and inventory management platform using **Golang, Gin, GORM, JWT, React, and TypeScript**. Implemented secure authentication, product management, stock updates, order creation with transactional consistency, and a dashboard for operational visibility.

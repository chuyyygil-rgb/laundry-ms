# WashHub — Laundry Management System

A professional full-stack laundry management system built with **React**, **Vite**, **Express.js**, and **MySQL** (XAMPP).

---

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React 18, React Router, Vite, Axios |
| Backend  | Node.js, Express.js                 |
| Database | MySQL (via XAMPP)                   |
| Icons    | Lucide React                        |

---

## Project Structure

```
Laundry Management System/
├── client/               # React + Vite frontend
│   └── src/
│       ├── components/   # AddOrderModal, UpdateStatusModal
│       ├── hooks/        # useToast
│       ├── services/     # Axios API service
│       ├── pages/        # Dashboard, Orders, Customers
│       └── utils.js      # Shared helpers
├── server/               # Express.js backend
│   ├── config/db.js      # MySQL connection pool
│   ├── controllers/      # Business logic
│   ├── models/           # Database queries
│   ├── routes/           # API routes
│   └── server.js         # Entry point
├── database/
│   └── schema.sql        # MySQL schema + seed data
├── .env                  # Environment variables
└── package.json          # Backend dependencies
```

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [XAMPP](https://www.apachefriends.org/) (for MySQL)

---

## Setup Instructions

### 1. Start XAMPP

1. Open **XAMPP Control Panel**
2. Start **Apache** and **MySQL**

### 2. Import the Database

1. Open your browser and go to `http://localhost/phpmyadmin`
2. Click **Import** tab
3. Click **Choose File** and select `database/schema.sql`
4. Click **Go**

> This creates the `washhub_db` database with tables and sample data.

### 3. Configure Environment

Open `.env` in the project root and update if needed:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=        # leave empty if no XAMPP MySQL password
DB_NAME=washhub_db
PORT=3000
```

### 4. Install & Run the Backend

```bash
# From the project root
npm install
npm run dev
```

> API will be available at `http://localhost:3000`

### 5. Install & Run the Frontend

```bash
cd client
npm install
npm run dev
```

> App will be available at `http://localhost:5173`

---

## API Endpoints

### Orders
| Method | Endpoint                  | Description          |
|--------|---------------------------|----------------------|
| GET    | `/api/orders`             | Get all orders       |
| GET    | `/api/orders/stats`       | Get dashboard stats  |
| GET    | `/api/orders/:id`         | Get single order     |
| POST   | `/api/orders`             | Create new order     |
| PATCH  | `/api/orders/:id/status`  | Update order status  |
| DELETE | `/api/orders/:id`         | Delete order         |

### Customers
| Method | Endpoint              | Description           |
|--------|-----------------------|-----------------------|
| GET    | `/api/customers`      | Get all customers     |
| GET    | `/api/customers/:id`  | Get single customer   |
| POST   | `/api/customers`      | Create customer       |
| PUT    | `/api/customers/:id`  | Update customer       |
| DELETE | `/api/customers/:id`  | Delete customer       |

---

## Service Pricing

| Service      | Price per kg |
|--------------|-------------|
| Wash & Fold  | ₱35.00      |
| Wash & Iron  | ₱45.00      |
| Dry Clean    | ₱60.00      |
| Express      | ₱70.00      |

---

## Features

- **Dashboard** — Live stats (daily revenue, pending, in-machines) + order queue
- **Active Orders** — Filter by status, progress bars, due time tracking
- **Customers** — Full CRUD with search
- **Add Order** — Customer dropdown, auto cost calculation
- **Update Status** — Workflow: Pending → Washing → Drying → Ready → Completed
- **Toast Notifications** — Success/error feedback on all actions

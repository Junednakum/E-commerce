# LuxeCart | Premium Full-Stack Relational MERN E-commerce Platform

A production-ready, highly optimized, and responsive MERN stack e-commerce monorepo application. 

Following custom specifications, the database has been built using **MySQL with Sequelize ORM** instead of MongoDB, establishing a highly performant relational database structure. Security is locked down using **JWT Access & Refresh Token strategies** via secure `httpOnly` cookies, while state management is coordinated using **Redux Toolkit** and **Stripe Checkout** manages payments.

---

## 🚀 Key Features

* **Relational Database Design**: Tailored database structure with complete relations: `User`, `Product`, `Order`, `OrderItem`, and `CartItem` tables in MySQL.
* **Auto DB Sync & Seed**: Synchronizes MySQL schemas automatically on server boot (`sequelize.sync({ alter: true })`) and seeds premium catalog products (watches, headphones, keyboards, chairs) automatically!
* **JWT Access + Refresh Cookie Flow**: In-memory access tokens with automatic silent refreshing via Axios interceptors and highly secure `httpOnly` refresh token cookies.
* **Redux Persistent Cart**: Client cart state is cached locally to ensure persistent offline shopping bags, which synchronize with the MySQL database immediately when logging in.
* **Stripe Payment Checkout**: Seamless checkout flow generating official Stripe sessions with robust mock recovery fail-safe.
* **Rich Glassmorphic Visuals**: Mobile-first responsive screens packed with dark mode scales, vibrant radial gradients, micro-animations, and interactive grid structures.
* **Admin Dashboard**: Real-time sales metrics widgets, visual Weekly sales bar logs, Product inventory CRUD management (add/edit/delete modals), Order dispatch tables with live status triggers, and a comprehensive registered customer registry.

---

## 📂 Project Structure

```
g:/projects/E-commarce/
├── package.json                  # Monorepo concurrently control scripts
├── README.md                     # Setup instructions & developer documentation
├── client/                       # React + Tailwind + Redux Frontend
│   ├── package.json              # Client dependencies
│   ├── tailwind.config.js        # Accent design colors
│   ├── vite.config.js            # Port setup with Proxy configuration
│   └── src/
│       ├── main.jsx              # App bootsrap mounting
│       ├── index.css             # Theme style variables & visual classes
│       ├── App.jsx               # Navigation frame & route mappings
│       ├── redux/                # Slices for Auth, Cart, Product, Orders
│       ├── components/           # Reusable Button, Input, Grid, sidebar modules
│       └── pages/                # Catalog, Details, Login, Admin dashboards
└── server/                       # Express + MySQL + Sequelize Backend
    ├── server.js                 # API mounting and database bootstrapping
    ├── config/db.js              # Connection pool configs
    ├── models/                   # Schemas (User, Product, Order, OrderItem, CartItem)
    ├── controllers/              # Query processors and error mappings
    ├── routes/                   # Endpoint routers
    ├── middleware/               # Validation, Error parsing, protect & admin rules
    └── utils/                    # CustomError helper and JWT signer
```

---

## 🛠️ Installation & Setup

### 1. Prerequisites
* **Node.js** installed locally.
* **MySQL Server** running on your machine.
* Initialize a database named **`e-commarce`** (Note: spelling matches project folder).
* Ensure user/password is set to **`root`** / **`root`** as per local credentials.

### 2. Fast Setup (Concurrently)
In the monorepo root folder (`g:/projects/E-commarce`), run the single bootstrap command to automatically install all dependencies across the entire monorepo:

```bash
npm run install-all
```

This will run `npm install` in the root folder, the `client/` folder, and the `server/` folder simultaneously.

### 3. Environment Secrets Configuration
Environment files are pre-loaded in the folders:
* **Server env is configured at `server/.env`**:
  * Set up with `DB_USER=root`, `DB_PASSWORD=root`, `DB_NAME=e-commarce`.
  * Secure JWT secrets are generated automatically for access and refresh tokens.
  * Stripe test keys template resides in `server/.env.example`.

### 4. Running the Application Locally
To launch both the Express backend API and the Vite-React frontend dev server concurrently, run the following command in the root folder:

```bash
npm run dev
```

* **Vite Frontend**: [http://localhost:5173](http://localhost:5173)
* **Express Backend health check**: [http://localhost:5000/health](http://localhost:5000/health)

---

## 👤 Unlocking the Admin Dashboard

When you register a new account on the frontend registration screen, their default database classification role is set to `'user'`. 

To unlock the premium administrative panel and test all catalog CRUD features, simply log in to your MySQL terminal or database visual client (e.g. phpMyAdmin, DBeaver) and update your user classification role:

```sql
USE `e-commarce`;
UPDATE `users` SET `role` = 'admin' WHERE `email` = 'your-email@domain.com';
```

Once updated, sign in again on the website. An **Admin Panel** link will appear in the navigation bar, granting access to stats, tables, status controls, and catalog modals!

---

## 🛡️ API Endpoints Summary

| Feature | Method | Endpoint | Access |
| :--- | :--- | :--- | :--- |
| **Auth** | `POST` | `/api/auth/register` | Public |
| **Auth** | `POST` | `/api/auth/login` | Public |
| **Auth** | `POST` | `/api/auth/refresh` | Public |
| **Auth** | `POST` | `/api/auth/logout` | Private |
| **Users** | `GET` | `/api/users/profile` | Private |
| **Users** | `PUT` | `/api/users/profile` | Private |
| **Users** | `GET` | `/api/users` | Private (Admin) |
| **Products** | `GET` | `/api/products` | Public |
| **Products** | `GET` | `/api/products/:id` | Public |
| **Products** | `POST` | `/api/products` | Private (Admin) |
| **Products** | `PUT` | `/api/products/:id` | Private (Admin) |
| **Products** | `DELETE` | `/api/products/:id` | Private (Admin) |
| **Cart** | `GET` | `/api/cart` | Private |
| **Cart** | `POST` | `/api/cart` | Private |
| **Cart** | `PUT` | `/api/cart` | Private |
| **Cart** | `DELETE` | `/api/cart` | Private |
| **Cart** | `DELETE` | `/api/cart/clear` | Private |
| **Orders** | `POST` | `/api/orders` | Private |
| **Orders** | `GET` | `/api/orders/mine` | Private |
| **Orders** | `GET` | `/api/orders/:id` | Private |
| **Orders** | `GET` | `/api/orders` | Private (Admin) |
| **Orders** | `PUT` | `/api/orders/:id` | Private (Admin) |
| **Payment** | `POST` | `/api/payment/checkout` | Private |

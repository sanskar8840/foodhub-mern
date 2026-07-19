# 🍔 FoodHub — MERN Stack Food Ordering Website

A full-stack food ordering web application built with MongoDB, Express, React (Vite), and Node.js.

## 📁 Folder Structure

```
food-ordering/
├── client/          # React + Vite + Tailwind frontend
└── server/          # Node + Express + MongoDB backend
```

## ✨ Features

### Frontend
- Responsive landing page with Hero, Categories, Popular Foods sections
- Search functionality
- Food details page
- Cart with add/update quantity/remove
- Checkout page UI
- Login / Register (JWT-based)
- Profile page
- Toast notifications & loading skeletons
- Fully mobile responsive, modern Tailwind UI

### Backend
- REST API (MVC structure: models / controllers / routes / middleware)
- JWT authentication + bcrypt password hashing
- CRUD for food items
- Cart APIs (per-user cart persisted in MongoDB)
- Centralized error handling
- CORS enabled

## 🛠 Tech Stack
React 18, Vite, Tailwind CSS, React Router v6, Axios, React Hot Toast, Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, dotenv, cors.

---

## 🚀 Getting Started Locally

### 1. Prerequisites
- Node.js ≥ 18
- MongoDB (local install OR a free MongoDB Atlas cluster)
- npm

### 2. Clone & install

```bash
git clone <your-repo-url>
cd food-ordering

# Backend
cd server
npm install
cp .env.example .env   # then edit .env with your values

# Frontend
cd ../client
npm install
cp .env.example .env   # then edit VITE_API_URL if needed
```

### 3. Seed the database

```bash
cd server
npm run seed
```

This inserts sample food items (Pizza, Burger, Pasta, Biryani, Coffee, Desserts, Drinks) into MongoDB.

### 4. Run the app

Open two terminals:

```bash
# Terminal 1 — backend (http://localhost:5000)
cd server
npm run dev

# Terminal 2 — frontend (http://localhost:5173)
cd client
npm run dev
```

Visit **http://localhost:5173**.

---

## 🔑 Environment Variables

### server/.env
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/foodhub
JWT_SECRET=your_super_secret_key_change_this
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

### client/.env
```
VITE_API_URL=http://localhost:5000/api
```

---

## 📡 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/auth/register | Register new user | No |
| POST | /api/auth/login | Login user | No |
| GET  | /api/auth/profile | Get logged-in user profile | Yes |
| PUT  | /api/auth/profile | Update profile | Yes |
| GET  | /api/foods | Get all foods (supports ?search=&category=) | No |
| GET  | /api/foods/:id | Get single food | No |
| POST | /api/foods | Create food (admin) | Yes |
| PUT  | /api/foods/:id | Update food (admin) | Yes |
| DELETE | /api/foods/:id | Delete food (admin) | Yes |
| GET  | /api/cart | Get logged-in user's cart | Yes |
| POST | /api/cart | Add item to cart | Yes |
| PUT  | /api/cart/:foodId | Update item quantity | Yes |
| DELETE | /api/cart/:foodId | Remove item from cart | Yes |
| DELETE | /api/cart | Clear cart | Yes |

---

## ☁️ Deployment

### Backend → Render
1. Push this repo to GitHub.
2. On [Render](https://render.com), create a **New Web Service**, connect the repo, set root directory to `server`.
3. Build command: `npm install`  |  Start command: `npm start`
4. Add environment variables (`MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CLIENT_URL`) from the Render dashboard.
5. Deploy — copy the generated URL (e.g. `https://foodhub-api.onrender.com`).

### Frontend → Vercel
1. On [Vercel](https://vercel.com), import the repo, set root directory to `client`.
2. Framework preset: Vite. Build command: `npm run build`. Output dir: `dist`.
3. Add environment variable `VITE_API_URL=https://foodhub-api.onrender.com/api`.
4. Deploy — copy the generated URL and update `CLIENT_URL` on Render to match (for CORS).

### Live URLs
> _Add your deployed links here after deploying:_
- Frontend: `<your-vercel-url>`
- Backend:  `<your-render-url>`

---

## 📝 License
MIT

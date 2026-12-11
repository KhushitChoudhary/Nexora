# 🛍️ Nexora – Full Stack MERN E-Commerce Platform

Nexora is a modern full-stack e-commerce web application built using the MERN stack. It provides a user-friendly shopping experience with product browsing, authentication, cart management, wishlist, order management, and an admin dashboard.

## 🚀 Features

### 👤 User Features
- User Registration and Login
- Secure Authentication
- Browse and Search Products
- Filter Products by Category
- Product Details
- Add Products to Cart
- Update Product Quantity
- Wishlist Management
- Checkout and UPI Payment Integration
- Order Placement
- My Orders
- User Profile Management
- Change Password

### 🔐 Admin Features
- Admin Dashboard
- Add New Products
- Update Products
- Delete Products
- Manage Orders
- Update Order Status

### 💳 Payment Integration
- SMEPay UPI Payment Integration
- QR Code Payment Support
- Payment Status Verification

## 🛠️ Tech Stack

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Axios
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

**Tools & Services**
- Git & GitHub
- MongoDB Atlas
- SMEPay

## 📁 Project Structure

```text
Nexora/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/KhushitChoudhary/Nexora.git
cd Nexora
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

SMEPAY_CLIENT_ID=your_client_id
SMEPAY_CLIENT_SECRET=your_client_secret
SMEPAY_CALLBACK_URL=your_callback_url
```

Start backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## 🌐 Application URLs

**Local Development**

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## 🔒 Security

- Password hashing
- JWT-based authentication
- Protected routes
- Admin authorization
- Environment variables for sensitive credentials

## 👨‍💻 Developer

**Nexora – Full Stack MERN E-Commerce Project**

Built with ❤️ using the MERN Stack.

---

⭐ If you like this project, consider giving it a star!

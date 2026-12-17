# RentEase

RentEase is a MERN stack rental marketplace where users can browse products, book products for selected dates, and manage their rentals. Admins can manage products and bookings.

## Features

### Customer Features

- User Signup and Login
- Browse Available Products
- Search and Filter Products
- Sort Products by Price
- Book Products for Selected Dates
- View My Bookings
- Cancel Bookings

### Admin Features

- Admin Dashboard
- View Product and Booking Statistics
- Add, Update and Delete Products
- View All Bookings
- Confirm and Reject Bookings

## Tech Stack

### Frontend

- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- React Router

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Multer

### Tools

- Git
- GitHub
- Postman
- Visual Studio Code

## Project Structure

```text
RentEase/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   │
│   ├── src/
│   │   ├── assets/
│   │   │
│   │   ├── components/
│   │   │   ├── Footer.css
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.css
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── AdminBookings.css
│   │   │   ├── AdminBookings.jsx
│   │   │   ├── AdminDashboard.css
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── AdminProducts.css
│   │   │   ├── AdminProducts.jsx
│   │   │   ├── Home.css
│   │   │   ├── Home.jsx
│   │   │   ├── Login.css
│   │   │   ├── Login.jsx
│   │   │   ├── MyBookings.css
│   │   │   ├── MyBookings.jsx
│   │   │   ├── Products.css
│   │   │   ├── Products.jsx
│   │   │   ├── Signup.css
│   │   │   └── Signup.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── README.md
│   └── vite.config.js
│
└── README.md
```

## Prerequisites

Before running RentEase, make sure you have installed:

- Node.js
- npm (Node Package Manager)
- MongoDB Atlas account
- Visual Studio Code (recommended)

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd RentEase
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and add:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder and add:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

# Smaart Cargo - Shipping Application

A modern, full-stack shipping and logistics application built with React and Node.js.

## 🚀 Features

- **Modern UI/UX**: Premium design with glassmorphism, scroll animations, and responsive layout
- **User Authentication**: Secure JWT-based authentication with MongoDB
- **Quote System**: Get instant shipping quotes
- **Booking System**: Full shipping request form with Salesforce integration
- **User Dashboard**: Track shipments and manage account
- **Services Pages**: Detailed information about Ocean, Air, and Ground freight

## 📁 Project Structure

```
Bhargav project/
├── shipping-app/          # React frontend (Vite)
│   ├── src/
│   │   ├── components/    # Reusable components (Navbar, Footer, ScrollReveal)
│   │   ├── pages/         # Page components
│   │   ├── context/       # Auth context for global state
│   │   └── styles/        # CSS files
│   └── package.json
│
├── backend/               # Node.js/Express API
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── middleware/        # Auth middleware
│   └── server.js          # Entry point
│
└── README.md
```

## 🛠️ Tech Stack

### Frontend
- **React** 18 with Vite
- **React Router** for navigation
- **Context API** for state management
- **Remix Icons** for icons
- **Vanilla CSS** with CSS variables

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose
- **JWT** for authentication
- **bcryptjs** for password hashing

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)

### Frontend Setup

```bash
cd shipping-app
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

### Backend Setup

```bash
cd backend
npm install

# Configure MongoDB connection in .env
# Copy .env.example to .env and update MONGODB_URI

npm run dev
```

Backend runs on `http://localhost:5001`

## 🔐 Environment Variables

### Backend (.env)
```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/smaart-cargo
JWT_SECRET=your-secret-key-here
NODE_ENV=development
```

## 🚢 Usage

1. **Start MongoDB** (if using local installation)
2. **Start Backend**: `cd backend && npm run dev`
3. **Start Frontend**: `cd shipping-app && npm run dev`
4. **Visit**: `http://localhost:5173`

## 📝 Features Breakdown

### Authentication
- Signup with email and password
- Login with JWT tokens
- Protected routes
- Session persistence

### Quote System
- Quick rate estimation
- Service type selection
- Origin/destination input

### Booking System
- Full shipment details form
- Salesforce Web-to-Lead integration
- Real-time form validation

### Dashboard
- View active shipments
- Track delivery status
- Manage account

## 🎨 Design Features

- **Scroll Animations**: Custom ScrollReveal component
- **Glassmorphism**: Modern frosted glass effects
- **Responsive Design**: Mobile-first approach
- **Premium UI**: Vibrant colors, gradients, and micro-animations

## 📄 License

This project is private and proprietary.

## 👨‍💻 Author

Smaart Cargo Team

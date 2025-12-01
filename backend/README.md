# Smaart Cargo - Backend Setup

## Prerequisites
- **Node.js** (v16 or higher)
- **MongoDB** (running locally or MongoDB Atlas)

## Installation

1. **Install dependencies:**
```bash
cd backend
npm install
```

2. **Configure environment variables:**
   - Copy `.env.example` to `.env`
   - Update `MONGODB_URI` if using a different MongoDB connection
   - Change `JWT_SECRET` to a secure random string in production

3. **Start MongoDB:**
   - **Windows:** MongoDB should be running as a service
   - **Mac/Linux:** `mongod` or `brew services start mongodb-community`
   - **Or use MongoDB Atlas** (cloud) and update the connection string

## Running the Server

```bash
npm run dev
```

Server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)

### Health Check
- `GET /api/health` - Check if API is running

## Testing

You can test the API using:
- **Browser:** Visit `http://localhost:5000/api/health`
- **Postman/Thunder Client:** Import the endpoints
- **Frontend:** The React app will automatically connect

## Troubleshooting

**MongoDB connection error:**
- Ensure MongoDB is running: `mongod --version`
- Check connection string in `.env`
- For Windows: Check if MongoDB service is running in Services

**Port already in use:**
- Change `PORT` in `.env` file
- Kill the process using port 5000: `npx kill-port 5000`

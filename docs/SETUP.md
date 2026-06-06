# Setup Guide

## Prerequisites
- Node.js v16 or higher
- npm or yarn
- MongoDB installed locally or MongoDB Atlas account

## Installation Steps

### 1. Clone the Repository
```bash
git clone https://github.com/parvaizkhan1pk-jpg/U-Thinks-.git
cd U-Thinks-
```

### 2. Setup Backend
```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your configuration
# Add your MongoDB URI and JWT secret

# Start the server
npm run dev
```

### 3. Setup Frontend
```bash
cd client

# Install dependencies
npm install

# Start the development server
npm start
```

## Development

### Backend Server
- Runs on `http://localhost:5000`
- Hot reload with nodemon

### Frontend App
- Runs on `http://localhost:3000`
- Auto-refresh with React scripts

## Database Setup

### Using MongoDB Locally
1. Install MongoDB Community Edition
2. Start MongoDB service
3. Create database: `u-thinks`
4. Set `MONGODB_URI=mongodb://localhost:27017/u-thinks` in `.env`

### Using MongoDB Atlas
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Set `MONGODB_URI=<your-connection-string>` in `.env`

## Building for Production

### Frontend Build
```bash
cd client
npm run build
```

### Backend
Ensure environment variables are set for production:
- `NODE_ENV=production`
- `PORT=5000`
- Production MongoDB URI

## Troubleshooting

- Port already in use: Change PORT in `.env`
- MongoDB connection error: Check connection string and MongoDB service
- CORS errors: Ensure CLIENT_URL is correctly set in `.env`

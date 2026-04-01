# 🚀 AgroLink Setup & Installation Guide

## Prerequisites

- **Node.js** >= 14.0 (Download from https://nodejs.org/)
- **MongoDB** >= 4.0 (Local or MongoDB Atlas cloud)
- **Git** (Optional, for cloning)
- **npm** or **yarn** (Usually comes with Node.js)

---

## Step 1: Clone & Setup Project Structure

```bash
# Navigate to your workspace
cd /path/to/your/workspace

# Create main folder
mkdir AGROLINK
cd AGROLINK

# The project already has frontend and backend folders
# Frontend folder: frontend/
# Backend folder: backend/
```

---

## Step 2: Backend Installation & Setup

### 2.1 Install Dependencies

```bash
cd backend
npm install
```

This installs all required packages:
- express
- mongoose
- jsonwebtoken
- bcryptjs
- helmet
- express-rate-limit
- joi
- socket.io
- And more...

### 2.2 Configure Environment Variables

Create a `.env` file in the backend folder:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Database
MONGO_URI=mongodb://localhost:27017/agrolink
# For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/agrolink

# JWT
JWT_SECRET=your_super_secret_key_change_this_in_production
JWT_EXPIRE=7d

# Server
PORT=5000
NODE_ENV=development

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000

# Optional: MediaStorage (Cloudinary/AWS)
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Optional: Blockchain (Polygon/Ethereum)
ETHEREUM_NETWORK=sepolia
ETHEREUM_PRIVATE_KEY=your_private_key
CONTRACT_ADDRESS=your_contract_address

# Optional: SMS/OTP (Twilio)
TWILIO_ACCOUNT_SID=your_sid
TWILIO_AUTH_TOKEN=your_token
TWILIO_PHONE=your_twilio_number

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### 2.3 Setup MongoDB

**Option A: Local MongoDB**

```bash
# macOS (using homebrew)
brew install mongodb-community
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
# Run MongoDB Community Edition from Start Menu or:
mongod
```

**Option B: MongoDB Atlas (Cloud)**

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Get connection string
5. Update MONGO_URI in .env

### 2.4 Start Backend

```bash
# From backend folder
npm run dev

# Output:
# ✅ MongoDB Connected
# 🚀 AgroLink Backend running on port 5000
# 📡 WebSocket server ready
```

**Backend should be running at:** `http://localhost:5000`

---

## Step 3: Frontend Installation & Setup

### 3.1 Install Dependencies

```bash
cd frontend
npm install
```

This installs:
- react
- react-router-dom
- axios
- framer-motion
- socket.io-client
- tailwindcss
- And more...

### 3.2 Configure Environment Variables

Create a `.env` file in the frontend folder:

```bash
cp .env.example .env
```

Edit `.env`:

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

### 3.3 Start Frontend

```bash
# From frontend folder
npm start

# Output:
# Compiled successfully!
# Local: http://localhost:3000
```

**Frontend should open at:** `http://localhost:3000`

---

## Step 4: Test the Platform

### 4.1 Introduction Screen
- Visit `http://localhost:3000`
- You should see the animated AgroLink intro screen
- Click "Get Started" button

### 4.2 Role Selection
- Choose "I am a Farmer" or "I am a Buyer"

### 4.3 Register Account

**For Farmer:**
- Enter Name (e.g., "Rajesh Kumar")
- Enter Location (e.g., "Punjab")
- Enter Phone (e.g., "9876543210")
- Optional: Crop name
- Click "Create Farm Account"

**For Buyer:**
- Step 1: Enter Name, Occupation, Email
- Step 2: Enter Phone → Send OTP (In dev mode, check toast for OTP)
- Step 3: Set Password & Location
- Click "Complete Registration"

### 4.4 Post a Crop (Farmers Only)
1. After login, you'll see the Farmer Dashboard
2. Fill crop details:
   - Crop Name: "Rice"
   - Crop Type: "Rice"
   - Price per kg: "40"
   - Description: "Organic rice, ready in 10 days"
   - Growth Stage: "Ready"
   - Location: "Punjab"
   - Quantity: "100 kg"
3. Click "Post Crop to Marketplace"

### 4.5 Browse Social Feed
1. Click "View Feed" or navigate to `/feed`
2. See all posted crops
3. Search, filter by crop/location/price
4. Like posts, comment, request contact
5. Visit farmer profiles

### 4.6 Test WebSocket (Real-time)
- Open two browser windows (farmer and buyer)
- Post a crop from farmer side
- Refresh buyer feed or wait for real-time update

---

## 📝 Test Account Credentials

### Pre-loaded Demo Data (Optional)

After registration, use test farmer to post sample crops:

**Farmer Account:**
Name: Demo Farmer
Phone: 9876543210 (any 10-digit number)
Location: Punjab

**Buyer Account:**
Email: buyer@test.com
Phone: 9876543220
Password: TestPass123

---

## 🔐 Security Testing

### 1. Test Rate Limiting
```bash
# Make 101 requests to any endpoint within 15 minutes
# 101st request should return: "Too many requests"
```

### 2. Test Input Validation
```bash
# Try invalid email: POST /auth/register with invalid email
# Should return validation error
```

### 3. Test OTP
```bash
# In development, OTP appears in toast notification
# In production, sent via Twilio SMS
```

### 4. Test JWT
```bash
# Try accessing protected endpoint without token
# Should return: "No authorization token, access denied"
```

---

## 🚀 Production Deployment

### Backend Deployment (Heroku Example)

```bash
# 1. Install Heroku CLI
npm install -g heroku

# 2. Login to Heroku
heroku login

# 3. Create app
heroku create agrolink-backend

# 4. Set environment variables
heroku config:set JWT_SECRET=your_production_secret
heroku config:set MONGO_URI=your_mongodb_atlas_uri
heroku config:set NODE_ENV=production

# 5. Deploy
git push heroku main
```

### Frontend Deployment (Vercel Example)

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Deploy
vercel

# 3. Set environment variables in Vercel dashboard
# REACT_APP_API_URL=https://agrolink-backend.herokuapp.com/api
```

---

## 🐛 Troubleshooting

### MongoDB Connection Error
```
❌ MongoDB Connection Error: connect ECONNREFUSED
Solution: Start MongoDB service or check MONGO_URI in .env
```

### Port Already in Use
```
❌ Error: listen EADDRINUSE: address already in use :::5000
Solution: Kill process on port 5000
# macOS/Linux: lsof -i :5000 | grep LISTEN | awk '{print $2}' | xargs kill
# Windows: netstat -ano | findstr :5000
```

### CORS Error
```
❌ Access to XMLHttpRequest blocked by CORS policy
Solution: Ensure backend is running and FRONTEND_URL is correct in .env
```

### Module Not Found
```
❌ Error: Cannot find module 'express'
Solution: Run npm install in both frontend and backend folders
```

### Token Expired
```
❌ Unauthorized: Token expired
Solution: Logout and login again to get new token
```

---

## 📊 Useful Commands

### Backend
```bash
npm run dev        # Start with nodemon (development)
npm start          # Start normally (production)
npm test           # Run tests (if configured)
```

### Frontend
```bash
npm start          # Start dev server
npm build          # Create production build
npm test           # Run tests
npm eject          # Advanced: expose Webpack config
```

### MongoDB
```bash
mongosh            # Connect to MongoDB shell
show dbs           # List all databases
use agrolink       # Use agrolink database
db.users.find()    # View all users
db.posts.find()    # View all posts
```

---

## 📚 Folder Structure Summary

```
backend/
  ├── src/
  │   ├── models/           # Database schemas
  │   ├── controllers/      # Business logic
  │   ├── routes/           # API routes
  │   ├── middleware/       # Auth, validation, error handling
  │   ├── services/         # Business services
  │   └── server.js         # Entry point
  └── package.json

frontend/
  ├── src/
  │   ├── pages/           # Full page components
  │   ├── components/      # Reusable components
  │   ├── styles/          # CSS styling
  │   ├── utils/           # Helper functions
  │   ├── services/        # API services
  │   ├── App.js           # Main component
  │   └── index.js         # Entry point
  ├── public/
  │   └── index.html       # HTML template
  └── package.json
```

---

## 🎓 Next Steps

1. **Explore the Code**: Understand the folder structure and how components interact
2. **Test All Features**: Create accounts, post crops, like posts, comment
3. **Try Different Roles**: Register as farmer and buyer
4. **Test Blockchain**: Record crops on blockchain and verify
5. **Deploy**: Follow deployment steps to host on cloud

---

## 📞 Support

For issues or questions:
1. Check the API_DOCUMENTATION.md for endpoint details
2. Review error messages in console
3. Check MongoDB for data integrity
4. Ensure all dependencies are installed correctly

---

**Happy Coding! 🌾🎉**

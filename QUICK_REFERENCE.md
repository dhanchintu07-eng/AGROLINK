# 🚀 AgroLink - Quick Reference Guide

## 📋 File Structure Quick Guide

### Backend Key Files

**Models** (Define database structure)
```
backend/src/models/
├── User.js                 # User schema with roles
├── FarmerProfile.js        # Farmer-specific data
├── Post.js                 # Crop listings
└── Interaction.js          # Likes, comments, contacts
```

**Controllers** (Handle business logic)
```
backend/src/controllers/
├── authController.js       # Login, registration, OTP
├── farmerController.js     # Farmer profile management
├── postController.js       # Create/read/update posts
└── blockchainController.js # Blockchain verification
```

**Routes** (API endpoints)
```
backend/src/routes/
├── authRoutes.js           # /api/auth/*
├── farmerRoutes.js         # /api/farmer/*
├── postRoutes.js           # /api/posts/*
└── blockchainRoutes.js     # /api/blockchain/*
```

**Middleware** (Request processing)
```
backend/src/middleware/
├── authMiddleware.js       # JWT verification
├── errorHandler.js         # Error responses
└── validators.js           # Input validation
```

**Entry Point**
```
backend/src/server.js       # Express app, MongoDB, Socket.io
```

---

### Frontend Key Files

**Pages** (Full page components)
```
frontend/src/pages/
├── IntroScreen.js          # Landing page
├── RoleSelection.js        # Choose farmer/buyer
├── FarmerRegistration.js   # Farmer sign up
├── BuyerRegistration.js    # Buyer sign up (with OTP)
├── FarmerDashboard.js      # Farmer home (post creation)
├── BuyerDashboard.js       # Buyer home (stats/search)
├── SocialFeed.js           # Main marketplace feed
├── FarmerProfile.js        # View farmer details
└── PostDetail.js           # View single post
```

**Key Files**
```
frontend/src/
├── App.js                  # Route definitions
├── index.js                # React DOM render
└── utils/api.js            # Axios configuration
```

**Styling**
```
frontend/src/styles/
├── index.css               # Global styles
└── tailwind.css            # Tailwind imports
```

---

## 🔌 API Endpoints Cheat Sheet

### Auth
```
POST   /api/auth/register        # Create account
POST   /api/auth/login           # Login
POST   /api/auth/send-otp        # Request OTP
POST   /api/auth/verify-otp      # Verify OTP
GET    /api/auth/me              # Get current user
```

### Posts
```
POST   /api/posts/create                      # Create post
GET    /api/posts?crop=rice&location=Punjab   # Get posts with filter
GET    /api/posts/:id                         # Get single post
PUT    /api/posts/:id                         # Update post
DELETE /api/posts/:id                         # Delete post
POST   /api/posts/:id/like                    # Like/unlike
POST   /api/posts/:id/comment                 # Add comment
POST   /api/posts/:id/request-contact         # Request contact
```

### Farmer
```
PUT    /api/farmer/profile/update        # Update profile
GET    /api/farmer/profile/:farmerId     # Get farmer profile
POST   /api/farmer/image/upload          # Upload farm image
POST   /api/farmer/:farmerId/follow      # Follow farmer
POST   /api/farmer/:farmerId/unfollow    # Unfollow farmer
POST   /api/farmer/:farmerId/rate        # Rate farmer
```

### Blockchain
```
POST   /api/blockchain/record/:postId               # Record on blockchain
GET    /api/blockchain/verify/:postId               # Verify authenticity
GET    /api/blockchain/history/:farmerId            # Get blockchain history
GET    /api/blockchain/transparency/:postId         # Get transparency report
```

---

## 💡 Common Tasks

### Add a New API Endpoint

1. **Create route** in `/routes/`
   ```javascript
   router.post('/path', authMiddleware, controller.functionName);
   ```

2. **Create controller** in `/controllers/`
   ```javascript
   export const functionName = async (req, res, next) => {
     try {
       // logic
       res.json({ success: true, data });
     } catch (error) {
       next(error);
     }
   };
   ```

3. **Test with Postman/curl**
   ```bash
   curl -X POST http://localhost:5000/api/route \
     -H "Authorization: Bearer {token}" \
     -H "Content-Type: application/json" \
     -d '{"key": "value"}'
   ```

### Add a New Page/Component

1. **Create file** in `frontend/src/pages/`
2. **Import in App.js**
3. **Add route** in App.js
4. **Use styling** from Tailwind CSS classes

### Debug API Issues

1. Check backend console for errors
2. Check browser Network tab
3. Verify JWT token is valid
4. Check .env configuration
5. Ensure MongoDB is connected

### Handle WebSocket Events

**Backend (server.js):**
```javascript
socket.on('eventName', (data) => {
  io.emit('responseEvent', processedData);
});
```

**Frontend (any component):**
```javascript
useEffect(() => {
  socket.on('responseEvent', (data) => {
    // Update UI
  });
}, []);
```

---

## 🔒 Security Checklist

- ✅ Passwords hashed with bcrypt
- ✅ JWT tokens for auth
- ✅ Rate limiting enabled
- ✅ Input validation with Joi
- ✅ CORS configured
- ✅ Security headers (Helmet)
- ✅ NoSQL injection prevention
- ✅ Error messages don't leak sensitive data
- ✅ Suspicious activity logging
- ✅ OTP verification for sensitive operations

---

## 🧪 Testing Commands

```bash
# Test API endpoint
curl -X GET http://localhost:5000/api/posts

# Test with token
curl -X GET http://localhost:5000/api/posts \
  -H "Authorization: Bearer YOUR_TOKEN"

# Check MongoDB
mongosh
use agrolink
db.users.find()
db.posts.find()

# Check if services running
lsof -i :5000    # Backend
lsof -i :3000    # Frontend
```

---

## 📊 Database Schema Summary

**User**
- name, email, password, phone, role, location
- isVerified, isPhoneVerified
- suspiciousActivity, preferences

**FarmerProfile**
- userId, cropName, cropType, description
- growthStage, pricePerKg, farmSize
- farmImages, certifications, rating
- followers, totalPosts

**Post**
- farmerId, cropName, cropType, description
- pricePerKg, location, imageUrl, growthStage
- availability, likes, comments, contactRequests
- blockchainHash, blockchainTxHash

**Interaction**
- postId, userId, type, content
- metadata (IP, userAgent), timestamp

---

## 🚀 Deployment Checklist

- [ ] Update .env with production values
- [ ] Set NODE_ENV=production
- [ ] Configure MongoDB Atlas
- [ ] Set strong JWT_SECRET
- [ ] Enable HTTPS
- [ ] Configure CORS for production domain
- [ ] Set up rate limiting for production
- [ ] Enable logging
- [ ] Setup error monitoring (Sentry)
- [ ] Test all endpoints in production
- [ ] Setup backup strategy

---

## 📱 Frontend Component Hierarchy

```
App
├── IntroScreen
├── RoleSelection
├── FarmerRegistration
├── BuyerRegistration
├── FarmerDashboard
│   └── Post Creation Form
├── BuyerDashboard
│   └── Statistics Cards
├── SocialFeed
│   ├── Filter Section
│   └── Post Cards
│       ├── Like Button
│       ├── Comment Section
│       └── Contact Button
├── FarmerProfile
│   ├── Profile Header
│   ├── Farm Details
│   └── Gallery
└── PostDetail
    ├── Image Display
    ├── Post Info
    ├── Comments
    └── Blockchain Badge
```

---

## 🔄 Data Flow

### User Registration
```
Form → Validation → Hash Password → Save to DB → Generate Token → Return User
```

### Post Creation
```
Form → Validation → Save Post → Update Farmer Stats → Emit Socket → Return Post
```

### Like Post
```
Request → Check Auth → Add/Remove from Likes → Update DB → Broadcast → Return Count
```

### Search Feed
```
Query Params → Build Filter → Query DB → Paginate → Populate Fields → Return Posts
```

---

## 🆘 Common Errors & Fixes

| Error | Solution |
|-------|----------|
| MongoDB Connection Refused | Start MongoDB: `mongod` |
| Port Already in Use | Kill process: `kill -9 $(lsof -t -i:5000)` |
| Module Not Found | Run `npm install` |
| CORS Error | Check FRONTEND_URL in .env |
| Token Expired | Login again to get new token |
| Validation Failed | Check required fields and formats |

---

## 📖 Documentation Files

| File | Purpose |
|------|---------|
| README.md | Project overview and features |
| API_DOCUMENTATION.md | Detailed endpoint documentation |
| SETUP_GUIDE.md | Installation and setup instructions |
| COMPLETION_SUMMARY.md | What was built and how |
| This File | Quick reference for developers |

---

## 🖇️ Quick Links

- **Backend Start**: `cd backend && npm run dev`
- **Frontend Start**: `cd frontend && npm start`
- **MongoDB**: `mongosh`
- **API Base URL**: `http://localhost:5000/api`
- **Frontend URL**: `http://localhost:3000`

---

## 💬 Code Style Guidelines

- Use async/await for promises
- Use arrow functions
- Validate inputs before processing
- Always wrap try/catch with next(error)
- Use meaningful variable names
- Add comments for complex logic
- Follow REST conventions
- Use consistent indentation (2 spaces)

---

**Happy Coding! 🌾**

Remember: When in doubt, check the documentation files!

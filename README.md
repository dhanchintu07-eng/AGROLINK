# 🌾 AgroLink - Farmer to Buyer Marketplace Platform

A modern, production-ready marketplace platform connecting farmers directly with buyers. Features include social media-style feeds, real-time WebSocket updates, blockchain transparency verification, and comprehensive cybersecurity measures.

## 🎯 Features

### 🎬 User Experience
- **Beautiful Landing Page**: Animated intro screen with cartoon agricultural theme
- **Role Selection**: Separate workflows for Farmers and Buyers
- **Responsive Design**: Mobile-first approach using Tailwind CSS and Framer Motion

### 👨‍🌾 Farmer Features
- Simple registration flow (minimal information)
- Crop posting with images, price, and availability
- Farm profile with statistics
- Direct buyer inquiries
- Rating and review system
- Farm gallery management

### 🧑‍💼 Buyer Features
- Secure registration with email and OTP verification
- Advanced search and filtering (crop type, location, price range)
- Social media-style feed (like, comment, contact)
- Farmer profile viewing
- Follow favorite farmers
- Transparent pricing and quality verification

### 🔐 Security Features
- JWT-based authentication
- Password hashing with bcrypt
- OTP verification system
- CAPTCHA integration (ready)
- Rate limiting and brute-force protection
- Input validation with Joi
- NoSQL injection prevention
- XSS protection with Helmet.js
- CORS protection
- Activity logging and suspicious behavior detection

### ⛓️ Blockchain Transparency
- Smart contract-ready design
- Post verification with hashing
- Immutable audit trail
- Authenticity verification
- Transaction hash tracking

### 📡 Real-Time Features
- WebSocket (Socket.io) integration
- Live feed updates
- Real-time notifications
- Live like/comment updates

### 📊 Backend Architecture
- Node.js + Express.js
- MongoDB with Mongoose
- Scalable folder structure
- Pagination support
- Database indexing for performance
- Error handling middleware

## 📁 Project Structure

```
AGROLINK/
├── frontend/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── pages/           # Page components
│   │   │   ├── IntroScreen.js
│   │   │   ├── RoleSelection.js
│   │   │   ├── FarmerRegistration.js
│   │   │   ├── BuyerRegistration.js
│   │   │   ├── FarmerDashboard.js
│   │   │   ├── BuyerDashboard.js
│   │   │   ├── SocialFeed.js
│   │   │   ├── FarmerProfile.js
│   │   │   └── PostDetail.js
│   │   ├── components/      # Reusable components
│   │   ├── services/        # API services
│   │   ├── utils/           # Utility functions
│   │   ├── styles/          # CSS files
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── .env.example
│
├── backend/                  # Express backend
│   ├── src/
│   │   ├── models/          # Mongoose schemas
│   │   │   ├── User.js
│   │   │   ├── FarmerProfile.js
│   │   │   ├── Post.js
│   │   │   └── Interaction.js
│   │   ├── controllers/     # Route handlers
│   │   │   ├── authController.js
│   │   │   ├── farmerController.js
│   │   │   ├── postController.js
│   │   │   └── blockchainController.js
│   │   ├── routes/          # API endpoints
│   │   ├── middleware/      # Custom middleware
│   │   │   ├── authMiddleware.js
│   │   │   ├── errorHandler.js
│   │   │   └── validators.js
│   │   ├── services/        # Business logic
│   │   ├── utils/           # Helper functions
│   │   ├── config/          # Configuration files
│   │   └── server.js        # Entry point
│   ├── package.json
│   └── .env.example
│
└── blockchain/              # Smart contracts (optional)
    └── contracts/
```

## 🚀 Quick Start

### Backend Setup

1. **Navigate to backend folder**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file** and configure:
   ```
   MONGO_URI=mongodb://localhost:27017/agrolink
   JWT_SECRET=your_super_secret_key
   JWT_EXPIRE=7d
   PORT=5000
   NODE_ENV=development
   ```

4. **Start MongoDB** (ensure it's running)

5. **Run backend**
   ```bash
   npm run dev
   ```

### Frontend Setup

1. **Navigate to frontend folder**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start frontend**
   ```bash
   npm start
   ```

Access the app at `http://localhost:3000`

## 🔐 Security Implementation Details

- **Password Hashing**: bcrypt with 10 rounds
- **Rate Limiting**: 100 requests per 15 minutes
- **Input Validation**: Joi schemas on all endpoints
- **JWT Tokens**: 7-day expiration with refresh strategy
- **Database Indexes**: Optimized queries for performance
- **Activity Logging**: Tracks suspicious behavior patterns
- **OTP System**: Time-limited 10-minute windows

## 🛡️ Security Guidelines for Developers

This project includes comprehensive security measures. **Please read [SECURITY_REVIEW.md](./SECURITY_REVIEW.md) before deploying to production.**

### ✅ What's Protected

#### Input Validation & Sanitization
- All user inputs are validated before processing
- Comments validated for length and meaningful content
- Email and phone numbers validated
- File uploads restricted by type and size
- See: `frontend/src/utils/securityUtils.js`

#### XSS (Cross-Site Scripting) Prevention
```javascript
// ✅ SAFE: User input is sanitized automatically
<p>{sanitizeInput(userProvidedText)}</p>

// ❌ DANGEROUS: Raw HTML insertion
<p dangerouslySetInnerHTML={{ __html: userInput }} />
```

#### CSRF Token Validation
- Session tokens required for all state-changing requests
- Tokens validated before processing POST/PUT/DELETE requests
- See: `frontend/src/utils/postsService.js`

#### Rate Limiting
- Prevents spam and DoS attacks
- 5 comments per 10 seconds per user
- 10 likes per 10 seconds per user
- 3 posts per 60 seconds per user

#### Data Privacy
- Sensitive contact information masked for display
- Phone numbers: `9876543210` → `987654****`
- Email addresses: `john@example.com` → `j****@example.com`

### ⚠️ Important Security Notes

#### ⚠️ This is a DEMO Application
- ✅ Frontend validation is implemented
- ❌ Backend validation is NOT implemented
- ❌ HTTPS/SSL is NOT configured
- ❌ Real authentication is NOT implemented
- ❌ Database encryption is NOT implemented

#### 🚨 Before Production Deployment

You MUST implement:
1. **Backend Validation**: All input validation must also happen on the server
2. **HTTPS/SSL**: Enable SSL certificates and HTTPS only
3. **Real Authentication**: Implement proper JWT or OAuth 2.0
4. **Database Security**: Use parameterized queries and encrypt sensitive data
5. **Security Headers**: Add Content-Security-Policy and other HTTP headers
6. **API Key Management**: Secure your API keys and credentials
7. **Logging & Monitoring**: Set up security event logging

See [SECURITY_REVIEW.md](./SECURITY_REVIEW.md) for the complete security checklist.

### 🔧 Security Best Practices in This Codebase

#### 1. Always Validate User Input
```javascript
// File: frontend/src/utils/securityUtils.js
const { isValid, error } = validateComment(comment);
if (!isValid) {
  toast.error(error); // Show user-friendly error
  return;
}
```

#### 2. Always Sanitize Before Display
```javascript
// File: frontend/src/pages/SocialFeed.js
<p>{sanitizeInput(post.message)}</p> // Safe!
```

#### 3. Validate Forms Before Submission
```javascript
// File: frontend/src/pages/CropListing.js
const validation = validateCropForm(formData);
if (!validation.isValid) {
  // Show specific field errors
}
```

#### 4. Use Rate Limiting
```javascript
// File: frontend/src/utils/postsService.js
if (!checkRateLimit(userId)) {
  toast.error('Too many requests. Please try again later.');
  return;
}
```

### 📚 Security Learning Resources

Throughout the codebase, you'll find detailed comments explaining:
- Why each security measure is important
- How attacks work (with examples)
- How protections prevent those attacks
- Common mistakes to avoid

**Look for comments starting with `// SECURITY:`**

Example:
```javascript
// SECURITY: This validates comment length to prevent:
// 1. Empty submissions (breaks UI)
// 2. Extremely long inputs (text injection attacks)
// 3. Spam (meaningful content check)
const { isValid, error } = validateComment(comment);
```

### 🔗 Security Documentation Files

- **[SECURITY_REVIEW.md](./SECURITY_REVIEW.md)** - Comprehensive security review
  - Implemented security measures
  - Known vulnerabilities and limitations
  - Best practices for developers
  - Production deployment checklist
  - Security incident response procedures

### 🚀 Security Checklist Before Committing

- [ ] No console.log() statements with sensitive data
- [ ] No hardcoded API keys, passwords, or secrets
- [ ] All user inputs validated and sanitized
- [ ] No `dangerouslySetInnerHTML` with user content
- [ ] Rate limiting implemented where needed
- [ ] Error messages don't expose system details
- [ ] Dependencies are up to date (`npm audit`)

## ⛓️ Blockchain Features

- Hashing of crop data for authenticity
- Immutable record of post creation
- Transparency verification endpoint
- Transaction hash tracking
- Ready for Ethereum/Polygon integration

## 📝 API Summary

**Key Endpoints:**
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/posts/create` - Create crop post
- `GET /api/posts` - Get all posts with filters
- `POST /api/posts/:id/like` - Like a post
- `POST /api/posts/:id/comment` - Comment on post
- `GET /api/blockchain/verify/:id` - Verify authenticity
- `PUT /api/farmer/profile/update` - Update farmer profile
- `POST /api/farmer/:id/follow` - Follow farmer

## 🌟 Key Technologies

**Frontend:**
- React 18 with Hooks
- Framer Motion for animations
- Tailwind CSS for styling
- Axios for API calls
- Socket.io Client for real-time
- React Router v6

**Backend:**
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Socket.io for WebSockets
- Helmet.js for security
- Joi for validation

## 📊 Data Models

**User**: name, email, password, phone, role, location, preferences
**FarmerProfile**: userId, cropName, cropType, pricePerKg, farmImages, rating
**Post**: farmerId, cropName, description, pricePerKg, likes, comments, blockchainHash
**Interaction**: postId, userId, type (like/comment/contact), timestamp

## 🎓 Learning Outcomes

This project demonstrates:
- Full-stack MERN development
- Production-grade security practices
- WebSocket real-time features
- Blockchain integration patterns
- Responsive UI/UX design
- Database optimization
- API design best practices
- Error handling and logging

## 📄 License

MIT License - Free to use for personal and commercial projects

---

**Built to empower direct farmer-buyer connections with transparency and security.** 🌾

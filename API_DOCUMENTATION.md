# API Documentation - AgroLink

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require JWT token in header:
```
Authorization: Bearer {token}
```

---

## Authentication Endpoints

### 1. Register User
**Request:**
```
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "phone": "9876543210",
  "role": "farmer",
  "location": "Delhi"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "role": "farmer",
    "location": "Delhi"
  }
}
```

### 2. Login
**Request:**
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Logged in successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "role": "farmer",
    "location": "Delhi"
  }
}
```

### 3. Send OTP
**Request:**
```
POST /auth/send-otp
Content-Type: application/json

{
  "phone": "9876543210"
}
```

**Response:**
```json
{
  "success": true,
  "message": "OTP sent successfully",
  "otp": "123456"
}
```

### 4. Verify OTP
**Request:**
```
POST /auth/verify-otp
Content-Type: application/json

{
  "phone": "9876543210",
  "otp": "123456"
}
```

**Response:**
```json
{
  "success": true,
  "message": "OTP verified successfully"
}
```

### 5. Get Current User
**Request:**
```
GET /auth/me
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "role": "farmer",
    "location": "Delhi",
    "avatar": null,
    "isVerified": true,
    "isPhoneVerified": true,
    "createdAt": "2024-01-01T10:00:00Z"
  }
}
```

---

## Post Endpoints

### 1. Create Post
**Request:**
```
POST /posts/create
Authorization: Bearer {token}
Content-Type: application/json

{
  "cropName": "Basmati Rice",
  "cropType": "rice",
  "description": "Premium quality basmati rice, organic farming, ready for harvest",
  "pricePerKg": 45,
  "growthStage": "ready",
  "location": "Punjab",
  "imageUrl": "https://example.com/rice.jpg",
  "availability": {
    "quantity": 500,
    "unit": "kg"
  }
}
```

**Response:**
```json
{
  "success": true,
  "message": "Post created successfully",
  "post": {
    "id": "507f1f77bcf86cd799439012",
    "farmerId": {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "phone": "9876543210",
      "location": "Punjab",
      "avatar": null
    },
    "cropName": "Basmati Rice",
    "cropType": "rice",
    "description": "Premium quality basmati rice...",
    "pricePerKg": 45,
    "growthStage": "ready",
    "location": "Punjab",
    "imageUrl": "https://example.com/rice.jpg",
    "availability": {
      "quantity": 500,
      "unit": "kg"
    },
    "likes": [],
    "comments": [],
    "createdAt": "2024-01-01T10:00:00Z"
  }
}
```

### 2. Get All Posts (with Filtering)
**Request:**
```
GET /posts?page=1&limit=10&cropType=rice&location=Punjab&minPrice=30&maxPrice=50&search=basmati
Authorization: Bearer {token} (optional)
```

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `cropType`: Filter by crop type
- `location`: Filter by location
- `minPrice`: Minimum price per kg
- `maxPrice`: Maximum price per kg
- `search`: Search in crop name and description
- `growthStage`: Filter by growth stage

**Response:**
```json
{
  "success": true,
  "posts": [
    {
      "id": "507f1f77bcf86cd799439012",
      "farmerId": {...},
      "cropName": "Basmati Rice",
      "cropType": "rice",
      "description": "...",
      "pricePerKg": 45,
      "location": "Punjab",
      "imageUrl": "...",
      "likes": [],
      "comments": [
        {
          "userId": {...},
          "text": "Great quality!",
          "createdAt": "2024-01-01T11:00:00Z"
        }
      ],
      "createdAt": "2024-01-01T10:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 245,
    "pages": 25
  }
}
```

### 3. Get Post by ID
**Request:**
```
GET /posts/:postId
```

**Response:**
```json
{
  "success": true,
  "post": {
    "id": "507f1f77bcf86cd799439012",
    "farmerId": {...},
    "cropName": "Basmati Rice",
    "description": "...",
    "pricePerKg": 45,
    "likes": ["507f1f77bcf86cd799439013"],
    "comments": [...]
  }
}
```

### 4. Update Post
**Request:**
```
PUT /posts/:postId
Authorization: Bearer {token}
Content-Type: application/json

{
  "cropName": "Basmati Rice",
  "description": "Updated description",
  "pricePerKg": 43,
  "location": "Punjab",
  "imageUrl": "https://example.com/new-rice.jpg"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Post updated successfully",
  "post": {...}
}
```

### 5. Delete Post
**Request:**
```
DELETE /posts/:postId
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "message": "Post deleted successfully"
}
```

### 6. Like Post
**Request:**
```
POST /posts/:postId/like
Authorization: Bearer {token}
```

**Response (First Like):**
```json
{
  "success": true,
  "message": "Post liked",
  "likesCount": 1
}
```

**Response (Unlike):**
```json
{
  "success": true,
  "message": "Post unliked",
  "likesCount": 0
}
```

### 7. Add Comment
**Request:**
```
POST /posts/:postId/comment
Authorization: Bearer {token}
Content-Type: application/json

{
  "text": "Great quality produce! Ready to purchase."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Comment added",
  "comments": [
    {
      "userId": {
        "id": "507f1f77bcf86cd799439013",
        "name": "Jane Smith",
        "avatar": null
      },
      "text": "Great quality produce! Ready to purchase.",
      "createdAt": "2024-01-01T11:30:00Z"
    }
  ]
}
```

### 8. Request Contact
**Request:**
```
POST /posts/:postId/request-contact
Authorization: Bearer {token}
Content-Type: application/json

{
  "message": "Interested in purchasing 100kg of rice"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Contact request sent",
  "contactRequests": [
    {
      "buyerId": "507f1f77bcf86cd799439013",
      "message": "Interested in purchasing 100kg of rice",
      "requestedAt": "2024-01-01T12:00:00Z",
      "status": "pending"
    }
  ]
}
```

### 9. Get My Posts
**Request:**
```
GET /posts/my/posts?page=1&limit=10
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "posts": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 5,
    "pages": 1
  }
}
```

---

## Farmer Endpoints

### 1. Update Farmer Profile
**Request:**
```
PUT /farmer/profile/update
Authorization: Bearer {token}
Content-Type: application/json

{
  "cropName": "Basmati Rice",
  "cropType": "rice",
  "description": "Premium organic basmati rice",
  "growthStage": "ready",
  "pricePerKg": 45,
  "farmSize": 10
}
```

**Response:**
```json
{
  "success": true,
  "message": "Farmer profile updated",
  "farmerProfile": {
    "userId": "507f1f77bcf86cd799439011",
    "cropName": "Basmati Rice",
    "cropType": "rice",
    "description": "Premium organic basmati rice",
    "pricePerKg": 45,
    "taskSize": 10,
    "farmImages": [],
    "rating": {
      "average": 4.8,
      "count": 12
    },
    "totalPosts": 5,
    "followers": []
  }
}
```

### 2. Get Farmer Profile (Public)
**Request:**
```
GET /farmer/profile/:farmerId
```

**Response:**
```json
{
  "success": true,
  "farmerProfile": {
    "userId": {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "location": "Punjab",
      "phone": "9876543210",
      "avatar": null
    },
    "cropName": "Basmati Rice",
    "cropType": "rice",
    "description": "Premium organic basmati rice",
    "pricePerKg": 45,
    "farmSize": 10,
    "farmImages": [
      {
        "url": "https://example.com/farm1.jpg",
        "uploadedAt": "2024-01-01T10:00:00Z"
      }
    ],
    "rating": {
      "average": 4.8,
      "count": 12
    },
    "totalPosts": 5,
    "followers": ["507f1f77bcf86cd799439013"]
  }
}
```

### 3. Get My Profile
**Request:**
```
GET /farmer/profile/me
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "farmerProfile": {...}
}
```

### 4. Upload Farm Image
**Request:**
```
POST /farmer/image/upload
Authorization: Bearer {token}
Content-Type: application/json

{
  "imageUrl": "https://example.com/farm-photo.jpg"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Farm image uploaded",
  "farmImages": [
    {
      "url": "https://example.com/farm-photo.jpg",
      "uploadedAt": "2024-01-01T13:00:00Z"
    }
  ]
}
```

### 5. Follow Farmer
**Request:**
```
POST /farmer/:farmerId/follow
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "message": "Farmer followed",
  "followersCount": 15
}
```

### 6. Unfollow Farmer
**Request:**
```
POST /farmer/:farmerId/unfollow
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "message": "Farmer unfollowed",
  "followersCount": 14
}
```

### 7. Rate Farmer
**Request:**
```
POST /farmer/:farmerId/rate
Authorization: Bearer {token}
Content-Type: application/json

{
  "rating": 5
}
```

**Response:**
```json
{
  "success": true,
  "message": "Rating added",
  "rating": {
    "average": 4.85,
    "count": 13
  }
}
```

---

## Blockchain Endpoints

### 1. Record Post on Blockchain
**Request:**
```
POST /blockchain/record/:postId
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "message": "Post recorded on blockchain",
  "blockchain": {
    "hash": "abc123def456ghi789jkl012mno345pqr678stu",
    "txHash": "0x1234567890abcdef",
    "timestamp": "2024-01-01T14:00:00Z"
  }
}
```

### 2. Verify Post Authenticity
**Request:**
```
GET /blockchain/verify/:postId
```

**Response:**
```json
{
  "success": true,
  "verified": true,
  "blockchain": {
    "hash": "abc123def456ghi789jkl012mno345pqr678stu",
    "txHash": "0x1234567890abcdef",
    "timestamp": "2024-01-01T14:00:00Z",
    "farmerId": "507f1f77bcf86cd799439011",
    "cropName": "Basmati Rice",
    "integrity": "intact"
  }
}
```

### 3. Get Blockchain History
**Request:**
```
GET /blockchain/history/:farmerId
```

**Response:**
```json
{
  "success": true,
  "farmerId": "507f1f77bcf86cd799439011",
  "blockchainRecords": [
    {
      "postId": "507f1f77bcf86cd799439012",
      "cropName": "Basmati Rice",
      "pricePerKg": 45,
      "recordedAt": "2024-01-01T14:00:00Z",
      "blockchainHash": "abc123...",
      "txHash": "0x1234567890abcdef"
    }
  ],
  "totalRecords": 3
}
```

### 4. Get Transparency Report
**Request:**
```
GET /blockchain/transparency/:postId
```

**Response:**
```json
{
  "success": true,
  "transparencyReport": {
    "postId": "507f1f77bcf86cd799439012",
    "farmer": {
      "name": "John Doe",
      "location": "Punjab"
    },
    "crop": {
      "name": "Basmati Rice",
      "type": "rice",
      "description": "Premium organic...",
      "pricePerKg": 45,
      "growthStage": "ready"
    },
    "blockchain": {
      "recorded": true,
      "hash": "abc123...",
      "txHash": "0x1234567890abcdef"
    },
    "interactions": {
      "likes": 45,
      "comments": 12,
      "contactRequests": 3
    },
    "timeline": {
      "posted": "2024-01-01T10:00:00Z",
      "lastUpdated": "2024-01-02T15:30:00Z"
    }
  }
}
```

---

## Error Responses

### Validation Error
```json
{
  "success": false,
  "message": "Validation Error",
  "errors": [
    "Email is invalid",
    "Password must be at least 6 characters"
  ]
}
```

### Authentication Error
```json
{
  "success": false,
  "message": "No authorization token, access denied"
}
```

### Rate Limit Error
```json
{
  "success": false,
  "message": "Too many requests, please try again later."
}
```

### Server Error
```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

---

## Status Codes

- **200**: Success
- **201**: Created
- **400**: Bad Request (validation error)
- **401**: Unauthorized (missing/invalid token)
- **403**: Forbidden (permission denied)
- **404**: Not Found
- **429**: Too Many Requests (rate limit)
- **500**: Internal Server Error

---

## WebSocket Events

**Client → Server:**
```javascript
socket.emit('newPost', postData);
socket.emit('postLiked', { postId, userId });
socket.emit('commentAdded', { postId, comment });
socket.emit('contactRequest', { postId, message });
```

**Server → Client:**
```javascript
socket.on('postCreated', (post) => {...});
socket.on('postLiked', (data) => {...});
socket.on('commentAdded', (data) => {...});
socket.on('contactRequest', (data) => {...});
```

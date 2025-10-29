# CSC Labs API Documentation

Base URL: `http://localhost:5000` (Development) | `https://api.csclabs.co.ke` (Production)

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

---

## Authentication Endpoints

### Register User

**POST** `/api/auth/register`

Create a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "+254700000000"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "user_id",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "user",
    "subscriptions": []
  },
  "message": "User registered successfully"
}
```

---

### Login

**POST** `/api/auth/login`

Authenticate a user and receive a JWT token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "user_id",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe"
  },
  "message": "Login successful"
}
```

---

### Get Profile

**GET** `/api/auth/profile`

Get the authenticated user's profile.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "user": {
    "_id": "user_id",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "subscriptions": [],
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### Update Profile

**PUT** `/api/auth/profile`

Update user profile information.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "+254700000000",
  "walletAddress": "0x..."
}
```

**Response:**
```json
{
  "success": true,
  "user": {
    "_id": "user_id",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "phoneNumber": "+254700000000",
    "walletAddress": "0x..."
  },
  "message": "Profile updated successfully"
}
```

---

## DAO Campaign Endpoints

### Get All Campaigns

**GET** `/api/dao/campaigns`

Get all campaigns for the authenticated user.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "campaign_id",
      "userId": "user_id",
      "title": "Help Build School",
      "description": "Campaign description",
      "goalAmount": 100000,
      "currentAmount": 50000,
      "status": "active",
      "campaignId": "dao_campaign_id",
      "ipfsHash": "Qm...",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### Get Campaign by ID

**GET** `/api/dao/campaigns/:id`

Get a specific campaign by ID.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "campaign_id",
    "userId": "user_id",
    "title": "Help Build School",
    "description": "Campaign description",
    "goalAmount": 100000,
    "currentAmount": 50000,
    "status": "active"
  }
}
```

---

### Create Campaign

**POST** `/api/dao/campaigns`

Create a new DAO campaign.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "daoContractAddress": "0x...",
  "campaignId": "unique_campaign_id",
  "title": "Help Build School",
  "description": "We need funds to build a school",
  "goalAmount": 100000,
  "currency": "MATIC",
  "ipfsHash": "Qm...",
  "beneficiaryAddress": "0x...",
  "category": "education",
  "imageUrl": "https://..."
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "campaign_id",
    "userId": "user_id",
    "title": "Help Build School",
    "status": "draft"
  },
  "message": "Campaign created successfully"
}
```

---

### Update Campaign

**PUT** `/api/dao/campaigns/:id`

Update an existing campaign.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "Updated Title",
  "description": "Updated description",
  "status": "active"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "campaign_id",
    "title": "Updated Title",
    "status": "active"
  },
  "message": "Campaign updated successfully"
}
```

---

### Delete Campaign

**DELETE** `/api/dao/campaigns/:id`

Delete a campaign.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Campaign deleted successfully"
}
```

---

### Get Campaign Analytics

**GET** `/api/dao/analytics`

Get analytics for all user campaigns.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalCampaigns": 10,
    "activeCampaigns": 5,
    "totalRaised": 500000,
    "totalGoal": 1000000,
    "successRate": 50
  }
}
```

---

## Payment Endpoints

### Initiate M-Pesa Payment

**POST** `/api/payments/mpesa/initiate`

Initiate an M-Pesa STK Push payment.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "amount": 1000,
  "phoneNumber": "254700000000",
  "accountReference": "CSC Labs Subscription",
  "transactionDesc": "Monthly subscription payment"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "paymentId": "payment_id",
    "checkoutRequestId": "ws_CO_...",
    "message": "STK Push sent successfully"
  }
}
```

---

### Verify Payment

**GET** `/api/payments/verify/:paymentId`

Verify the status of a payment.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "payment_id",
    "amount": 1000,
    "status": "completed",
    "mpesaReceiptNumber": "ABC123XYZ",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### Get Payment History

**GET** `/api/payments/history`

Get payment history for the authenticated user.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "payment_id",
      "amount": 1000,
      "currency": "KES",
      "paymentMethod": "mpesa",
      "status": "completed",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

## Error Responses

All endpoints may return error responses in the following format:

```json
{
  "success": false,
  "message": "Error message",
  "error": "Detailed error description"
}
```

### Common HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

---

## Rate Limiting

API requests are limited to 100 requests per 15 minutes per IP address.

---

## Webhooks

### M-Pesa Callback

**POST** `/api/payments/mpesa/callback`

This endpoint receives M-Pesa payment callbacks. It should be configured in your M-Pesa dashboard.

**Note:** This is a public endpoint and does not require authentication.

---

## Integration with Mwananchi DAO

To integrate with the existing Mwananchi DAO system:

1. **Campaign Creation Flow:**
   - User creates campaign via CSC Labs frontend
   - CSC Labs backend stores campaign metadata
   - Frontend redirects to Mwananchi DAO portal with JWT token
   - DAO system creates smart contract and returns campaign ID
   - CSC Labs backend updates campaign with DAO contract address

2. **Data Synchronization:**
   - DAO system sends webhook to CSC Labs when campaign is updated
   - CSC Labs queries DAO API for real-time campaign data
   - Campaign amounts and status are synced periodically

3. **Authentication:**
   - CSC Labs issues JWT token for authenticated users
   - DAO portal validates token with CSC Labs API
   - Single sign-on experience for users

---

## Testing

Use the following test credentials in development:

**Test User:**
- Email: test@csclabs.co.ke
- Password: test123

**M-Pesa Test:**
- Phone: 254708374149
- PIN: 1234

---

For more information, contact: dev@csclabs.co.ke


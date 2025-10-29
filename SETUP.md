# CSC Labs Platform - Setup Guide

This guide will help you set up and run the CSC Labs SaaS platform locally.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB Atlas Account** - [Sign up](https://www.mongodb.com/cloud/atlas)
- **Git** - [Download](https://git-scm.com/)

## Step 1: Clone and Install

```bash
# Navigate to the project directory
cd "Cyber Space Classics Laboratories"

# Install root dependencies
npm install

# Install all workspace dependencies
npm run install:all
```

## Step 2: Set Up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier is fine for development)
3. Create a database user with read/write permissions
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get your connection string (it looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)

## Step 3: Configure Environment Variables

### Backend Configuration

Create `apps/backend/.env` file:

```bash
# Copy the example file
cp apps/backend/.env.example apps/backend/.env
```

Edit `apps/backend/.env` and update:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database - REPLACE WITH YOUR MONGODB URI
MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/csc-labs?retryWrites=true&w=majority

# JWT Secret - CHANGE THIS TO A RANDOM STRING
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=7d

# M-Pesa Configuration (Optional for now - use sandbox credentials)
MPESA_CONSUMER_KEY=your_mpesa_consumer_key
MPESA_CONSUMER_SECRET=your_mpesa_consumer_secret
MPESA_SHORTCODE=174379
MPESA_PASSKEY=your_mpesa_passkey
MPESA_CALLBACK_URL=http://localhost:5000/api/payments/mpesa/callback
MPESA_TIMEOUT_URL=http://localhost:5000/api/payments/mpesa/timeout
MPESA_ENVIRONMENT=sandbox

# DAO Integration (Update when you have the DAO backend URL)
DAO_API_URL=https://dao-api.csclabs.co.ke
DAO_CONTRACT_ADDRESS=0x...
POLYGON_RPC_URL=https://polygon-rpc.com

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

### Frontend Configuration

Create `apps/frontend/.env.local` file:

```bash
# Copy the example file
cp apps/frontend/.env.local.example apps/frontend/.env.local
```

Edit `apps/frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_DAO_URL=https://dao.csclabs.co.ke
```

## Step 4: Build Shared Package

```bash
# Build the shared types package
cd packages/shared
npm run build
cd ../..
```

## Step 5: Run the Application

### Option 1: Run Both Frontend and Backend Together

```bash
# From the root directory
npm run dev
```

This will start:
- Backend API on http://localhost:5000
- Frontend on http://localhost:3000

### Option 2: Run Separately

**Terminal 1 - Backend:**
```bash
npm run dev:backend
```

**Terminal 2 - Frontend:**
```bash
npm run dev:frontend
```

## Step 6: Verify Installation

1. **Check Backend Health:**
   - Open http://localhost:5000/health
   - You should see: `{"success": true, "message": "CSC Labs API is running"}`

2. **Check Frontend:**
   - Open http://localhost:3000
   - You should see the CSC Labs homepage

3. **Test Registration:**
   - Go to http://localhost:3000/register
   - Create a test account
   - You should be redirected to the dashboard

## Step 7: M-Pesa Integration (Optional)

To enable M-Pesa payments:

1. **Get Sandbox Credentials:**
   - Go to [Safaricom Daraja](https://developer.safaricom.co.ke/)
   - Create an account
   - Create a new app
   - Get your Consumer Key and Consumer Secret

2. **Update Backend .env:**
   ```env
   MPESA_CONSUMER_KEY=your_actual_consumer_key
   MPESA_CONSUMER_SECRET=your_actual_consumer_secret
   MPESA_SHORTCODE=174379
   MPESA_PASSKEY=your_passkey
   ```

3. **Test M-Pesa:**
   - Use the test phone number: 254708374149
   - Use the test PIN: 1234

## Common Issues and Solutions

### Issue: "Cannot connect to MongoDB"
**Solution:** 
- Check your MongoDB URI is correct
- Ensure your IP is whitelisted in MongoDB Atlas
- Verify your database user credentials

### Issue: "Port 3000 or 5000 already in use"
**Solution:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### Issue: "Module not found @csc-labs/shared"
**Solution:**
```bash
cd packages/shared
npm run build
cd ../..
npm run install:all
```

### Issue: "JWT token errors"
**Solution:**
- Make sure JWT_SECRET is set in backend .env
- Clear browser localStorage and try logging in again

## Next Steps

1. **Integrate Mwananchi DAO:**
   - Update `DAO_API_URL` in backend .env
   - Update `NEXT_PUBLIC_DAO_URL` in frontend .env.local
   - Implement DAO API integration in `apps/backend/src/services/daoService.ts`

2. **Deploy to Production:**
   - See `DEPLOYMENT.md` for deployment instructions
   - Set up production MongoDB cluster
   - Configure production M-Pesa credentials
   - Set up domain and SSL certificates

3. **Add More Features:**
   - Implement email notifications
   - Add admin dashboard
   - Integrate Cloudinary for image uploads
   - Add analytics and reporting

## Development Tips

- **Hot Reload:** Both frontend and backend support hot reload
- **API Testing:** Use Postman or Thunder Client to test API endpoints
- **Database GUI:** Use MongoDB Compass to view your database
- **Logs:** Check terminal output for errors and debugging info

## Support

If you encounter any issues:

1. Check the logs in your terminal
2. Verify all environment variables are set correctly
3. Ensure all dependencies are installed
4. Check MongoDB connection

## Project Structure

```
csc-labs-platform/
├── apps/
│   ├── frontend/          # Next.js application
│   │   ├── src/
│   │   │   ├── app/       # Pages and routes
│   │   │   ├── components/# React components
│   │   │   ├── lib/       # Utilities and API
│   │   │   └── store/     # State management
│   │   └── public/        # Static assets
│   └── backend/           # Express API
│       ├── src/
│       │   ├── controllers/
│       │   ├── models/
│       │   ├── routes/
│       │   ├── middleware/
│       │   └── config/
│       └── dist/          # Compiled JavaScript
├── packages/
│   └── shared/            # Shared types and constants
└── package.json           # Root package.json
```

## Useful Commands

```bash
# Install dependencies
npm run install:all

# Run development servers
npm run dev

# Build for production
npm run build

# Run frontend only
npm run dev:frontend

# Run backend only
npm run dev:backend

# Build shared package
cd packages/shared && npm run build
```

---

**Happy Coding! 🚀**


# CSC Labs SaaS Platform

> **Modern SaaS web platform for Cyber Space Classics Laboratories** — offering blockchain transparency tools, cybersecurity services, and corporate training.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Quick Start](#-quick-start)
- [Architecture](#-architecture)
- [Features](#-features)
- [Documentation](#-documentation)
- [Tech Stack](#-tech-stack)
- [Development](#-development)
- [Deployment](#-deployment)
- [Contributing](#-contributing)

---

## 🎯 Overview

CSC Labs is a **subscription-based SaaS platform** that provides access to three core services:

1. **🏛️ Mwananchi DAO** - Blockchain-based fundraising transparency system (integrates with existing DAO)
2. **🛡️ Cybersecurity Services** - VAPT and security audits
3. **📚 Corporate Training** - Professional development courses

### Key Principle

This platform **integrates** with the existing Mwananchi DAO system rather than recreating it. CSC Labs acts as the **subscription and management layer** on top of the DAO, handling:

- User authentication and authorization
- Subscription billing and management
- Campaign metadata storage
- Analytics and reporting
- Payment processing (M-Pesa, crypto)

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **MongoDB Atlas** account ([Sign up](https://www.mongodb.com/cloud/atlas))
- **M-Pesa Daraja API** credentials (optional, for payments)

### Automated Setup

**Windows (PowerShell):**
```powershell
.\scripts\setup.ps1
```

**Mac/Linux:**
```bash
chmod +x scripts/setup.sh
./scripts/setup.sh
```

### Manual Setup

```bash
# 1. Install dependencies
npm install

# 2. Build shared package
cd packages/shared
npm install && npm run build
cd ../..

# 3. Install backend dependencies
cd apps/backend
npm install
cd ../..

# 4. Install frontend dependencies
cd apps/frontend
npm install
cd ../..

# 5. Setup environment variables
cp apps/backend/.env.example apps/backend/.env
cp apps/frontend/.env.local.example apps/frontend/.env.local

# 6. Update .env files with your credentials
# Edit apps/backend/.env and apps/frontend/.env.local

# 7. Start development servers
npm run dev
```

### Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **API Health Check:** http://localhost:5000/health

---

## 🏗️ Architecture

This is a **monorepo** containing:

```
csc-labs-platform/
├── apps/
│   ├── frontend/          # Next.js 14 application
│   ├── backend/           # Express API server
├── packages/
│   └── shared/            # Shared TypeScript types & constants
├── scripts/               # Setup and utility scripts
└── docs/                  # Documentation
```

### Platform Domains

| Domain | Purpose | Status |
|--------|---------|--------|
| `www.csclabs.co.ke` | Main company website | ✅ Ready |
| `dao.csclabs.co.ke` | Mwananchi DAO portal | 🔄 Integration needed |
| `admin.csclabs.co.ke` | Admin dashboard | 📋 Planned |
| `api.csclabs.co.ke` | Backend API | ✅ Ready |

---

## ✨ Features

### For Users
- ✅ Secure registration and login (JWT-based)
- ✅ Personal dashboard with service overview
- ✅ Subscription management (4 pricing tiers)
- ✅ M-Pesa payment integration
- ✅ Campaign metadata tracking
- ✅ Payment history

### For Administrators
- 🔄 User management (planned)
- 🔄 Subscription analytics (planned)
- 🔄 Revenue reporting (planned)
- 🔄 System monitoring (planned)

### For Developers
- ✅ RESTful API with comprehensive documentation
- ✅ TypeScript support throughout
- ✅ Modular architecture
- ✅ Easy deployment to Vercel/Render
- ✅ Environment-based configuration

---

## 📚 Documentation

| Document | Description |
|----------|-------------|
| **[SETUP.md](SETUP.md)** | Detailed development environment setup |
| **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)** | Complete API reference with examples |
| **[DAO_INTEGRATION_GUIDE.md](DAO_INTEGRATION_GUIDE.md)** | How to integrate with Mwananchi DAO |
| **[DEPLOYMENT.md](DEPLOYMENT.md)** | Production deployment guide |
| **[ROADMAP.md](ROADMAP.md)** | Product roadmap and future plans |
| **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** | Comprehensive project overview |

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** Next.js 14 (App Router)
- **UI Library:** React 18
- **Styling:** TailwindCSS
- **Language:** TypeScript
- **State Management:** Zustand
- **HTTP Client:** Axios
- **Notifications:** React Hot Toast

### Backend
- **Runtime:** Node.js 18+
- **Framework:** Express.js
- **Language:** TypeScript
- **Database:** MongoDB + Mongoose
- **Authentication:** JWT (jsonwebtoken)
- **Password Hashing:** bcryptjs
- **Validation:** Express Validator
- **Security:** Helmet, CORS, Rate Limiting

### Blockchain & Payments
- **Blockchain:** Polygon (via Ethers.js)
- **Mobile Money:** M-Pesa Daraja API
- **Crypto Payments:** Planned (MATIC, USDC)

### DevOps
- **Version Control:** Git
- **Monorepo:** npm workspaces
- **Frontend Hosting:** Vercel
- **Backend Hosting:** Render / AWS
- **Database:** MongoDB Atlas
- **Monitoring:** Planned (Sentry)

---

## 💻 Development

### Available Scripts

```bash
# Start both frontend and backend
npm run dev

# Start frontend only (port 3000)
npm run dev:frontend

# Start backend only (port 5000)
npm run dev:backend

# Build all packages
npm run build

# Build shared package
npm run build:shared

# Build backend
npm run build:backend

# Build frontend
npm run build:frontend

# Run tests (when implemented)
npm test
```

### Project Structure

```
csc-labs-platform/
├── apps/
│   ├── frontend/                 # Next.js application
│   │   ├── src/
│   │   │   ├── app/             # Pages (App Router)
│   │   │   │   ├── page.tsx     # Landing page
│   │   │   │   ├── login/       # Login page
│   │   │   │   ├── register/    # Registration
│   │   │   │   ├── dashboard/   # User dashboard
│   │   │   │   └── pricing/     # Pricing page
│   │   │   ├── components/      # React components
│   │   │   ├── lib/             # Utilities & API client
│   │   │   └── store/           # Zustand stores
│   │   ├── public/              # Static assets
│   │   └── package.json
│   │
│   └── backend/                  # Express API
│       ├── src/
│       │   ├── controllers/     # Request handlers
│       │   ├── models/          # Mongoose models
│       │   ├── routes/          # API routes
│       │   ├── middleware/      # Express middleware
│       │   ├── config/          # Configuration
│       │   └── index.ts         # Server entry
│       └── package.json
│
├── packages/
│   └── shared/                   # Shared code
│       ├── src/
│       │   ├── types/           # TypeScript types
│       │   └── constants/       # Shared constants
│       └── package.json
│
├── scripts/
│   ├── setup.ps1                # Windows setup
│   └── setup.sh                 # Mac/Linux setup
│
├── SETUP.md                     # Setup guide
├── API_DOCUMENTATION.md         # API reference
├── DAO_INTEGRATION_GUIDE.md     # DAO integration
├── DEPLOYMENT.md                # Deployment guide
├── ROADMAP.md                   # Product roadmap
└── PROJECT_SUMMARY.md           # Project overview
```

---

## 🚢 Deployment

### Quick Deploy

**Frontend (Vercel):**
```bash
cd apps/frontend
vercel --prod
```

**Backend (Render):**
1. Push code to GitHub
2. Connect repository to Render
3. Configure environment variables
4. Deploy

See **[DEPLOYMENT.md](DEPLOYMENT.md)** for detailed instructions.

### Environment Variables

If you cannot add example files, create these manually.

**Production Backend:**
```env
NODE_ENV=production
MONGODB_URI=<atlas_connection_string>
JWT_SECRET=<strong_secret>
MPESA_CONSUMER_KEY=<production_key>
MPESA_CONSUMER_SECRET=<production_secret>
DAO_API_URL=https://dao-api.csclabs.co.ke
FRONTEND_URL=https://www.csclabs.co.ke
```

**Production Frontend:**
```env
NEXT_PUBLIC_API_URL=https://api.csclabs.co.ke
NEXT_PUBLIC_DAO_URL=https://dao.csclabs.co.ke
```

### GitHub Pages (Landing)

This repo includes a lightweight landing page for GitHub Pages at `docs/index.html`.

To enable Pages:
1. Go to GitHub → Settings → Pages
2. Source: `Deploy from a branch`
3. Branch: `main` and Folder: `/docs`
4. Save. The site will build in ~1–2 minutes.

The landing links to the DAO portal and the main app.

---

## 💳 Pricing Plans

| Plan | Price (KES/mo) | Campaigns | Features |
|------|----------------|-----------|----------|
| **Bronze** | 5,000 | 2 | Basic analytics, Email support |
| **Silver** | 15,000 | 5 | Advanced analytics, Priority support |
| **Gold** | 35,000 | 15 | Real-time insights, API access |
| **Platinum** | 75,000 | Unlimited | Enterprise features, No fees |

---

## 🔐 Security

- ✅ JWT-based authentication with 7-day expiry
- ✅ Secure password hashing with bcrypt (10 rounds)
- ✅ Environment variable protection
- ✅ CORS configuration
- ✅ Rate limiting (100 requests per 15 minutes)
- ✅ Helmet.js security headers
- ✅ Input validation and sanitization
- 🔄 Two-factor authentication (planned)

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📞 Support

For questions or issues:
- **Email:** dev@csclabs.co.ke
- **Documentation:** See markdown files in project root
- **Issues:** Create a GitHub issue

---

## 📄 License

MIT License - CSC Labs

Copyright (c) 2024 Cyber Space Classics Laboratories

---

## 🎉 Status

**Current Version:** 1.0.0 (MVP)

**Status:** ✅ Ready for integration testing and deployment

**Completed:**
- ✅ Project setup and architecture
- ✅ Backend API with authentication
- ✅ Frontend application with core pages
- ✅ M-Pesa payment integration
- ✅ Database models and schemas
- ✅ Comprehensive documentation

**Next Steps:**
1. Implement DAO integration webhooks
2. Add real-time campaign synchronization
3. Build admin dashboard
4. Deploy to production
5. User acceptance testing

See **[ROADMAP.md](ROADMAP.md)** for the complete product roadmap.

---

**Built with ❤️ by CSC Labs**


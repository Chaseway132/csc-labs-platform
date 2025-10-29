# CSC Labs Platform - Deployment Guide

This guide covers deploying the CSC Labs platform to production.

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Production Setup                          │
│                                                              │
│  Frontend (Vercel)          Backend (Render/AWS)            │
│  www.csclabs.co.ke    ◄───► api.csclabs.co.ke              │
│  dao.csclabs.co.ke          │                               │
│  admin.csclabs.co.ke        │                               │
│                             ▼                                │
│                    MongoDB Atlas (Cloud)                     │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## Prerequisites

- Domain name (e.g., csclabs.co.ke)
- GitHub account
- Vercel account (free tier works)
- Render account or AWS account
- MongoDB Atlas account
- M-Pesa Daraja API credentials (production)

---

## Part 1: Database Setup (MongoDB Atlas)

### 1. Create Production Cluster

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (M10 or higher for production)
3. Choose region closest to your users (e.g., Frankfurt for Kenya)
4. Enable backup and monitoring

### 2. Configure Security

```bash
# Create database user
Username: csc_labs_prod
Password: <generate strong password>
Role: readWrite on csc-labs database

# Network Access
# Add your backend server IPs
# Or use 0.0.0.0/0 (less secure but easier)
```

### 3. Get Connection String

```
mongodb+srv://csc_labs_prod:<password>@cluster.mongodb.net/csc-labs?retryWrites=true&w=majority
```

---

## Part 2: Backend Deployment (Render)

### Option A: Deploy to Render (Recommended)

1. **Push code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/csc-labs.git
   git push -u origin main
   ```

2. **Create Render account:**
   - Go to [Render.com](https://render.com)
   - Sign up with GitHub

3. **Create new Web Service:**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     ```
     Name: csc-labs-api
     Region: Frankfurt (closest to Kenya)
     Branch: main
     Root Directory: apps/backend
     Runtime: Node
     Build Command: npm install && npm run build
     Start Command: npm start
     ```

4. **Add Environment Variables:**
   ```env
   NODE_ENV=production
   PORT=5000
   MONGODB_URI=<your_mongodb_atlas_uri>
   JWT_SECRET=<generate_strong_secret>
   JWT_EXPIRES_IN=7d
   
   # M-Pesa Production
   MPESA_CONSUMER_KEY=<production_key>
   MPESA_CONSUMER_SECRET=<production_secret>
   MPESA_SHORTCODE=<your_shortcode>
   MPESA_PASSKEY=<your_passkey>
   MPESA_CALLBACK_URL=https://api.csclabs.co.ke/api/payments/mpesa/callback
   MPESA_TIMEOUT_URL=https://api.csclabs.co.ke/api/payments/mpesa/timeout
   MPESA_ENVIRONMENT=production
   
   # DAO Integration
   DAO_API_URL=https://dao-api.csclabs.co.ke
   DAO_API_KEY=<shared_secret>
   DAO_CONTRACT_ADDRESS=<contract_address>
   POLYGON_RPC_URL=https://polygon-rpc.com
   
   # Frontend URL
   FRONTEND_URL=https://www.csclabs.co.ke
   ```

5. **Deploy:**
   - Click "Create Web Service"
   - Wait for deployment (5-10 minutes)
   - Your API will be at: `https://csc-labs-api.onrender.com`

6. **Add Custom Domain:**
   - In Render dashboard, go to Settings → Custom Domain
   - Add: `api.csclabs.co.ke`
   - Update DNS records as instructed

### Option B: Deploy to AWS EC2

See `AWS_DEPLOYMENT.md` for detailed AWS instructions.

---

## Part 3: Frontend Deployment (Vercel)

### 1. Prepare Frontend

Update `apps/frontend/.env.production`:
```env
NEXT_PUBLIC_API_URL=https://api.csclabs.co.ke
NEXT_PUBLIC_DAO_URL=https://dao.csclabs.co.ke
```

### 2. Deploy to Vercel

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   cd apps/frontend
   vercel --prod
   ```

4. **Configure Project:**
   - Framework Preset: Next.js
   - Root Directory: apps/frontend
   - Build Command: npm run build
   - Output Directory: .next

5. **Add Environment Variables in Vercel Dashboard:**
   - Go to Project Settings → Environment Variables
   - Add production environment variables

### 3. Configure Custom Domains

In Vercel dashboard:

1. **Main domain:**
   - Add domain: `www.csclabs.co.ke`
   - Add domain: `csclabs.co.ke` (redirect to www)

2. **DAO subdomain:**
   - Create new Vercel project for DAO portal
   - Add domain: `dao.csclabs.co.ke`

3. **Admin subdomain:**
   - Add domain: `admin.csclabs.co.ke`

### 4. Update DNS Records

In your domain registrar (e.g., Namecheap, GoDaddy):

```
Type    Name    Value                           TTL
A       @       76.76.21.21                     3600
CNAME   www     cname.vercel-dns.com            3600
CNAME   dao     cname.vercel-dns.com            3600
CNAME   admin   cname.vercel-dns.com            3600
CNAME   api     <render-or-aws-endpoint>        3600
```

---

## Part 4: M-Pesa Production Setup

### 1. Get Production Credentials

1. Go to [Safaricom Daraja](https://developer.safaricom.co.ke/)
2. Create production app
3. Submit for approval (takes 1-2 weeks)
4. Get production credentials

### 2. Configure Callback URLs

In Daraja dashboard:
```
Callback URL: https://api.csclabs.co.ke/api/payments/mpesa/callback
Timeout URL: https://api.csclabs.co.ke/api/payments/mpesa/timeout
```

### 3. Test Production M-Pesa

```bash
# Use real phone number and amount
curl -X POST https://api.csclabs.co.ke/api/payments/mpesa/initiate \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 100,
    "phoneNumber": "254700000000",
    "accountReference": "Test Payment"
  }'
```

---

## Part 5: SSL/HTTPS Setup

### Vercel (Automatic)
- Vercel automatically provisions SSL certificates
- No action needed

### Render (Automatic)
- Render automatically provisions SSL certificates
- No action needed

### Custom Server (Manual)
```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d api.csclabs.co.ke

# Auto-renewal
sudo certbot renew --dry-run
```

---

## Part 6: Monitoring & Logging

### 1. Set Up Error Tracking (Sentry)

```bash
npm install @sentry/node @sentry/nextjs
```

**Backend (apps/backend/src/index.ts):**
```typescript
import * as Sentry from '@sentry/node';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
});
```

**Frontend (apps/frontend/next.config.js):**
```javascript
const { withSentryConfig } = require('@sentry/nextjs');

module.exports = withSentryConfig(nextConfig, {
  silent: true,
  org: 'csc-labs',
  project: 'frontend',
});
```

### 2. Set Up Uptime Monitoring

Use services like:
- [UptimeRobot](https://uptimerobot.com/) (Free)
- [Pingdom](https://www.pingdom.com/)
- [StatusCake](https://www.statuscake.com/)

Monitor:
- https://www.csclabs.co.ke
- https://api.csclabs.co.ke/health
- https://dao.csclabs.co.ke

### 3. Application Monitoring

**Render Dashboard:**
- View logs in real-time
- Monitor CPU and memory usage
- Set up alerts

**MongoDB Atlas:**
- Enable monitoring
- Set up alerts for high CPU/memory
- Monitor slow queries

---

## Part 7: Backup Strategy

### Database Backups

**MongoDB Atlas:**
- Enable continuous backup
- Set retention period (7 days minimum)
- Test restore process monthly

**Manual Backup:**
```bash
# Backup
mongodump --uri="<mongodb_uri>" --out=/backup/$(date +%Y%m%d)

# Restore
mongorestore --uri="<mongodb_uri>" /backup/20240101
```

### Code Backups

- Use GitHub for version control
- Tag releases: `git tag v1.0.0`
- Keep production branch separate

---

## Part 8: Performance Optimization

### 1. Enable Caching

**Backend (Redis):**
```bash
# Add Redis to Render
# Or use Upstash (serverless Redis)
```

### 2. CDN for Static Assets

- Vercel automatically uses CDN
- For images, use Cloudinary

### 3. Database Indexing

```javascript
// Add indexes to frequently queried fields
UserSchema.index({ email: 1 });
DAOCampaignSchema.index({ userId: 1, status: 1 });
PaymentSchema.index({ userId: 1, createdAt: -1 });
```

---

## Part 9: Security Checklist

- [ ] HTTPS enabled on all domains
- [ ] Environment variables secured
- [ ] Database access restricted
- [ ] API rate limiting enabled
- [ ] CORS configured properly
- [ ] JWT secrets are strong and unique
- [ ] M-Pesa credentials secured
- [ ] Regular security updates
- [ ] Backup strategy in place
- [ ] Monitoring and alerts configured

---

## Part 10: Post-Deployment

### 1. Test Everything

```bash
# Test API health
curl https://api.csclabs.co.ke/health

# Test registration
curl -X POST https://api.csclabs.co.ke/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123","firstName":"Test","lastName":"User"}'

# Test frontend
open https://www.csclabs.co.ke
```

### 2. Monitor for 24 Hours

- Check error logs
- Monitor response times
- Watch for failed requests
- Test M-Pesa payments

### 3. Set Up Analytics

- Google Analytics
- Mixpanel or Amplitude
- Custom analytics dashboard

---

## Troubleshooting

### Issue: 502 Bad Gateway
- Check backend is running
- Verify environment variables
- Check database connection

### Issue: CORS Errors
- Update FRONTEND_URL in backend .env
- Check CORS configuration in backend

### Issue: M-Pesa Callbacks Not Working
- Verify callback URL is accessible
- Check M-Pesa dashboard configuration
- Test with ngrok first

---

## Rollback Plan

If deployment fails:

1. **Revert to previous version:**
   ```bash
   git revert HEAD
   git push origin main
   ```

2. **Restore database:**
   ```bash
   mongorestore --uri="<mongodb_uri>" /backup/last-good-backup
   ```

3. **Notify users:**
   - Post status update
   - Send email notification

---

## Maintenance

### Weekly
- Check error logs
- Review performance metrics
- Test critical features

### Monthly
- Update dependencies
- Review security alerts
- Test backup restore
- Review and optimize database

### Quarterly
- Security audit
- Performance optimization
- User feedback review
- Feature planning

---

## Support

For deployment issues:
- Email: dev@csclabs.co.ke
- Slack: #csc-labs-dev

---

**Deployment Checklist:**

- [ ] MongoDB Atlas configured
- [ ] Backend deployed to Render/AWS
- [ ] Frontend deployed to Vercel
- [ ] Custom domains configured
- [ ] SSL certificates active
- [ ] M-Pesa production credentials
- [ ] Environment variables set
- [ ] Monitoring enabled
- [ ] Backups configured
- [ ] Security checklist complete
- [ ] All tests passing
- [ ] Documentation updated

---

Good luck with your deployment! 🚀


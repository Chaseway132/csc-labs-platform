# Mwananchi DAO Integration Guide

This guide explains how to integrate the existing Mwananchi DAO system with the CSC Labs SaaS platform.

## Overview

The CSC Labs platform acts as a **management and subscription layer** on top of the existing Mwananchi DAO system. It does NOT recreate the DAO smart contracts or blockchain logic. Instead, it:

1. Manages user authentication and subscriptions
2. Stores campaign metadata and user associations
3. Provides a unified dashboard for accessing DAO features
4. Handles payments and billing for DAO access
5. Offers analytics and reporting on top of DAO data

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     CSC Labs Platform                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Frontend   │  │   Backend    │  │   Database   │      │
│  │  (Next.js)   │◄─┤  (Express)   │◄─┤  (MongoDB)   │      │
│  └──────┬───────┘  └──────┬───────┘  └──────────────┘      │
│         │                  │                                 │
└─────────┼──────────────────┼─────────────────────────────────┘
          │                  │
          │                  │ API Calls
          │                  ▼
          │         ┌─────────────────┐
          │         │  Mwananchi DAO  │
          │         │   Backend API   │
          │         └────────┬────────┘
          │                  │
          │                  ▼
          │         ┌─────────────────┐
          │         │ Smart Contracts │
          └────────►│   (Polygon)     │
                    └─────────────────┘
```

## Integration Points

### 1. Authentication Flow

**CSC Labs handles all authentication:**

```javascript
// User logs in to CSC Labs
POST /api/auth/login
{
  "email": "user@example.com",
  "password": "password123"
}

// CSC Labs returns JWT token
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": { ... }
}

// When user accesses DAO portal, CSC Labs passes token
// DAO portal validates token with CSC Labs API
GET /api/auth/verify
Authorization: Bearer <token>
```

**Implementation in DAO Portal:**

```javascript
// In your DAO frontend
const validateCSCToken = async (token) => {
  const response = await fetch('https://api.csclabs.co.ke/api/auth/verify', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  if (response.ok) {
    const { user } = await response.json();
    return user;
  }
  
  throw new Error('Invalid token');
};
```

---

### 2. Campaign Creation Flow

**Step-by-step process:**

1. **User initiates campaign creation in CSC Labs:**
   ```javascript
   // CSC Labs frontend
   const createCampaign = async (campaignData) => {
     // First, create metadata record in CSC Labs
     const response = await fetch('/api/dao/campaigns', {
       method: 'POST',
       headers: {
         'Authorization': `Bearer ${token}`,
         'Content-Type': 'application/json'
       },
       body: JSON.stringify({
         title: campaignData.title,
         description: campaignData.description,
         goalAmount: campaignData.goalAmount,
         // ... other fields
       })
     });
     
     const { data } = await response.json();
     return data._id; // CSC Labs campaign ID
   };
   ```

2. **Redirect to DAO portal with campaign data:**
   ```javascript
   // CSC Labs frontend
   const redirectToDAO = (cscCampaignId, campaignData) => {
     const params = new URLSearchParams({
       csc_campaign_id: cscCampaignId,
       token: localStorage.getItem('token'),
       ...campaignData
     });
     
     window.location.href = `https://dao.csclabs.co.ke/create?${params}`;
   };
   ```

3. **DAO portal creates smart contract:**
   ```javascript
   // In Mwananchi DAO frontend
   const createDAOCampaign = async (params) => {
     // Extract CSC Labs campaign ID
     const cscCampaignId = params.get('csc_campaign_id');
     
     // Create smart contract on Polygon
     const contract = await deployContract({
       title: params.get('title'),
       goal: params.get('goalAmount'),
       // ... other fields
     });
     
     // Get contract address and transaction hash
     const contractAddress = contract.address;
     const txHash = contract.deployTransaction.hash;
     
     // Send back to CSC Labs
     await notifyCSCLabs(cscCampaignId, {
       contractAddress,
       txHash,
       campaignId: contract.campaignId
     });
   };
   ```

4. **DAO notifies CSC Labs of successful creation:**
   ```javascript
   // In Mwananchi DAO backend
   const notifyCSCLabs = async (cscCampaignId, daoData) => {
     await fetch(`https://api.csclabs.co.ke/api/dao/campaigns/${cscCampaignId}`, {
       method: 'PUT',
       headers: {
         'Content-Type': 'application/json',
         'X-DAO-API-Key': process.env.DAO_API_KEY // Shared secret
       },
       body: JSON.stringify({
         daoContractAddress: daoData.contractAddress,
         campaignId: daoData.campaignId,
         ipfsHash: daoData.ipfsHash,
         status: 'active'
       })
     });
   };
   ```

---

### 3. Data Synchronization

**CSC Labs needs to sync campaign data from DAO:**

**Option A: Webhooks (Recommended)**

```javascript
// In Mwananchi DAO backend
// When campaign receives donation or status changes
const notifyCSCLabs = async (campaignId, updateData) => {
  await fetch('https://api.csclabs.co.ke/api/dao/webhook', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-DAO-API-Key': process.env.DAO_API_KEY
    },
    body: JSON.stringify({
      campaignId,
      currentAmount: updateData.currentAmount,
      donorCount: updateData.donorCount,
      status: updateData.status,
      timestamp: new Date().toISOString()
    })
  });
};
```

**CSC Labs webhook handler:**

```javascript
// apps/backend/src/controllers/daoController.ts
export const handleDAOWebhook = async (req: Request, res: Response) => {
  // Verify API key
  const apiKey = req.header('X-DAO-API-Key');
  if (apiKey !== process.env.DAO_API_KEY) {
    return res.status(401).json({ success: false });
  }
  
  const { campaignId, currentAmount, status } = req.body;
  
  // Update campaign in database
  await DAOCampaign.findOneAndUpdate(
    { campaignId },
    { currentAmount, status },
    { new: true }
  );
  
  res.json({ success: true });
};
```

**Option B: Polling**

```javascript
// CSC Labs backend service
// apps/backend/src/services/daoSyncService.ts
import axios from 'axios';
import DAOCampaign from '../models/DAOCampaign';

export const syncCampaignData = async (campaignId: string) => {
  try {
    // Call DAO API to get latest data
    const response = await axios.get(
      `${process.env.DAO_API_URL}/campaigns/${campaignId}`,
      {
        headers: {
          'X-API-Key': process.env.DAO_API_KEY
        }
      }
    );
    
    const daoData = response.data;
    
    // Update CSC Labs database
    await DAOCampaign.findOneAndUpdate(
      { campaignId },
      {
        currentAmount: daoData.currentAmount,
        status: daoData.status,
        donorCount: daoData.donorCount
      }
    );
  } catch (error) {
    console.error('Sync error:', error);
  }
};

// Run sync every 5 minutes
setInterval(async () => {
  const campaigns = await DAOCampaign.find({ status: 'active' });
  for (const campaign of campaigns) {
    await syncCampaignData(campaign.campaignId);
  }
}, 5 * 60 * 1000);
```

---

### 4. Subscription Validation

**DAO portal should check if user has active subscription:**

```javascript
// In Mwananchi DAO backend
const checkSubscription = async (userId) => {
  const response = await fetch(
    `https://api.csclabs.co.ke/api/users/${userId}/subscription`,
    {
      headers: {
        'X-DAO-API-Key': process.env.DAO_API_KEY
      }
    }
  );
  
  const { subscription } = await response.json();
  
  return {
    isActive: subscription.status === 'active',
    plan: subscription.plan,
    maxCampaigns: subscription.maxCampaigns,
    currentCampaigns: subscription.currentCampaigns
  };
};
```

**CSC Labs endpoint:**

```javascript
// apps/backend/src/routes/userRoutes.ts
router.get('/users/:userId/subscription', async (req, res) => {
  // Verify API key
  const apiKey = req.header('X-DAO-API-Key');
  if (apiKey !== process.env.DAO_API_KEY) {
    return res.status(401).json({ success: false });
  }
  
  const user = await User.findById(req.params.userId);
  const daoSubscription = user.subscriptions.find(
    s => s.serviceType === 'mwananchi_dao' && s.status === 'active'
  );
  
  if (!daoSubscription) {
    return res.json({
      success: true,
      subscription: { isActive: false }
    });
  }
  
  const plan = PRICING_PLANS.find(p => p.id === daoSubscription.plan);
  const currentCampaigns = await DAOCampaign.countDocuments({
    userId: req.params.userId,
    status: { $in: ['active', 'draft'] }
  });
  
  res.json({
    success: true,
    subscription: {
      isActive: true,
      plan: daoSubscription.plan,
      maxCampaigns: plan.maxCampaigns,
      currentCampaigns
    }
  });
});
```

---

## Required DAO API Endpoints

For full integration, the Mwananchi DAO backend should expose:

### 1. Get Campaign Data
```
GET /api/campaigns/:campaignId
Headers: X-API-Key: <shared_secret>

Response:
{
  "campaignId": "...",
  "contractAddress": "0x...",
  "currentAmount": 50000,
  "goalAmount": 100000,
  "donorCount": 25,
  "status": "active",
  "ipfsHash": "Qm..."
}
```

### 2. Get Campaign Transactions
```
GET /api/campaigns/:campaignId/transactions
Headers: X-API-Key: <shared_secret>

Response:
{
  "transactions": [
    {
      "txHash": "0x...",
      "donor": "0x...",
      "amount": 1000,
      "timestamp": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### 3. Validate User Access
```
POST /api/validate-access
Headers: X-API-Key: <shared_secret>

Body:
{
  "userId": "csc_user_id",
  "action": "create_campaign"
}

Response:
{
  "allowed": true,
  "reason": "User has active Gold subscription"
}
```

---

## Environment Variables

**CSC Labs Backend (.env):**
```env
DAO_API_URL=https://dao-api.csclabs.co.ke
DAO_API_KEY=shared_secret_key_between_systems
DAO_CONTRACT_ADDRESS=0x...
```

**Mwananchi DAO Backend (.env):**
```env
CSC_LABS_API_URL=https://api.csclabs.co.ke
CSC_LABS_API_KEY=shared_secret_key_between_systems
```

---

## Security Considerations

1. **API Key Authentication:**
   - Use strong, randomly generated API keys
   - Rotate keys periodically
   - Never expose keys in frontend code

2. **JWT Token Validation:**
   - DAO portal should validate CSC Labs JWT tokens
   - Check token expiration
   - Verify token signature

3. **HTTPS Only:**
   - All API communication must use HTTPS
   - Validate SSL certificates

4. **Rate Limiting:**
   - Implement rate limiting on webhook endpoints
   - Prevent abuse of API endpoints

---

## Testing Integration

1. **Create test user in CSC Labs**
2. **Subscribe to Bronze plan**
3. **Create campaign in CSC Labs dashboard**
4. **Verify redirect to DAO portal**
5. **Complete campaign creation in DAO**
6. **Verify data sync back to CSC Labs**
7. **Check analytics in CSC Labs dashboard**

---

## Troubleshooting

**Issue: Campaign not syncing**
- Check webhook endpoint is accessible
- Verify API keys match
- Check network connectivity

**Issue: User can't access DAO portal**
- Verify JWT token is valid
- Check subscription status
- Ensure user has active plan

**Issue: Campaign creation fails**
- Check user hasn't exceeded plan limits
- Verify smart contract deployment
- Check Polygon network status

---

For technical support: dev@csclabs.co.ke


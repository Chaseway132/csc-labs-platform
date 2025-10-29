import { PricingPlan, SubscriptionPlan, Currency } from '../types';

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: SubscriptionPlan.BRONZE,
    name: 'Bronze',
    price: 5000,
    currency: Currency.KES,
    features: [
      'Up to 2 active campaigns',
      'Basic analytics dashboard',
      'Email support',
      'IPFS storage included',
      'Standard transaction fees'
    ],
    maxCampaigns: 2,
    maxFundingGoal: 100000,
    supportLevel: 'basic',
    billingCycle: 'monthly'
  },
  {
    id: SubscriptionPlan.SILVER,
    name: 'Silver',
    price: 15000,
    currency: Currency.KES,
    features: [
      'Up to 5 active campaigns',
      'Advanced analytics & reporting',
      'Priority email support',
      'Custom branding options',
      'Reduced transaction fees',
      'Campaign templates'
    ],
    maxCampaigns: 5,
    maxFundingGoal: 500000,
    supportLevel: 'standard',
    billingCycle: 'monthly'
  },
  {
    id: SubscriptionPlan.GOLD,
    name: 'Gold',
    price: 35000,
    currency: Currency.KES,
    features: [
      'Up to 15 active campaigns',
      'Real-time analytics & insights',
      '24/7 priority support',
      'Full white-label solution',
      'Minimal transaction fees',
      'API access',
      'Dedicated account manager'
    ],
    maxCampaigns: 15,
    maxFundingGoal: 2000000,
    supportLevel: 'premium',
    billingCycle: 'monthly'
  },
  {
    id: SubscriptionPlan.PLATINUM,
    name: 'Platinum',
    price: 75000,
    currency: Currency.KES,
    features: [
      'Unlimited campaigns',
      'Enterprise-grade analytics',
      'Dedicated support team',
      'Complete white-label solution',
      'No transaction fees',
      'Full API access',
      'Custom integrations',
      'SLA guarantee',
      'On-premise deployment option'
    ],
    maxCampaigns: -1, // unlimited
    maxFundingGoal: -1, // unlimited
    supportLevel: 'enterprise',
    billingCycle: 'monthly'
  }
];

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    REFRESH: '/api/auth/refresh',
    VERIFY: '/api/auth/verify'
  },
  USERS: {
    PROFILE: '/api/users/profile',
    UPDATE: '/api/users/update',
    SUBSCRIPTIONS: '/api/users/subscriptions'
  },
  DAO: {
    CAMPAIGNS: '/api/dao/campaigns',
    CREATE: '/api/dao/campaigns/create',
    UPDATE: '/api/dao/campaigns/:id',
    DELETE: '/api/dao/campaigns/:id',
    ANALYTICS: '/api/dao/analytics'
  },
  PAYMENTS: {
    INITIATE: '/api/payments/initiate',
    VERIFY: '/api/payments/verify',
    MPESA_CALLBACK: '/api/payments/mpesa/callback',
    CRYPTO_CALLBACK: '/api/payments/crypto/callback'
  },
  ADMIN: {
    USERS: '/api/admin/users',
    SUBSCRIPTIONS: '/api/admin/subscriptions',
    ANALYTICS: '/api/admin/analytics',
    PAYMENTS: '/api/admin/payments'
  }
};

export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  SERVICES: '/services',
  PRICING: '/pricing',
  CONTACT: '/contact',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  DAO_PORTAL: '/dao',
  ADMIN: '/admin',
  CYBERSECURITY: '/services/cybersecurity',
  TRAINING: '/services/training'
};

export const MPESA_CONFIG = {
  SHORTCODE: process.env.MPESA_SHORTCODE || '',
  PASSKEY: process.env.MPESA_PASSKEY || '',
  CALLBACK_URL: process.env.MPESA_CALLBACK_URL || '',
  TIMEOUT_URL: process.env.MPESA_TIMEOUT_URL || ''
};

export const POLYGON_CONFIG = {
  NETWORK: 'polygon',
  CHAIN_ID: 137,
  RPC_URL: 'https://polygon-rpc.com',
  EXPLORER_URL: 'https://polygonscan.com'
};


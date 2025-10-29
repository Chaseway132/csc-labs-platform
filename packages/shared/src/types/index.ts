// User Types
export interface User {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  walletAddress?: string;
  role: UserRole;
  subscriptions: UserSubscription[];
  createdAt: Date;
  updatedAt: Date;
}

export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
  SUPER_ADMIN = 'super_admin'
}

// Subscription Types
export interface UserSubscription {
  serviceType: ServiceType;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  startDate: Date;
  endDate?: Date;
  autoRenew: boolean;
  paymentMethod: PaymentMethod;
}

export enum ServiceType {
  MWANANCHI_DAO = 'mwananchi_dao',
  CYBERSECURITY = 'cybersecurity',
  TRAINING = 'training'
}

export enum SubscriptionPlan {
  BRONZE = 'bronze',
  SILVER = 'silver',
  GOLD = 'gold',
  PLATINUM = 'platinum',
  CUSTOM = 'custom'
}

export enum SubscriptionStatus {
  ACTIVE = 'active',
  EXPIRED = 'expired',
  CANCELLED = 'cancelled',
  PENDING = 'pending'
}

// Payment Types
export interface Payment {
  _id: string;
  userId: string;
  amount: number;
  currency: Currency;
  paymentMethod: PaymentMethod;
  status: PaymentStatus;
  transactionId: string;
  metadata?: Record<string, any>;
  createdAt: Date;
}

export enum PaymentMethod {
  MPESA = 'mpesa',
  CRYPTO = 'crypto',
  BANK_TRANSFER = 'bank_transfer',
  CARD = 'card'
}

export enum PaymentStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  REFUNDED = 'refunded'
}

export enum Currency {
  KES = 'KES',
  USD = 'USD',
  MATIC = 'MATIC',
  USDC = 'USDC'
}

// DAO Integration Types
export interface DAOCampaign {
  _id: string;
  userId: string;
  daoContractAddress: string;
  campaignId: string;
  title: string;
  description: string;
  goalAmount: number;
  currentAmount: number;
  currency: string;
  ipfsHash: string;
  status: CampaignStatus;
  createdAt: Date;
  updatedAt: Date;
}

export enum CampaignStatus {
  DRAFT = 'draft',
  ACTIVE = 'active',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

// Service Types
export interface CybersecurityService {
  _id: string;
  userId: string;
  serviceType: 'vapt' | 'audit' | 'consultation';
  status: 'pending' | 'in_progress' | 'completed';
  scheduledDate?: Date;
  notes?: string;
  createdAt: Date;
}

export interface TrainingEnrollment {
  _id: string;
  userId: string;
  courseId: string;
  courseName: string;
  status: 'enrolled' | 'in_progress' | 'completed';
  progress: number;
  enrollmentDate: Date;
  completionDate?: Date;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Auth Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  user?: User;
  message?: string;
}

// Pricing Plans
export interface PricingPlan {
  id: SubscriptionPlan;
  name: string;
  price: number;
  currency: Currency;
  features: string[];
  maxCampaigns: number;
  maxFundingGoal: number;
  supportLevel: 'basic' | 'standard' | 'premium' | 'enterprise';
  billingCycle: 'monthly' | 'yearly' | 'one-time';
}


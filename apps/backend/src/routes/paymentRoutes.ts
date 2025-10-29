import express from 'express';
import {
  initiateMpesaPayment,
  mpesaCallback,
  verifyPayment,
  getPaymentHistory,
  createSubscription
} from '../controllers/paymentController';
import { authenticate } from '../middleware/auth';

const router = express.Router();

// Public routes
router.post('/mpesa/callback', mpesaCallback);

// Protected routes
router.post('/mpesa/initiate', authenticate, initiateMpesaPayment);
router.get('/verify/:paymentId', authenticate, verifyPayment);
router.get('/history', authenticate, getPaymentHistory);
router.post('/subscription', authenticate, createSubscription);

export default router;


import { Response } from 'express';
import axios from 'axios';
import { AuthRequest } from '../middleware/auth';
import Payment from '../models/Payment';
import User from '../models/User';
import { AppError } from '../middleware/errorHandler';
import { PaymentMethod, PaymentStatus, Currency, SubscriptionStatus } from '@csc-labs/shared';

// M-Pesa token generation
const getMpesaToken = async (): Promise<string> => {
  const auth = Buffer.from(
    `${process.env.MPESA_CONSUMER_KEY}:${process.env.MPESA_CONSUMER_SECRET}`
  ).toString('base64');

  const response = await axios.get(
    'https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials',
    {
      headers: {
        Authorization: `Basic ${auth}`
      }
    }
  );

  return response.data.access_token;
};

export const initiateMpesaPayment = async (req: AuthRequest, res: Response) => {
  try {
    const { amount, phoneNumber, accountReference, transactionDesc } = req.body;

    if (!amount || !phoneNumber) {
      throw new AppError('Amount and phone number are required', 400);
    }

    // Generate transaction ID
    const transactionId = `CSC${Date.now()}`;

    // Get M-Pesa access token
    const accessToken = await getMpesaToken();

    // Prepare STK Push request
    const timestamp = new Date()
      .toISOString()
      .replace(/[^0-9]/g, '')
      .slice(0, 14);
    
    const shortcode = process.env.MPESA_SHORTCODE!;
    const passkey = process.env.MPESA_PASSKEY!;
    const password = Buffer.from(`${shortcode}${passkey}${timestamp}`).toString('base64');

    const stkPushData = {
      BusinessShortCode: shortcode,
      Password: password,
      Timestamp: timestamp,
      TransactionType: 'CustomerPayBillOnline',
      Amount: Math.floor(amount),
      PartyA: phoneNumber,
      PartyB: shortcode,
      PhoneNumber: phoneNumber,
      CallBackURL: process.env.MPESA_CALLBACK_URL,
      AccountReference: accountReference || 'CSC Labs',
      TransactionDesc: transactionDesc || 'Payment for CSC Labs services'
    };

    // Initiate STK Push
    const response = await axios.post(
      'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest',
      stkPushData,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`
        }
      }
    );

    // Create payment record
    const payment = await Payment.create({
      userId: req.user._id,
      amount,
      currency: Currency.KES,
      paymentMethod: PaymentMethod.MPESA,
      status: PaymentStatus.PENDING,
      transactionId,
      metadata: {
        phoneNumber,
        checkoutRequestId: response.data.CheckoutRequestID,
        merchantRequestId: response.data.MerchantRequestID
      }
    });

    res.json({
      success: true,
      data: {
        paymentId: payment._id,
        checkoutRequestId: response.data.CheckoutRequestID,
        message: 'STK Push sent successfully'
      }
    });
  } catch (error: any) {
    console.error('M-Pesa payment error:', error.response?.data || error.message);
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Failed to initiate payment'
    });
  }
};

export const mpesaCallback = async (req: Request, res: Response) => {
  try {
    const { Body } = req.body;

    if (!Body || !Body.stkCallback) {
      return res.json({ success: true });
    }

    const { ResultCode, ResultDesc, CheckoutRequestID, CallbackMetadata } = Body.stkCallback;

    // Find payment by checkout request ID
    const payment = await Payment.findOne({
      'metadata.checkoutRequestId': CheckoutRequestID
    });

    if (!payment) {
      return res.json({ success: true });
    }

    if (ResultCode === 0) {
      // Payment successful
      const metadata = CallbackMetadata.Item;
      const mpesaReceiptNumber = metadata.find((item: any) => item.Name === 'MpesaReceiptNumber')?.Value;

      payment.status = PaymentStatus.COMPLETED;
      payment.mpesaReceiptNumber = mpesaReceiptNumber;
      await payment.save();

      // Update user subscription if applicable
      if (payment.metadata.subscriptionData) {
        await User.findByIdAndUpdate(payment.userId, {
          $push: {
            subscriptions: {
              ...payment.metadata.subscriptionData,
              status: SubscriptionStatus.ACTIVE,
              startDate: new Date()
            }
          }
        });
      }
    } else {
      // Payment failed
      payment.status = PaymentStatus.FAILED;
      payment.metadata.failureReason = ResultDesc;
      await payment.save();
    }

    res.json({ success: true });
  } catch (error) {
    console.error('M-Pesa callback error:', error);
    res.json({ success: true }); // Always return success to M-Pesa
  }
};

export const verifyPayment = async (req: AuthRequest, res: Response) => {
  try {
    const { paymentId } = req.params;

    const payment = await Payment.findOne({
      _id: paymentId,
      userId: req.user._id
    });

    if (!payment) {
      throw new AppError('Payment not found', 404);
    }

    res.json({
      success: true,
      data: payment
    });
  } catch (error: any) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Failed to verify payment'
    });
  }
};

export const getPaymentHistory = async (req: AuthRequest, res: Response) => {
  try {
    const payments = await Payment.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({
      success: true,
      data: payments
    });
  } catch (error: any) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Failed to fetch payment history'
    });
  }
};

export const createSubscription = async (req: AuthRequest, res: Response) => {
  try {
    const { serviceType, plan, paymentMethod } = req.body;

    // Here you would calculate the price based on the plan
    // and initiate payment accordingly

    res.json({
      success: true,
      message: 'Subscription creation initiated'
    });
  } catch (error: any) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Failed to create subscription'
    });
  }
};


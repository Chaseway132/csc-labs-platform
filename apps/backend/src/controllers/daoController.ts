import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import DAOCampaign from '../models/DAOCampaign';
import { AppError } from '../middleware/errorHandler';
import { CampaignStatus } from '@csc-labs/shared';

export const getCampaigns = async (req: AuthRequest, res: Response) => {
  try {
    const campaigns = await DAOCampaign.find({ userId: req.user._id })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: campaigns
    });
  } catch (error: any) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Failed to fetch campaigns'
    });
  }
};

export const getCampaignById = async (req: AuthRequest, res: Response) => {
  try {
    const campaign = await DAOCampaign.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!campaign) {
      throw new AppError('Campaign not found', 404);
    }

    res.json({
      success: true,
      data: campaign
    });
  } catch (error: any) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Failed to fetch campaign'
    });
  }
};

export const createCampaign = async (req: AuthRequest, res: Response) => {
  try {
    const {
      daoContractAddress,
      campaignId,
      title,
      description,
      goalAmount,
      currency,
      ipfsHash,
      beneficiaryAddress,
      category,
      imageUrl
    } = req.body;

    // Check user subscription limits
    const userCampaigns = await DAOCampaign.countDocuments({
      userId: req.user._id,
      status: { $in: [CampaignStatus.ACTIVE, CampaignStatus.DRAFT] }
    });

    // Get user's subscription plan and check limits
    const userSubscription = req.user.subscriptions.find(
      (sub: any) => sub.serviceType === 'mwananchi_dao' && sub.status === 'active'
    );

    if (!userSubscription) {
      throw new AppError('No active subscription found', 403);
    }

    // Create campaign
    const campaign = await DAOCampaign.create({
      userId: req.user._id,
      daoContractAddress,
      campaignId,
      title,
      description,
      goalAmount,
      currency: currency || 'MATIC',
      ipfsHash,
      beneficiaryAddress,
      category,
      imageUrl,
      status: CampaignStatus.DRAFT
    });

    res.status(201).json({
      success: true,
      data: campaign,
      message: 'Campaign created successfully'
    });
  } catch (error: any) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Failed to create campaign'
    });
  }
};

export const updateCampaign = async (req: AuthRequest, res: Response) => {
  try {
    const campaign = await DAOCampaign.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!campaign) {
      throw new AppError('Campaign not found', 404);
    }

    res.json({
      success: true,
      data: campaign,
      message: 'Campaign updated successfully'
    });
  } catch (error: any) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Failed to update campaign'
    });
  }
};

export const deleteCampaign = async (req: AuthRequest, res: Response) => {
  try {
    const campaign = await DAOCampaign.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!campaign) {
      throw new AppError('Campaign not found', 404);
    }

    res.json({
      success: true,
      message: 'Campaign deleted successfully'
    });
  } catch (error: any) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Failed to delete campaign'
    });
  }
};

export const getCampaignAnalytics = async (req: AuthRequest, res: Response) => {
  try {
    const totalCampaigns = await DAOCampaign.countDocuments({
      userId: req.user._id
    });

    const activeCampaigns = await DAOCampaign.countDocuments({
      userId: req.user._id,
      status: CampaignStatus.ACTIVE
    });

    const campaigns = await DAOCampaign.find({ userId: req.user._id });
    
    const totalRaised = campaigns.reduce(
      (sum, campaign) => sum + campaign.currentAmount,
      0
    );

    const totalGoal = campaigns.reduce(
      (sum, campaign) => sum + campaign.goalAmount,
      0
    );

    res.json({
      success: true,
      data: {
        totalCampaigns,
        activeCampaigns,
        totalRaised,
        totalGoal,
        successRate: totalGoal > 0 ? (totalRaised / totalGoal) * 100 : 0
      }
    });
  } catch (error: any) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Failed to fetch analytics'
    });
  }
};


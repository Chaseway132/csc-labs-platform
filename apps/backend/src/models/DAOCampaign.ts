import mongoose, { Schema, Document } from 'mongoose';
import { CampaignStatus } from '@csc-labs/shared';

export interface IDAOCampaign extends Document {
  userId: mongoose.Types.ObjectId;
  daoContractAddress: string;
  campaignId: string;
  title: string;
  description: string;
  goalAmount: number;
  currentAmount: number;
  currency: string;
  ipfsHash: string;
  status: CampaignStatus;
  beneficiaryAddress?: string;
  category?: string;
  imageUrl?: string;
  startDate?: Date;
  endDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const DAOCampaignSchema: Schema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    daoContractAddress: {
      type: String,
      required: true
    },
    campaignId: {
      type: String,
      required: true,
      unique: true
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    goalAmount: {
      type: Number,
      required: true,
      min: 0
    },
    currentAmount: {
      type: Number,
      default: 0,
      min: 0
    },
    currency: {
      type: String,
      default: 'MATIC'
    },
    ipfsHash: {
      type: String,
      required: true
    },
    status: {
      type: String,
      enum: Object.values(CampaignStatus),
      default: CampaignStatus.DRAFT
    },
    beneficiaryAddress: String,
    category: String,
    imageUrl: String,
    startDate: Date,
    endDate: Date
  },
  {
    timestamps: true
  }
);

// Indexes for faster queries
DAOCampaignSchema.index({ userId: 1, status: 1 });
DAOCampaignSchema.index({ campaignId: 1 });

export default mongoose.model<IDAOCampaign>('DAOCampaign', DAOCampaignSchema);


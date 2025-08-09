import { Document, Types } from 'mongoose';

export interface IUser extends Document {
  _id: Types.ObjectId;
  documentStatus: boolean;
  name: string;
  email: string;
  countryCode: string;
  mobileNumber: string;
  profileImageUrl: string;
  coinBalance: number,
  referralCode: string,
  referredBy: string,
  fcmTokens: string[];
  createdUser: Types.ObjectId | null;
  createdAt: Date | null;
  updatedUser: Types.ObjectId | null;
  updatedAt: Date | null;
}

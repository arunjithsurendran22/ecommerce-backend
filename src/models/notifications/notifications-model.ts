import { Document, Types } from 'mongoose';

export interface INotifications extends Document {
  _id: Types.ObjectId;
  documentStatus: boolean;
  title: String;
  description: string;
  orderId: string;
  icon: string;
  viewStatus: boolean;
  recipient: Types.ObjectId | null;
  createdUser: Types.ObjectId | null;
  createdAt: Date | null;
  updatedUser: Types.ObjectId | null;
  updatedAt: Date | null;
}

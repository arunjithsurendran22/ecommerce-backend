import { Document, Types } from 'mongoose';

export interface INewsLetter extends Document {
  _id: Types.ObjectId;
  documentStatus: boolean;
  email: string;
  createdUser?: Types.ObjectId | null; 
  createdAt: Date | null;
  updatedUser?: Types.ObjectId | null; 
  updatedAt: Date | null;
}

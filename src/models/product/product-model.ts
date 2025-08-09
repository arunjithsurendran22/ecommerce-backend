import { Document, Types } from 'mongoose';

export interface IProduct extends Document {
    documentStatus: boolean;
    name: string;
    description: string;
    category: Types.ObjectId;
    images: Array<string> | [];
    mrp: number;
    sellingPrice: number;
    discountPercentage: number;
    rating: number,
    ratingCount: number,
    reviewCount: number,
    createdUser: Types.ObjectId | null;
    createdAt: Date | null;
    updatedUser: Types.ObjectId | null;
    updatedAt: Date | null;
  }
  
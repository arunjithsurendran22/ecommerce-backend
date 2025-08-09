import { Document, Types } from 'mongoose';

export interface ISubProduct extends Document{
    documentStatus: boolean;
    mainProduct: Types.ObjectId;
    sku: string;
    name: string;
    description: string;
    thumbnail: string | null;
    images: Array<string> | [];
    videoLink: string | null;
    unit: string;
    quantity: number;
    mrp: number;
    sellingPrice: number;
    discountPercentage: number;
    archived: boolean;
    createdUser: string | null;
    createdAt: Date | null;
    updatedUser: string | null;
    updatedAt: Date | null;
  }
  
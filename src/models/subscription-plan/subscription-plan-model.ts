import { Document, Types } from 'mongoose';

export enum PlanType {
    week = 'WEEK',
    month = "MONTH",
    year = "YEAR"
}

export interface ISubscriptionPlan extends Document {
    _id: Types.ObjectId;
    documentStatus: boolean;
    title: string;
    description: string;
    mrp: number;
    sellingPrice: number;
    planType: string;
    durationDays: number;
    products: Array<{ product: Types.ObjectId, allowedQuantity: number }>
    store: Types.ObjectId;
    createdUser: Types.ObjectId | null;
    createdAt: Date | null;
    updatedUser: Types.ObjectId | null;
    updatedAt: Date | null;
}


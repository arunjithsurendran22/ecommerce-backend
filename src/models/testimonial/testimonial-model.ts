import { Document, Types } from 'mongoose';

export interface ITestimonial extends Document {
    _id: Types.ObjectId;
    documentStatus: boolean;
    name: string;
    imageUrl: string;
    rating: number;
    review: string;
    createdUser: Types.ObjectId;
    createdAt: Date | null;
    updatedUser: Types.ObjectId;
    updatedAt: Date | null;
}



import { Document, Types } from 'mongoose';

export enum SubscriptionStatus {
    pending = 'PENDING',
    active = 'ACTIVE',
    month = "INACTIVE",
    year = "EXPIRED"
}

export interface ISubscription extends Document {
    _id: Types.ObjectId;
    documentStatus: boolean;
    user: Types.ObjectId;
    plan: Types.ObjectId;
    startDate: Date;
    endDate: Date;
    subscriptionStatus: string;
    store: Types.ObjectId;
    paymentReference: string,
    paymentOrderId: string,
    datePaid: Date | null,
    createdUser: Types.ObjectId | null;
    createdAt: Date | null;
    updatedUser: Types.ObjectId | null;
    updatedAt: Date | null;
}


import { Schema, model, Model } from 'mongoose';
import { ISubscription, SubscriptionStatus } from './subscription-model';

const subscriptionPlanSchema = new Schema<ISubscription>({
    documentStatus: { type: Boolean, required: true, default: true },
    user: { type: Schema.Types.ObjectId, required: true, ref: 'cln_users' },
    plan: { type: Schema.Types.ObjectId, required: true, ref: 'cln_subscription_plans' },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    subscriptionStatus: { type: String, required: true, enum: SubscriptionStatus },
    store: { type: Schema.Types.ObjectId, required: true, ref: 'cln_stores' },
    paymentReference: { type: String },
    paymentOrderId: { type: String },
    datePaid: { type: Date, default: null },
    createdUser: { type: Schema.Types.ObjectId, default: null },
    createdAt: { type: Date, default: null },
    updatedUser: { type: Schema.Types.ObjectId, default: null },
    updatedAt: { type: Date, default: null }
});

// Update the `updatedAt` field before saving the document
subscriptionPlanSchema.pre<ISubscription>('save', function (next) {
    this.updatedAt = new Date();
    next();
});

const SUBSCRIPTION: Model<ISubscription> = model<ISubscription>('cln_subscription', subscriptionPlanSchema);

export default SUBSCRIPTION;
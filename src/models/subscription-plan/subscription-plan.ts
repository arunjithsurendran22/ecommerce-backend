import { Schema, model, Model } from 'mongoose';
import { ISubscriptionPlan, PlanType } from './subscription-plan-model';

const subscriptionPlanSchema = new Schema<ISubscriptionPlan>({
    documentStatus: { type: Boolean, required: true, default: true },
    title: { type: String, required: true, default: '' },
    description: { type: String, required: true, default: '' },
    mrp: { type: Number, required: true, default: 0 },
    sellingPrice: { type: Number, required: true, default: 0 },
    planType: { type: String, required: true, enum: PlanType, },
    durationDays: { type: Number, required: true, default: 0 },
    products: [{ product: { type: Schema.Types.ObjectId, ref: 'cln_products' }, allowedQuantity: { type: Number, default: 0 } }],
    store: { type: Schema.Types.ObjectId, required: true },
    createdUser: { type: Schema.Types.ObjectId, default: null },
    createdAt: { type: Date, default: Date.now },
    updatedUser: { type: Schema.Types.ObjectId, default: null },
    updatedAt: { type: Date, default: Date.now },
});

// Update the `updatedAt` field before saving the document
subscriptionPlanSchema.pre<ISubscriptionPlan>('save', function (next) {
    this.updatedAt = new Date();
    next();
});

const SUBSCRIPTION_PLAN: Model<ISubscriptionPlan> = model<ISubscriptionPlan>('cln_subscription_plans', subscriptionPlanSchema);

export default SUBSCRIPTION_PLAN;
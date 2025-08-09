import { Model, Schema, model, Types } from "mongoose";
import { IPromocode } from "./promocode-model";

// Define the promocode schema
const promocodeSchema: Schema<IPromocode> = new Schema<IPromocode>(
  {
    documentStatus: { type: Boolean, required: true, default: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    promocode: { type: String, required: true },
    tag: { type: String, required: true },
    startDate: { type: Date, default: null },
    endDate: { type: Date, default: null },
    capacity: { type: Number, required: true, default: 0 },
    claimedCount: { type: Number, required: true, default: 0 },
    hasClaimLimit: { type: Boolean, required: true, default: false },
    discountType: { type: Number, required: true, enum: [0, 1] },
    discountValue: { type: Number, required: true },
    upToAmount: { type: Number, required: true },
    minCartAmount: { type: Number, required: true, default: 0 },
    store: { type: Types.ObjectId, ref: 'cln_stores', default: null },
    isFirstOrderOffer: { type: Boolean, required: true, default: false },
    bannerImageUrl: { type: String, required: true },
    homePageListing: { type: Boolean, required: true, default: false },
    createdUser: { type: Types.ObjectId, ref: 'User', default: null },
    createdAt: { type: Date, default: Date.now },
    updatedUser: { type: Types.ObjectId, ref: 'User', default: null },
    updatedAt: { type: Date, default: Date.now },
  },
  { collection: "cln_promocode", timestamps: true }
);

// Pre-save hook to update the `updatedAt` field automatically
promocodeSchema.pre<IPromocode>('save', function (next) {
  this.updatedAt = new Date();
  next();
});

// Create and export the Promocode model
const PROMOCODE: Model<IPromocode> = model<IPromocode>("cln_promocode", promocodeSchema);

export default PROMOCODE;

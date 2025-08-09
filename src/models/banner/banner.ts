import { Model, Schema, model } from "mongoose";
import { IBanner } from "./banner-model";

const bannerSchema: Schema = new Schema<IBanner>({
  documentStatus: { type: Boolean, required: true, default: true },
  bannerTitle: { type: String, required: true },
  sortNumber: { type: Number, required: false, default: 0 },
  bannerImage: { type: String, required: true },
  description: { type: String, default: "" },
  categortyId: { type: Schema.Types.ObjectId, ref: "cln_category" },
  productId: { type: Schema.Types.ObjectId, ref: "cln_products" },
  createdUser: { type: Schema.Types.ObjectId },
  createdAt: { type: Date, default: Date.now },
  updatedUser: { type: Schema.Types.ObjectId },
  updatedAt: { type: Date, default: Date.now },
})

bannerSchema.pre<IBanner>('save', function (next) {
  this.updatedAt = new Date();
  next();
});

const BANNER: Model<IBanner> = model<IBanner>("cln_banners", bannerSchema);

export default BANNER;
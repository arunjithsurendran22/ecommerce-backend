import { Schema, model, Model } from 'mongoose';
import { IProduct } from './product-model';

const productSchema = new Schema<IProduct>({
  documentStatus: { type: Boolean, required: true, default: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: Schema.Types.ObjectId, required: true, ref: 'cln_category' },
  images: [{ type: String, required: true }],
  mrp: { type: Number, default: 0 },
  sellingPrice: { type: Number, default: 0 },
  discountPercentage: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  ratingCount: { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 },
  createdUser: { type: Schema.Types.ObjectId, default: null },
  updatedUser: { type: Schema.Types.ObjectId, default: null },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Auto-update updatedAt before saving
productSchema.pre<IProduct>('save', function (next) {
  this.updatedAt = new Date();
  next();
});

const PRODUCT: Model<IProduct> = model<IProduct>('cln_products', productSchema);

export default PRODUCT;

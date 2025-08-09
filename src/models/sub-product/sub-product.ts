import { Schema, model, Model } from 'mongoose';
import { ISubProduct } from './sub-product-model';

// Define the schema with enum for ticketStatus
const subproductSchema = new Schema<ISubProduct>({
    documentStatus: { type: Boolean, required: true, default: true },
    mainProduct: { type: Schema.Types.ObjectId, required: true, ref: 'cln_products' },
    sku: { type: String, required: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    thumbnail: { type: String, default: '' },
    images: [{ type: String, required: true }],
    videoLink: { type: String },
    unit: { type: String, default: '' },
    quantity: { type: Number, default: 0 },
    mrp: { type: Number, default: 0 },
    sellingPrice: { type: Number, default: 0 },
    discountPercentage: { type: Number, default: 0 },
    archived: { type: Boolean, default: false },
    createdUser: { type: Schema.Types.ObjectId, default: null },
    updatedUser: { type: Schema.Types.ObjectId, default: null },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

// Update the `updatedAt` field before saving the document
subproductSchema.pre<ISubProduct>('save', function (next) {
    this.updatedAt = new Date();
    next();
});

const SUB_PRODUCT: Model<ISubProduct> = model<ISubProduct>('cln_sub_products', subproductSchema);

export default SUB_PRODUCT;


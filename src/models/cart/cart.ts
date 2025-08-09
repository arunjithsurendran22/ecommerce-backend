import { Model, Schema, model } from "mongoose";
import { ICartItem, ICart } from "./cart-model";

const cartItemSchema = new Schema<ICartItem>(
  {
    product: { type: Schema.Types.ObjectId, ref: "cln_products", required: true },
    cartQuantity: { type: Number, required: true, min: 1, default: 1 },
  },
  { _id: false }
);

const cartSchema = new Schema<ICart>(
  {
    documentStatus: { type: Boolean, required: true, default: true },
    user: { type: Schema.Types.ObjectId, ref: "cln_users", required: true, index: true },
    items: { type: [cartItemSchema], default: [] },
    itemCount: { type: Number, required: true, default: 0 },
    createdUser: { type: Schema.Types.ObjectId, default: null },
    updatedUser: { type: Schema.Types.ObjectId, default: null },
  },
  { timestamps: { createdAt: "createdAt", updatedAt: "updatedAt" } }
);

// Keep itemCount in sync
cartSchema.pre<ICart>("save", function (next) {
  this.itemCount = this.items.length;
  next();
});

// One active cart per user (optional but recommended)
cartSchema.index({ user: 1 }, { unique: true });

const CART: Model<ICart> = model<ICart>("cln_carts", cartSchema);

export default CART;

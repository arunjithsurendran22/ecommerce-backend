import { Model, Schema, model } from "mongoose";
import { ICategory } from "./category-model";

const categorySchema: Schema = new Schema<ICategory>(
  {
    documentStatus: { type: Boolean, required: true, default: true },
    categoryName: { type: String, required: true },
    sortNumber: { type: Number, required: false, default: 0 },
    categoryImage: { type: String, required: true },
    createdUser: { type: Schema.Types.ObjectId },
    createdAt: { type: Date, default: Date.now },
    updatedUser: { type: Schema.Types.ObjectId },
    updatedAt: { type: Date, default: Date.now },
  },
  { collection: "cln_category" })

categorySchema.pre<ICategory>('save', function (next) {
  this.updatedAt = new Date();
  next();
});

const CATEGORY: Model<ICategory> = model<ICategory>("cln_category", categorySchema);

export default CATEGORY;
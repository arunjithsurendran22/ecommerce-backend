import { Document, Types } from "mongoose";

export interface IBanner extends Document {
  _id: Types.ObjectId;
  documentStatus: boolean;
  bannerTitle: String;
  sortNumber: Number;
  bannerImage: String;
  createdUser: Types.ObjectId | null;
  createdAt: Date | null;
  updatedUser: Types.ObjectId | null;
  updatedAt: Date | null;
  description: String;
  categortyId: Types.ObjectId | null;
  productId: Types.ObjectId | null;
}
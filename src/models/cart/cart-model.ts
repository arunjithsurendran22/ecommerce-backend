import { Types } from "mongoose";

export interface ICartItem {
  product: Types.ObjectId;
  cartQuantity: number;
}

export interface ICart {
  documentStatus: boolean;
  user: Types.ObjectId;
  items: ICartItem[];
  itemCount: number;
  createdUser: Types.ObjectId | null;
  updatedUser: Types.ObjectId | null;
  createdAt: Date | null;
  updatedAt: Date | null;
}

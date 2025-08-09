import { Document, Types } from "mongoose";

export interface IPromocode extends Document {
  _id: Types.ObjectId;
  documentStatus: boolean;
  title: String;
  description: string;
  promocode: String;
  tag:string
  startDate:Date | null;
  endDate:Date | null;
  capacity:number
  claimedCount:number
  hasClaimLimit:boolean
  discountType:number // 0: percentage, 1: amount
  discountValue: number
  upToAmount:number
  minCartAmount: number;
  store: Types.ObjectId | null;
  isFirstOrderOffer: boolean;
  bannerImageUrl:string
  homePageListing:boolean
  createdUser: Types.ObjectId | null;
  createdAt: Date | null;
  updatedUser: Types.ObjectId | null;
  updatedAt: Date | null;
}
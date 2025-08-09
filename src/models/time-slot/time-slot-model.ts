import { Document, Types } from "mongoose";

export interface ITimeSlot extends Document {
  _id: Types.ObjectId;
  documentStatus: boolean;
  timeSlotDate: Date;
  fromTime: string;
  toTime: string;
  capacity:number;
  usedCount: number;
  slotType: string;
  store: Types.ObjectId;
  createdUser: Types.ObjectId | null;
  createdAt: Date | null;
  updatedUser: Types.ObjectId | null;
  updatedAt: Date | null;
}

export interface IGroupedTimeSlot {
  date: string;
  slots: ITimeSlot[];
}
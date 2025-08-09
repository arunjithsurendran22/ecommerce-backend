import { Document, Types } from 'mongoose';


export enum UserType {
  ADMIN = 'admin',
  USER = 'user',
}
export interface IChats extends Document {
  _id: Types.ObjectId;
  documentStatus: boolean;
  ticketId: string
  senderId: Types.ObjectId;
  receiverId: Types.ObjectId;
  senderType: UserType;
  receiverType: UserType;
  message: string;
  dateSent: Date;
  createdUser: Types.ObjectId | null;
  updatedUser: Types.ObjectId | null;
  createdAt: Date | null;
  updatedAt: Date | null;
}
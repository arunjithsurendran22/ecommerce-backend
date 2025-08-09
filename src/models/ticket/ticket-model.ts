import { Document, Types } from 'mongoose';

// Define an enum for ticket statuses
export enum Status {
  active = 'active',
  closed = 'closed',
}

// Define the ITicket interface with the Status enum
export interface ITicket extends Document {
  _id: Types.ObjectId;
  ticketId: string;
  ticketCategoryId: Types.ObjectId | null;
  ticketCategory: string;
  ticketStatus: Status;
  raisedOn: Date | null;
  closedOn: Date | null;
  documentStatus: boolean;
  createdUser: Types.ObjectId | null;
  updatedUser: Types.ObjectId | null;
  createdAt: Date | null;
  updatedAt: Date | null;
  userId: Types.ObjectId ;
  totalCount:number
}
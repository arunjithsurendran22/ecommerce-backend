import { Types } from 'mongoose';

class TicketEntity {
  _id: Types.ObjectId | null; // Keep this for MongoDB to auto-generate
  ticketCategoryId: Types.ObjectId | null;
  ticketCategory: string;
  documentStatus: boolean;
  createdUser: string | null;
  updatedUser: string | null;
  createdAt: Date | null;
  updatedAt: Date | null;
  userId: string | null;

  constructor(
    ticketCategoryId: Types.ObjectId | null,
    ticketCategory: string,
    documentStatus: boolean,
    createdUser: string | null,
    createdAt: Date | null,
    updatedUser: string | null,
    updatedAt: Date | null,
    userId: string | null,
  ) {
    this._id = null; // This will be assigned by MongoDB when saving
    this.ticketCategoryId = ticketCategoryId;
    this.ticketCategory = ticketCategory;
    this.documentStatus = documentStatus;
    this.createdUser = createdUser;
    this.createdAt = createdAt;
    this.updatedUser = updatedUser;
    this.updatedAt = updatedAt;
    this.userId = userId;
  }
}

export default TicketEntity;

import { Schema, model, Model } from 'mongoose';
import { ITicket, Status } from './ticket-model';

// Generate unique ticket ID
const generateTicketId = () => {
  const prefix = 'TK-';
  const uniqueNumber = Math.floor(1000000 + Math.random() * 9000000); // Generates a number between 1000000 and 9999999
  return `${prefix}${uniqueNumber}`;
};

// Define the schema with enum for ticketStatus
const ticketSchema = new Schema<ITicket>({
  ticketId: { type: String, required: true, default: generateTicketId },
  ticketCategoryId: { type: Schema.Types.ObjectId, default: null },
  ticketCategory: { type: String, required: true },
  ticketStatus: {
    type: String,
    enum: Object.values(Status),
    required: true,
    default: Status.active,
  },
  raisedOn: { type: Date, default: Date.now },
  closedOn: { type: Date, default: null },
  documentStatus: { type: Boolean, required: true, default: true },
  createdUser: { type: Schema.Types.ObjectId, default: null },
  updatedUser: { type: Schema.Types.ObjectId, default: null },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  userId: { type: Schema.Types.ObjectId, required: true },
});

// Update the `updatedAt` field before saving the document
ticketSchema.pre<ITicket>('save', function (next) {
  this.updatedAt = new Date();
  next();
});

const TICKET: Model<ITicket> = model<ITicket>('cln_tickets', ticketSchema);

export default TICKET;


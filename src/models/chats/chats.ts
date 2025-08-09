import { Schema, model, Model } from 'mongoose';
import { IChats, UserType } from './chats-model';  

// Define the schema
const chatSchema = new Schema<IChats>({
  documentStatus: { type: Boolean, required: true, default: true },
  ticketId: { type: String, required: true },
  senderId: { type: Schema.Types.ObjectId, default: null, ref: 'User' },  // Assuming 'User' is your user collection
  receiverId: { type: Schema.Types.ObjectId, default: null, ref: 'User' },
  senderType: { 
    type: String, 
    required: true, 
    enum: Object.values(UserType),  // Restrict to enum values
  },
  receiverType: { 
    type: String, 
    required: true, 
    enum: Object.values(UserType),  // Restrict to enum values
  },
  message: { type: String, required: true },
  dateSent: { type: Date, default: null },
  createdUser: { type: Schema.Types.ObjectId, default: null, ref: 'User' },
  updatedUser: { type: Schema.Types.ObjectId, default: null, ref: 'User' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Update the `updatedAt` field before saving the document
chatSchema.pre<IChats>('save', function (next) {
  this.createdAt = new Date();
  next();
});

// Create the model
const CHATS: Model<IChats> = model<IChats>('cln_chats', chatSchema);

export default CHATS;

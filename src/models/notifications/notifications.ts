import { Model, Schema, model, Types } from "mongoose";
import { INotifications } from "./notifications-model";

// Define the notifications schema
const notificationsSchema: Schema<INotifications> = new Schema<INotifications>(
  {
    documentStatus: { type: Boolean, required: true, default: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    orderId: { type: String, required: true },
    icon: { type: String, required: true },
    viewStatus: { type: Boolean, required: true, default: false }, 
    recipient: { type: Types.ObjectId, ref: 'User', default: null }, 
    createdUser: { type: Types.ObjectId, ref: 'User', default: null }, 
    createdAt: { type: Date, default: Date.now },
    updatedUser: { type: Types.ObjectId, ref: 'User', default: null }, 
    updatedAt: { type: Date, default: Date.now },
  },
  { collection: "cln_notifications", timestamps: true }
);

// Pre-save hook to update the `updatedAt` field automatically
notificationsSchema.pre<INotifications>('save', function (next) {
  this.createdAt = new Date();
  next();
});

// Create and export the Notifications model
const NOTIFICATIONS: Model<INotifications> = model<INotifications>("cln_notifications", notificationsSchema);

export default NOTIFICATIONS;

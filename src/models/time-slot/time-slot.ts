import { Model, Schema, model, Types } from "mongoose";
import { ITimeSlot } from "./time-slot-model";

const timeSlotSchema: Schema<ITimeSlot> = new Schema<ITimeSlot>(
  {
    documentStatus: { type: Boolean, required: true, default: true },
    timeSlotDate: { type: Date, default: null },
    fromTime: { type: String, default: null },
    toTime: { type: String, default: null },
    capacity: { type: Number, required: true, default: 0 },
    usedCount: { type: Number, required: true, default: 0 },
    slotType: { type: String, required: true },
    store: {type: Schema.Types.ObjectId, required :true, ref: 'cln_stores'},
    createdUser: { type: Types.ObjectId, ref: 'User', default: null },
    createdAt: { type: Date, default: Date.now },
    updatedUser: { type: Types.ObjectId, ref: 'User', default: null },
    updatedAt: { type: Date, default: Date.now },
  },
  { collection: "cln_time_slot", timestamps: true }
);

timeSlotSchema.pre<ITimeSlot>('save', function (next) {
  this.createdAt = new Date();
  next();
});

const TIME_SLOT: Model<ITimeSlot> = model<ITimeSlot>("cln_time_slot", timeSlotSchema);

export default TIME_SLOT;

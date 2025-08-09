import { Model, Schema, model, Types } from 'mongoose';
import { IAddress } from './address-model';

// Define the address schema
const addressSchema: Schema<IAddress> = new Schema<IAddress>(
  {
    documentStatus: { type: Boolean, required: true, default: true },
    userId: { type: String, required: true },
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    countryCode: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipcode: { type: String, required: true },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    location: {
      type: { type: String, default: 'Point' },
      coordinates: { type: [Number], required: true } // [longitude, latitude]
    },
    primary: { type: Boolean, required: true, default: false },
    createdUser: { type: Types.ObjectId, ref: 'User', default: null },
    createdAt: { type: Date, default: Date.now },
    updatedUser: { type: Types.ObjectId, ref: 'User', default: null },
    updatedAt: { type: Date, default: Date.now },
  },
  { collection: 'cln_address', timestamps: true }
);

// Pre-save hook to update the `updatedAt` field automatically
addressSchema.pre<IAddress>('save', function (next) {
  this.updatedAt = new Date();
  next();
});

// Create and export the Address model
const ADDRESS: Model<IAddress> = model<IAddress>('cln_address', addressSchema);

export default ADDRESS;

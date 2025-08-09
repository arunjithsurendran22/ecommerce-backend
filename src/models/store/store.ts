import { Schema, model, Model } from 'mongoose';
import { IStore, ITaxInfo, TaxType } from './strore-model';

const taxInfoSchema = new Schema<ITaxInfo>({
    taxNumber: { type: String, default: '' },
    taxName: { type: String, default: '' },
    taxRate: { type: Number, default: 0 },
    taxType: { type: String, enum: TaxType, default: TaxType.Exclusive },
    state: { type: String, default: '' }
})

// Define the schema with enum for ticketStatus
const storeSchema = new Schema<IStore>({
    documentStatus: { type: Boolean, required: true, default: true },
    storeName: { type: String, required: true },
    storeLocation: { type: String, required: true },
    location: {
        type: { type: String, default: 'Point' },
        coordinates: { type: [Number], required: true } // [longitude, latitude]
    },
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    taxInfo: { type: taxInfoSchema, required: true },
    address: { type: String, required: true },
    countryCode: { type: String, required: true },
    mobileNumber: { type: String, required: true },
    email: { type: String, required: true },
    owner: { type: String, required: true },
    deliveryCharge: { type: Number, default: 0 },
    freeDeliveryAvailable: { type: Boolean, default: false },
    freeDeliveryForMin: { type: Number, default: 0 },
    createdUser: { type: Schema.Types.ObjectId, default: null },
    updatedUser: { type: Schema.Types.ObjectId, default: null },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
});

// Update the `updatedAt` field before saving the document
storeSchema.pre<IStore>('save', function (next) {
    this.updatedAt = new Date();
    next();
});

const STORE: Model<IStore> = model<IStore>('cln_stores', storeSchema);

export default STORE;


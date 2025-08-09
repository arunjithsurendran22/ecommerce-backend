import { Document, Types } from 'mongoose';

export enum TaxType {
    Inclusive = 'Inclusive',
    Exclusive = 'Exclusive'
}

export interface ILocation {
    type: string,
    coordinates: [number, number]
}

export interface ITaxInfo {
    taxNumber: string,
    taxName: string,
    taxRate: number,
    taxType: TaxType,
    state: string
}

export interface IStore extends Document {
    _id: Types.ObjectId;
    documentStatus: boolean;
    storeName: string;
    storeLocation: string;
    location: ILocation;
    lat: number,
    lng: number,
    taxInfo: ITaxInfo;
    address: string;
    countryCode: string;
    mobileNumber: string;
    email: string;
    owner: string;
    deliveryCharge: number;
    freeDeliveryAvailable: boolean;
    freeDeliveryForMin: number;
    createdUser: string | null;
    createdAt: Date | null;
    updatedUser: string | null;
    updatedAt: Date | null;
}
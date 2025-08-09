import { Document, Types } from 'mongoose';

export interface ILocation {
  type: string,
  coordinates: [number, number]
}

export interface IAddress extends Document {
  _id: Types.ObjectId;
  documentStatus: boolean;
  userId: string;
  fullName: string;
  email: string;
  countryCode: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipcode: string;
  latitude: number,
  longitude: number,
  location: ILocation;
  primary: boolean;
  createdUser: Types.ObjectId | null;
  createdAt: Date | null;
  updatedUser: Types.ObjectId | null;
  updatedAt: Date | null;
}

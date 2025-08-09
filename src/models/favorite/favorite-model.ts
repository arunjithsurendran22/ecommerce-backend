import { Document, Types } from 'mongoose';

export interface IFavourites extends Document {
    documentStatus: boolean;
    product: Types.ObjectId;
    user: Types.ObjectId;
    isFavourite: boolean;
}


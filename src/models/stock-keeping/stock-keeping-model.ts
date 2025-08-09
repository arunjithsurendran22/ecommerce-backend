import { Document, Types } from 'mongoose';

export interface IStockKeeping extends Document {
    documentStatus: boolean;
    product: Types.ObjectId;
    store: Types.ObjectId;
    stock: number;
}


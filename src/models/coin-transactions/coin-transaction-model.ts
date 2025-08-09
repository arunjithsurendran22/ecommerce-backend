import { Types } from "mongoose";

export interface ICoinTransaction {
    _id: Types.ObjectId; 
    documentStatus: boolean;
    coins: number;
    transactionType: string;
    sender: Types.ObjectId;
    receiver: Types.ObjectId;
    narration: string;
    createdUser: Types.ObjectId | null;
    createdAt: Date | null;
    updatedUser: Types.ObjectId | null;
    updatedAt: Date | null;
}
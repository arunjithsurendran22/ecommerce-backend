import { Model, Schema, model } from 'mongoose';
import { ICoinTransaction } from './coin-transaction-model';

const coinTransactionSchema: Schema = new Schema<ICoinTransaction>(
    {
        documentStatus: { type: Boolean, required: true, default: true },
        coins: { type: Number, required: true },
        transactionType: { type: String, required: true },
        sender: { type: Schema.Types.ObjectId, required: true },
        receiver: { type: Schema.Types.ObjectId, required: true },
        narration: { type: String, required: true },
        createdUser: { type: Schema.Types.ObjectId },
        createdAt: { type: Date, default: Date.now },
        updatedUser: { type: Schema.Types.ObjectId },
        updatedAt: { type: Date, default: Date.now }
    }
);

// Update the `updatedAt` field before saving the document
coinTransactionSchema.pre<ICoinTransaction>('save', function (next) {
    this.updatedAt = new Date();
    next();
});

const COURSE_LIKES: Model<ICoinTransaction> = model<ICoinTransaction>('cln_coin_transactions', coinTransactionSchema);

export default COURSE_LIKES;
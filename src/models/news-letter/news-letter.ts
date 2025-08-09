import { Model, Schema, model, Types } from "mongoose";
import { INewsLetter } from "./news-letter-model";

const newsLetterSchema: Schema<INewsLetter> = new Schema<INewsLetter>(
  {
    documentStatus: { type: Boolean, required: true, default: true },
    email: { type: String, required: true, unique: true },
    createdUser: { type: Types.ObjectId, ref: 'User', default: null },
    createdAt: { type: Date, default: Date.now },
    updatedUser: { type: Types.ObjectId, ref: 'User', default: null },
    updatedAt: { type: Date, default: Date.now },
  },
  { collection: "cln_news_letter", timestamps: true }
);

// Pre-save hook to set createdAt if not present
newsLetterSchema.pre<INewsLetter>('save', function (next) {
  if (!this.createdAt) {
    this.createdAt = new Date();
  }
  next();
});

const NEWS_LETTER: Model<INewsLetter> = model<INewsLetter>("cln_news_letter", newsLetterSchema);

export default NEWS_LETTER;

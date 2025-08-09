import { Model, Schema, model } from "mongoose";
import { IFavourites } from "./favorite-model";


const favoriteSchema = new Schema<IFavourites>({
    documentStatus: { type: Boolean, required: true, default: true },
    product: { type: Schema.Types.ObjectId, required: true, ref: 'cln_products' },
    user: { type: Schema.Types.ObjectId, required: true, ref: 'cln_users' },
    isFavourite: {type: Boolean, required :true, default: false}
});

const FAVOURITES: Model<IFavourites> = model<IFavourites>("cln_favourites", favoriteSchema);

export default FAVOURITES;
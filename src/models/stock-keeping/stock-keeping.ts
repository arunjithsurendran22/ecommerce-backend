import { Model, Schema, model } from "mongoose";
import { IStockKeeping } from "./stock-keeping-model";

const stockKeepingSchema = new Schema<IStockKeeping>({
    documentStatus: { type: Boolean, required: true, default: true },
    product: { type: Schema.Types.ObjectId, required: true, ref: 'cln_products' },
    store: { type: Schema.Types.ObjectId, required: true, ref: 'cln_stores' },
    stock: {type: Number, required :true, default: 0}
});

const STOCK_KEEPING: Model<IStockKeeping> = model<IStockKeeping>("cln_stock_keepings", stockKeepingSchema);

export default STOCK_KEEPING;
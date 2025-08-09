import { Model, Schema, model } from "mongoose";
import  {IOrder}  from "./order-model";


const orderSchema = new Schema<IOrder>({
    documentStatus: { type: Boolean, required: true, default: true },
    orderId: { type: String, required: true },
    dateOrdered: { type: Date, required: true },
    items: [{ type: Object }],
    subTotal: { type: Number, required: true },
    deliveryCharge: { type: Number },
    couponDiscount: { type: Number },
    coinsAmount: { type: Number },
    grandTotal: { type: Number },
    couponCode: { type: String, default: '' },
    coinsUsed: { type: Number },
    userId: { type: Schema.Types.ObjectId, ref: 'cln_users' },
    orderStatus: { type: String, required: true },
    paymentMode: { type: String, required: true },
    paymentReference: { type: String },
    paymentOrderId: {type: String},
    datePaid: { type: Date },
    cart: { type: Schema.Types.ObjectId, ref: 'cln_carts' },
    address: { type: Object },
    store: { type: Schema.Types.ObjectId, ref: 'cln_stores' },
    timeSlotId:  { type: Schema.Types.ObjectId, ref: 'cln_time_slot' },
    dateOrderAccepted: { type: Date },
    dateOrderPacked: { type: Date },
    dateOrderDispatched: { type: Date },
    dateOrderDelivered: { type: Date },
    dateOrderReturned: { type: Date },
    dateOrderCancelled: { type: Date },
    createdUser: { type: Schema.Types.ObjectId },
    createdAt: { type: Date },
    updatedUser: { type: Schema.Types.ObjectId },
    updatedAt: { type: Date },
});

const ORDER: Model<IOrder> = model<IOrder>("cln_orders", orderSchema);

export default ORDER;
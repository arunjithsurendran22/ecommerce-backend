import { Document, Types } from 'mongoose';

export interface IOrder extends Document {
    documentStatus: boolean;
    orderId: string;
    dateOrdered: Date | null;
    items: Array<object>;
    subTotal: number;
    deliveryCharge: number;
    couponDiscount: number;
    coinsAmount: number;
    grandTotal: number;
    couponCode: string;
    coinsUsed: number;
    userId: Types.ObjectId;
    orderStatus: string;
    paymentMode: string;
    paymentReference: string;
    paymentOrderId :string;
    datePaid: Date | null;
    cart: Types.ObjectId;
    address: Object;
    store: Types.ObjectId;
    timeSlotId: Types.ObjectId;
    dateOrderAccepted: Date | null;
    dateOrderPacked: Date | null;
    dateOrderDispatched: Date | null;
    dateOrderDelivered: Date | null;
    dateOrderReturned: Date | null;
    dateOrderCancelled: Date | null;
    createdUser: Types.ObjectId | null;
    createdAt: Date | null;
    updatedUser: string | null;
    updatedAt: Types.ObjectId | null;
  }

  
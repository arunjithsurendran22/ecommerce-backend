export class OrderEntity {
    documentStatus: boolean;
    orderId: string;
    dateOrdered: Date | null;
    items: Array<Object>;
    subTotal: number;
    deliveryCharge: number;
    couponDiscount: number;
    coinsAmount: number
    grandTotal: number;
    couponCode: string;
    coinsUsed: number;
    userId: string;
    orderStatus: string;
    paymentMode: string;
    paymentReference: string;
    paymentOrderId: string
    datePaid: Date | null;
    cart: string;
    address: Object;
    store: string | null;
    timeSlotId:string;
    dateOrderAccepted: Date | null;
    dateOrderPacked: Date | null;
    dateOrderDispatched: Date | null;
    dateOrderDelivered: Date | null;
    dateOrderReturned: Date | null;
    dateOrderCancelled: Date | null;
    createdUser: string | null;
    createdAt: Date | null;
    updatedUser: string | null;
    updatedAt: Date | null;

    constructor(
        documentStatus: boolean,
        orderId: string,
        dateOrdered: Date | null,
        items: Array<Object>,
        subTotal: number,
        deliveryCharge: number,
        couponDiscount: number,
        coinsAmount: number,
        grandTotal: number,
        couponCode: string,
        coinsUsed: number,
        userId: string,
        orderStatus: string,
        paymentMode: string,
        paymentReference: string,
        paymentOrderId: string,
        datePaid: Date | null,
        cart: string,
        address: Object,
        store: string | null,
        timeSlotId :string,
        dateOrderAccepted: Date | null,
        dateOrderPacked: Date | null,
        dateOrderDispatched: Date | null,
        dateOrderDelivered: Date | null,
        dateOrderReturned: Date | null,
        dateOrderCancelled: Date | null,
        createdUser: string | null,
        createdAt: Date | null,
        updatedUser: string | null,
        updatedAt: Date | null
    ) {
        this.documentStatus = documentStatus
        this.orderId = orderId
        this.dateOrdered = dateOrdered
        this.items = items
        this.subTotal = subTotal
        this.deliveryCharge = deliveryCharge
        this.couponDiscount = couponDiscount
        this.coinsAmount = coinsAmount
        this.grandTotal = grandTotal
        this.couponCode = couponCode
        this.coinsUsed = coinsUsed
        this.userId = userId
        this.orderStatus = orderStatus
        this.paymentMode = paymentMode
        this.paymentReference = paymentReference
        this.paymentOrderId = paymentOrderId
        this.datePaid = datePaid
        this.cart = cart
        this.address = address
        this.store = store
        this.timeSlotId = timeSlotId
        this.dateOrderAccepted = dateOrderAccepted
        this.dateOrderPacked = dateOrderPacked
        this.dateOrderDispatched = dateOrderDispatched
        this.dateOrderDelivered = dateOrderDelivered
        this.dateOrderReturned = dateOrderReturned
        this.dateOrderCancelled = dateOrderCancelled
        this.createdUser = createdUser
        this.createdAt = createdAt
        this.updatedUser = updatedUser
        this.updatedAt = updatedAt
    }
}
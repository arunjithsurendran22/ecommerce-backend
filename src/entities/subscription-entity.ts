class SubscriptionEntity {

    documentStatus: boolean;
    user: string;
    plan: string;
    startDate: Date;
    endDate: Date;
    subscriptionStatus: string;
    store: string;
    paymentReference: string;
    paymentOrderId: string
    datePaid: Date | null;
    createdUser: string | null;
    createdAt: Date | null;
    updatedUser: string | null;
    updatedAt: Date | null;

    constructor (
        documentStatus: boolean,
        user: string,
        plan: string,
        startDate: Date,
        endDate: Date,
        subscriptionStatus: string,
        store: string,
        paymentReference: string,
        paymentOrderId: string,
        datePaid: Date | null,
        createdUser: string | null,
        createdAt: Date | null,
        updatedUser: string | null,
        updatedAt: Date | null
    ) {
        this.documentStatus = documentStatus;
        this.user = user;
        this.plan = plan;
        this.startDate = startDate;
        this.endDate = endDate;
        this.subscriptionStatus = subscriptionStatus;
        this.store = store;
        this.paymentReference = paymentReference;
        this.paymentOrderId = paymentOrderId;
        this.datePaid = datePaid;
        this.createdUser = createdUser;
        this.createdAt = createdAt;
        this.updatedUser = updatedUser;
        this.updatedAt = updatedAt;
    }
}

export default SubscriptionEntity;
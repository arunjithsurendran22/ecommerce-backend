class SubscriptionPlanEntity {
    documentStatus: boolean;
    title: string;
    description: string;
    mrp: number;
    sellingPrice: number;
    planType: string;
    durationDays: number;
    products: Array<Object>;
    store: string;
    createdUser: string | null;
    createdAt: Date | null;
    updatedUser: string | null;
    updatedAt: Date | null;

    constructor (
        documentStatus: boolean,
        title: string,
        description: string,
        mrp: number,
        sellingPrice: number,
        planType: string,
        durationDays: number,
        products: Array<Object>,
        store: string,
        createdUser: string | null,
        createdAt: Date | null,
        updatedUser: string | null,
        updatedAt: Date | null
    ) {
        this.documentStatus = documentStatus;
        this.title = title;
        this.description = description;
        this.mrp = mrp;
        this.sellingPrice = sellingPrice;
        this.planType = planType;
        this.durationDays = durationDays;
        this.products = products;
        this.store = store;
        this.createdUser = createdUser;
        this.createdAt = createdAt;
        this.updatedUser = updatedUser;
        this.updatedAt = updatedAt;
    }
}

export default SubscriptionPlanEntity;
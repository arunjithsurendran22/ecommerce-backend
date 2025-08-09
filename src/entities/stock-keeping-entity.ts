class StockKeepingEntity {
    documentStatus: boolean;
    product: string;
    store: string;
    stock: number;


    constructor(
        documentStatus: boolean,
        product: string,
        store: string,
        stock: number,
    ) {
        this.documentStatus = documentStatus;
        this.product = product;
        this.store = store;
        this.stock = stock
    }
}

export default StockKeepingEntity;
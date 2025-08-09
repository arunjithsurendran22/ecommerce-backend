export class CartItemsEntity {
    product: string;
    isSubProduct: boolean;
    subProduct: string | null;
    cartQuantity: number;

    constructor (
        product: string,
        isSubProduct: boolean,
        subProduct: string | null,
        cartQuantity: number
    ) {
        this.product = product;
        this.isSubProduct = isSubProduct;
        this.subProduct = subProduct;
        this.cartQuantity = cartQuantity;
    }
}

export class CartEntity {
    documentStatus: boolean;
    user: string;
    store: string | null;
    items: Array<CartItemsEntity>;
    itemCount: number;
    couponCode: string;
    coins: number;
    subscribedProducts: boolean;
    expressProducts: boolean
    orderPlaced: boolean
    createdAt: Date | null;
    createdUser: string | null;
    updatedAt: Date | null;
    updatedUser: string | null;


    constructor(
        documentStatus: boolean,
        user: string,
        store: string | null,
        items: Array<CartItemsEntity>,
        itemCount: number,
        couponCode: string,
        coins: number,
        subscribedProducts: boolean,
        expressProducts: boolean,
        orderPlaced: boolean,
        createdAt: Date | null,
        createdUser: string | null,
        updatedAt: Date | null,
        updatedUser: string | null
    ) {
        this.documentStatus = documentStatus;
        this.user = user;
        this.store = store;
        this.items = items;
        this.itemCount = itemCount;
        this.couponCode = couponCode;
        this.coins = coins;
        this.subscribedProducts = subscribedProducts;
        this.expressProducts = expressProducts;
        this.orderPlaced = orderPlaced;
        this.createdAt = createdAt;
        this.createdUser = createdUser;
        this.updatedAt = updatedAt;
        this.updatedUser = updatedUser
    }
}

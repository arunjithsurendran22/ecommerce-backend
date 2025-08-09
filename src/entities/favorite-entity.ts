class FavoriteEntity {
    documentStatus: boolean;
    product: string;
    user: string;
    isFavourite: boolean;


    constructor(
        documentStatus: boolean,
        product: string,
        user: string,
        isFavourite: boolean,
    ) {
        this.documentStatus = documentStatus;
        this.product = product;
        this.user = user;
        this.isFavourite = isFavourite
    }
}

export default FavoriteEntity;

class SubProductEntity {
    documentStatus: boolean;
    mainProduct: string;
    sku: string;
    name: string;
    description: string;
    thumbnail: string;
    images: Array<string> | [];
    videoLink: string | null;
    unit: string;
    quantity: number;
    mrp: number;
    sellingPrice: number;
    discountPercentage: number;
    archived: boolean;
    createdUser: string | null;
    createdAt: Date | null;
    updatedUser: string | null;
    updatedAt: Date | null;

    constructor(
        documentStatus: boolean,
        mainProduct: string,
        sku: string,
        name: string,
        description: string,
        thumbnail: string,
        images: Array<string> | [],
        videoLink: string | null,
        unit: string,
        quantity: number,
        mrp: number,
        sellingPrice: number,
        discountPercentage: number,
        archived: boolean,
        createdUser: string | null,
        createdAt: Date | null,
        updatedUser: string | null,
        updatedAt: Date | null
    ) {
        this.documentStatus = documentStatus;
        this.mainProduct = mainProduct;
        this.sku = sku;
        this.name = name;
        this.description = description;
        this.thumbnail = thumbnail;
        this.images = images;
        this.videoLink = videoLink;
        this.unit = unit;
        this.quantity = quantity;
        this.mrp = mrp;
        this.sellingPrice = sellingPrice;
        this.discountPercentage = discountPercentage;
        this.archived = archived;
        this.createdUser = createdUser;
        this.createdAt = createdAt;
        this.updatedUser = updatedUser;
        this.updatedAt = updatedAt;
    }
}

export default SubProductEntity;

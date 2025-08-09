class StoreEntity {
    public documentStatus: boolean;
    public storeName: string;
    public storeLocation: string;
    public location: object;
    public lat: number;
    public lng: number
    public taxInfo: object;
    public address: string;
    public countryCode: string;
    public mobileNumber: string;
    public email: string;
    public owner: string;
    public deliveryCharge: number;
    public freeDeliveryAvailable: boolean;
    public freeDeliveryForMin: number;
    public createdUser: string | null;
    public createdAt: Date | null;
    public updatedUser: string | null;
    public updatedAt: Date | null;

    constructor(
        documentStatus: boolean,
        storeName: string,
        storeLocation: string,
        location: object,
        lat: number,
        lng: number,
        taxInfo: object,
        address: string,
        countryCode: string,
        mobileNumber: string,
        email: string,
        owner: string,
        deliveryCharge: number,
        freeDeliveryAvailable: boolean,
        freeDeliveryForMin: number,
        createdUser: string | null,
        createdAt: Date | null,
        updatedUser: string | null,
        updatedAt: Date | null
    ) {
        this.documentStatus = documentStatus;
        this.storeName = storeName;
        this.storeLocation = storeLocation;
        this.location = location;
        this.lat = lat;
        this.lng = lng;
        this.taxInfo = taxInfo;
        this.address = address;
        this.countryCode = countryCode;
        this.mobileNumber = mobileNumber;
        this.email = email;
        this.owner = owner;
        this.deliveryCharge = deliveryCharge;
        this.freeDeliveryAvailable = freeDeliveryAvailable;
        this.freeDeliveryForMin = freeDeliveryForMin;
        this.createdUser = createdUser;
        this.createdAt = createdAt;
        this.updatedUser = updatedUser;
        this.updatedAt = updatedAt;
    }
}

export default StoreEntity;

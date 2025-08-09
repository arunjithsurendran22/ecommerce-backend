class PromocodeEntity {
    documentStatus: boolean;
    title: string;
    description: string;
    promocode: string;
    tag: string;
    startDate: Date | null;
    endDate: Date | null;
    capacity: number;
    claimedCount: number;
    hasClaimLimit: boolean;
    discountType: number; // 0: percentage, 1: value
    discountValue: number;
    upToAmount: number;
    minCartAmount: number;
    store: string | null;
    isFirstOrderOffer: boolean;
    bannerImageUrl: string;
    homePageListing: boolean;
    createdUser: string | null;
    createdAt: Date | null;
    updatedUser: string | null;
    updatedAt: Date | null;
  
    constructor(
      documentStatus: boolean,
      title: string,
      description: string,
      promocode: string,
      tag: string,
      startDate: Date | null,
      endDate: Date | null,
      capacity: number,
      claimedCount: number,
      hasClaimLimit: boolean,
      discountType: number, // 0: percentage, 1: value
      discountValue: number,
      upToAmount: number,
      bannerImageUrl: string,
      homePageListing: boolean,
      minCartAmount: number,
      store: string | null,
      isFirstOrderOffer: boolean,
      createdUser: string | null,
      createdAt: Date | null,
      updatedUser: string | null,
      updatedAt: Date | null
    ) {
      this.documentStatus = documentStatus;
      this.title = title;
      this.description = description;
      this.promocode = promocode;
      this.tag = tag;
      this.startDate = startDate;
      this.endDate = endDate;
      this.capacity = capacity;
      this.claimedCount = claimedCount;
      this.hasClaimLimit = hasClaimLimit;
      this.discountType = discountType;
      this.discountValue = discountValue;
      this.upToAmount = upToAmount;
      this.minCartAmount = minCartAmount;
      this.store = store;
      this.isFirstOrderOffer = isFirstOrderOffer;
      this.bannerImageUrl = bannerImageUrl;
      this.homePageListing = homePageListing;
      this.createdUser = createdUser;
      this.createdAt = createdAt;
      this.updatedUser = updatedUser;
      this.updatedAt = updatedAt;
    }
  }
  
  export default PromocodeEntity;
  
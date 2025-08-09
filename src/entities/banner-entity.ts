class BannerEntity {
  documentStatus: boolean;
  bannerTitle: string;
  sortNumber: number;
  bannerImage: string;
  description: string;
  categortyId: string | null;
  productId: string | null;
  createdAt: Date | null;
  createdUser: string | null;
  updatedAt: Date | null;
  updatedUser: string | null;

  constructor(
    documentStatus: boolean,
    bannerTitle: string,
    sortNumber: number,
    bannerImage: string,
    description: string,
    categortyId: string | null,
    productId: string | null,
    createdUser: string | null,
    createdAt: Date | null,
    updatedUser: string | null,
    updatedAt: Date | null,
  ){
    this.documentStatus = documentStatus;
    this.bannerTitle = bannerTitle;
    this.sortNumber = sortNumber;
    this.bannerImage = bannerImage;
    this.description = description;
    this.categortyId = categortyId;
    this.productId = productId;
    this.createdUser = createdUser;
    this.createdAt = createdAt;
    this.updatedUser = updatedUser;
    this.updatedAt = updatedAt;
  }
}
export default BannerEntity
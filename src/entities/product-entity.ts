class ProductEntity {
    documentStatus: boolean;
    name: string;
    description: string;
    category: string;
    images: string[];
    mrp: number;
    sellingPrice: number;
    discountPercentage: number;
    rating: number;
    ratingCount: number;
    reviewCount: number;
    createdUser: string | null;
    createdAt: Date | null;
    updatedUser: string | null;
    updatedAt: Date | null;
  
    constructor(
      documentStatus: boolean,
      name: string,
      description: string,
      category: string,
      images: string[],
      mrp: number,
      sellingPrice: number,
      discountPercentage: number,
      rating: number,
      ratingCount: number,
      reviewCount: number,
      createdUser: string | null,
      createdAt: Date | null,
      updatedUser: string | null,
      updatedAt: Date | null
    ) {
      this.documentStatus = documentStatus;
      this.name = name;
      this.description = description;
      this.category = category;
      this.images = images;
      this.mrp = mrp;
      this.sellingPrice = sellingPrice;
      this.discountPercentage = discountPercentage;
      this.rating = rating;
      this.ratingCount = ratingCount;
      this.reviewCount = reviewCount;
      this.createdUser = createdUser;
      this.createdAt = createdAt;
      this.updatedUser = updatedUser;
      this.updatedAt = updatedAt;
    }
  }
  
  export default ProductEntity;
  
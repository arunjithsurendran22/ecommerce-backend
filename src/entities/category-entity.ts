class CategoryEntity {
  documentStatus: boolean;
  categoryName: string;
  sortNumber: number;
  categoryImage: string;
  createdAt: Date | null;
  createdUser: string | null;
  updatedAt: Date | null;
  updatedUser: string | null;

  constructor(
    documentStatus: boolean,
    categoryName: string,
    sortNumber: number,
    categoryImage: string,
    createdUser: string | null,
    createdAt: Date | null,
    updatedUser: string | null,
    updatedAt: Date | null,
  ){
    this.documentStatus = documentStatus;
    this.categoryName = categoryName;
    this.sortNumber = sortNumber;
    this.categoryImage = categoryImage;
    this.createdUser = createdUser;
    this.createdAt = createdAt;
    this.updatedUser = updatedUser;
    this.updatedAt = updatedAt;
  }
}
export default CategoryEntity
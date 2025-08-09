import ProductEntity from '../entities/product-entity';
import { IProduct } from '../models/product/product-model';
import { productRepository } from '../repositories';

/**
 * Add Product
 * @param userId
 * @param obj
 * @returns Promise<IProduct | null>
 */
const addProduct = async (
  userId: string,
  obj: {
    name: string;
    description: string;
    category: string; // category _id as string
    images?: string[]; // defaults to []
    mrp?: number | null; // optional
    sellingPrice: number; // required
  },
): Promise<IProduct | null> => {
  const { name, description, category, images = [], mrp = null, sellingPrice } = obj;

  // Discount % = ((MRP - Selling) / MRP) * 100 (guard for 0/undefined)
  const discountPercentage = mrp && mrp > 0 ? Number((((mrp - sellingPrice) / mrp) * 100).toFixed(2)) : 0;

  // Build entity (matches your trimmed ProductEntity)
  const productEntity = new ProductEntity(
    true, // documentStatus
    name,
    description,
    category,
    images,
    mrp ?? 0,
    sellingPrice,
    discountPercentage,
    0, // rating
    0, // ratingCount
    0, // reviewCount
    userId, // createdUser
    new Date(), // createdAt
    null, // updatedUser
    null, // updatedAt
  );

  // Persist
  return productRepository.createProduct(productEntity);
};

/**
 * Get products for user
 * @param userId
 * @param pageNumber
 * @param pageSize
 * @param searchTag
 * @param fromDate
 * @param toDate
 * @returns
 */
const getProductsForUser = async (pageNumber?: number, pageSize?: number): Promise<{ products: IProduct[]; count: number; hasNext: boolean }> => {
  return productRepository.getProductsForUser(pageNumber, pageSize);
};

export default {
  addProduct,
  getProductsForUser,
};

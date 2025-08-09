import { Request, Response, NextFunction } from 'express';
import ApiResponse from '../utils/api-response';
import { IProduct } from '../models/product/product-model';
import { productService } from '../services';


/**
 * Add a new product
 * @param { Request } req
 * @param { Response } res
 * @param { NextFunction } next
 */
const addProduct = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const obj = req.body;
        const userId = req.body.loginUserId;
        const productDetails: IProduct | null = await productService.addProduct(userId, obj);
        const apiResponse: ApiResponse<{ productDetails: IProduct | null }> = new ApiResponse<{ productDetails: IProduct | null }>();
        apiResponse.message = 'Product added successfully';
        apiResponse.data = { productDetails };
        apiResponse.statusCode = 200;
        res.json(apiResponse);
    } catch (error) {
        next(error);
    }
};

/**
 * Get all stores
 * @param { Request } req
 * @param { Response } res
 * @param { NextFunction } next
 */
/**
 * Get all products (no filters)
 */
const getProductsForUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const pageNumber = req.query.pageNumber ? Number(req.query.pageNumber) : undefined;
      const pageSize = req.query.pageSize ? Number(req.query.pageSize) : undefined;
  
      const productResponse = await productService.getProductsForUser(pageNumber, pageSize);
  
      const apiResponse: ApiResponse<{ products: IProduct[]; count: number; hasNext: boolean }> =
        new ApiResponse();
  
      apiResponse.message = 'Products fetched successfully';
      apiResponse.data = productResponse;
      apiResponse.statusCode = 200;
  
      res.json(apiResponse);
    } catch (error) {
      next(error);
    }
  };
  





export default {
    addProduct,
    getProductsForUser,


};
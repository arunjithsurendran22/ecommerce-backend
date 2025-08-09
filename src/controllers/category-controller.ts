import { Request, Response, NextFunction } from "express";
import ApiResponse from "../utils/api-response";
import categoryService from "../services/category-service";
import { ICategory } from "../models/category/category-model";


/**
 * Create a banner
 * @param { Request } req
 * @param { Response } res
 * @param { NextFunction } next
 */
const addCategory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    let obj: any = req.body;
    obj.createdUser = obj?.loginUserId;
    const categoryData: ICategory | null = await categoryService.addCategory(obj);
    const apiRespose: ApiResponse<{ categoryData: ICategory | null }> = new ApiResponse<{ categoryData: ICategory | null }>();
    apiRespose.message = 'Category Created Successfully';
    apiRespose.data = { categoryData: categoryData };
    apiRespose.statusCode = 200;
    res.json(apiRespose);
  } catch (error) {
    next(error);
  }
}

/**
 * Create a banner
 * @param { Request } req
 * @param { Response } res
 * @param { NextFunction } next
 */
const updateCategory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    let obj: any = req.body;
    obj.updatedUser = obj?.loginUserId;
    const categoryData: ICategory | null = await categoryService.updateCategory(obj);
    const apiRespose: ApiResponse<{ categoryData: ICategory | null }> = new ApiResponse<{ categoryData: ICategory | null }>();
    apiRespose.message = 'Category Updated Successfully';
    apiRespose.data = { categoryData: categoryData };
    apiRespose.statusCode = 200;
    res.json(apiRespose);
  } catch (error) {
    next(error);
  }
}

const deleteCategory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    let obj: any = req.query;
    obj.updatedUser = obj?.loginUserId;
    const categoryData: ICategory | null = await categoryService.deleteCategory(obj);
    const apiRespose: ApiResponse<{ categoryData: ICategory | null }> = new ApiResponse<{ categoryData: ICategory | null }>();
    if(categoryData){
      apiRespose.message = 'Category Deleted Successfully';
      apiRespose.statusCode = 200;
    }else{
      apiRespose.message = 'Failed to Update, Please try again.';
      apiRespose.statusCode = 400;
      apiRespose.status = false;
    }
    res.json(apiRespose);
  } catch (error) {
    next(error);
  }
}

/**
 * Get all stores
 * @param { Request } req
 * @param { Response } res
 * @param { NextFunction } next
 */
const getCategoryForUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const pageNumber: string = req.query.pageNumber ? (req.query.pageNumber as string) : '';
    const pageSize: string = req.query.pageSize ? (req.query.pageSize as string) : '';
    const searchTag: string = req.query.searchTag ? (req.query.searchTag as string) : '';

    const categoryResponse = await categoryService.getCategoriesForUser(pageNumber, pageSize, searchTag);
    const apiResponse: ApiResponse<{ categories: ICategory[], count: number, hasNext: boolean }> = new ApiResponse<{ categories: ICategory[], count: number, hasNext: boolean }>();
    apiResponse.message = 'Categories fetched successfully';
    apiResponse.data = categoryResponse;
    apiResponse.statusCode = 200;
    res.json(apiResponse);
  } catch (error) {
    next(error);
  }
};

export default {
  addCategory,
  updateCategory,
  deleteCategory,
  getCategoryForUser
}
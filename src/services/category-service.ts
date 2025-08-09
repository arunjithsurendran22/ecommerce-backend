import ERROR from "../middlewares/web_server/http-error";
import { ICategory } from "../models/category/category-model";
import categoryRepository from "../repositories/category-repository";
// import { paginationValues } from "../utils/functions";

/**
 * Add Banner Data
 * @param { any } obj
 * @returns
 */

const addCategory = async (obj: any): Promise<ICategory | null> => {
  if (!obj.categoryName) throw new ERROR.InvalidInputError("Category Name Required");
  if (!obj.categoryImage) throw new ERROR.InvalidInputError("Category Image Required");

  const isExists = await categoryRepository.isExists(obj.categoryName, "");
  if (isExists) throw new ERROR.DocumentExistsError("Category already exists!");
  return await categoryRepository.createCategory(obj);
}

/**
 * Update Category Data
 * @param { any } obj
 * @returns
 */

const updateCategory = async (obj: any): Promise<ICategory | null> => {
  if (!obj._id) throw new ERROR.InvalidInputError("Please Select a Category");
  if (!obj.categoryName) throw new ERROR.InvalidInputError("Category Name Required");
  if (!obj.categoryImage) throw new ERROR.InvalidInputError("Category Image Required");

  const isExists = await categoryRepository.isExists(obj.categoryName, obj?._id);
  if (isExists) throw new ERROR.DocumentExistsError("Category already exists!");

  return await categoryRepository.updateCategory(obj, obj?._id);
}

/**
 * delete category Data
 * @param { any } obj
 * @returns
 */

const deleteCategory = async (obj: any): Promise<any | null> => {
  if (!obj.id) throw new ERROR.InvalidInputError("Please Select a Category");
  let update = {
    documentStatus: false,
    updatedUser: obj.updatedUser,
    updatedAt: new Date(),
  }
  return await categoryRepository.deleteCategory(obj?.id, update);
}

const getCategoriesForUser = async (pageNumber: string, pageSize: string, searchTag: string): Promise<{categories:ICategory[], count: number, hasNext: boolean}> => {
  return await categoryRepository.getCategoriesForUser(pageNumber, pageSize, searchTag);
};


export default {
  addCategory,
  updateCategory,
  deleteCategory,
  getCategoriesForUser
}
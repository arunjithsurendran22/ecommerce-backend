import { ICategory } from "../models/category/category-model";
import CATEGORY from "../models/category/category";
import CategoryEntity from "../entities/category-entity";
// import { isNull } from "../utils/functions";

/**
 * Add new category to database
 * @param {CategoryEntity} CategoryEntity
 * @returns {Promise<ICategory>}
 */
const createCategory = async (CategoryEntity: CategoryEntity): Promise<ICategory> => {
  const category = await new CATEGORY(CategoryEntity).save();
  return category
}

/**
 * Find by category name
 * @param {categoryName} categoryName
 * @param {id} id
 * @returns {Promise<ICategory>}
 */
const isExists = async (categoryName: string, id: string): Promise<ICategory> => {
  let category: any
  if (id) {
    category = await CATEGORY.findOne({ categoryName: { $regex: `^${categoryName}$`, $options: "i" }, _id: { $ne: id } })
  } else {
    category = await CATEGORY.findOne({ categoryName: { $regex: `^${categoryName}$`, $options: "i" } })
  }

  return category
}

/**
 * update category
 * @param {CategoryEntity} CategoryEntity
 * @param {id} id
 * @returns {Promise<ICategory>}
 */
const updateCategory = async (CategoryEntity: CategoryEntity, id: string): Promise<any> => {
  const category = await CATEGORY.findByIdAndUpdate(id, CategoryEntity, { new: true });
  return category
}

const deleteCategory = async (id: string, update: object): Promise<any> => {
  const category = await CATEGORY.findByIdAndUpdate(id, update, { new: true });
  return category
}

const getCategoriesForUser = async (pageNumber: string, pageSize: string, searchTag: string): Promise<{categories:ICategory[], count: number, hasNext: boolean}> => {

  let skip = 0;
  let limit = 12;
  let hasNext = false;

  if (pageSize) limit = parseInt(pageSize);
  if (pageNumber) skip = (parseInt(pageNumber) - 1) * limit;

  // Define find query
  let findQuery: any = {
    documentStatus: true,
  };

  // Apply searchTag for text fields
  if (searchTag) {
    const searchOption = {
        $or: [
            { categoryName: { $regex: searchTag, $options: 'i' } }
            /**@todo add more options*/
        ],
    };
    Object.assign(findQuery, searchOption);
}


  const count = await CATEGORY.countDocuments(findQuery);
  if (!pageSize) limit = count;
  const categories = await CATEGORY.find(findQuery ,'_id categoryName sortNumber categoryImage').sort({sortNumber: 1}).skip(skip).limit(limit);
  if(count >(skip + limit)) {
    hasNext = true
  }
  return {categories, count, hasNext};
};


export default {
  createCategory,
  isExists,
  updateCategory,
  deleteCategory,
  getCategoriesForUser
}
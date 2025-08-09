import { IBanner } from "../models/banner/banner-model";
import BANNER from "../models/banner/banner";
import BannerEntity from "../entities/banner-entity";
import { isNull } from "../utils/functions";

/**
 * Add new banner to database
 * @param {BannerEntity} BannerEntity
 * @returns {Promise<IBanner>}
 */
const createBanner = async (BannerEntity: BannerEntity): Promise<IBanner> => {
  const banner = await new BANNER(BannerEntity).save();
  return banner
}

/**
 * update banner
 * @param {BannerEntity} BannerEntity
 * @param {id} id
 * @returns {Promise<IBanner>}
 */
const updateBanner = async (BannerEntity: BannerEntity, id: string): Promise<any> => {
  const banner = await BANNER.findByIdAndUpdate(id, BannerEntity, { new: true });
  return banner
}

/**
 * Delete banner from database
 * @param {id} id
 * @returns {Promise<IBanner>}
 */
const deleteBanner = async (id: string, update: object): Promise<any> => {
  const banner = await BANNER.findByIdAndUpdate(id, update, { new: true });
  return banner
}

/**
 * Banner count
 * @param { string } productId
 * @param { string } categoryId
 * @returns {Promise<number> }
 */
const getBannersCount = async (productId: string | null, categoryId: string | null): Promise<any> => {
  let condition: any = { documentStatus: true }
  if (!isNull(productId)) condition.productId = productId;
  if (!isNull(categoryId)) condition.categoryId = categoryId;
  let count: number = await BANNER.countDocuments(condition)
  return count | 0
}

/**
 * List Banners (with filters)
 * @param { string } skip
 * @param { string } limit
 * @param { string } productId
 * @param { string } categoryId
 * @returns {Promise<{banners: IBanner[], hasNext: boolean}> }
 */
const listBanners = async (skip: number, limit: number, productId: string, categoryId: string) => {
  let condition: any = {
    documentStatus: true,
  }

  if (productId) condition.productId = productId
  if (categoryId) condition.categoryId = categoryId

  let data: any = await BANNER.find(condition)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
  // .populate("productId", "productName")
  // .populate("categoryId", "categoryName");

  return data
}

/**
 * List Banner details
 * @param { string } bannerId
 * @returns {Promise<{profiles: IBanner[]}> }
 */
const getBannerDetail = async (bannerId: string): Promise<any> => {
  let condition = {
    documentStatus: true,
    _id: bannerId,
  }

  let data = await BANNER.findOne(condition)
  // .populate("productId", "productName")
  // .populate("categoryId", "categoryName");

  return data
}

/**
 * List Banners web app
 * @returns {Promise<{banners: IBanner[]}> }
 */
const listBannerWebApp = async () => {
  let condition = {
    documentStatus: true,
  }

  let data = await BANNER.find(condition).sort({ sortNumber: 1 })
  //.populate("productId", "productName")
  //.populate("categoryId", "categoryName");

  return data
}

export default {
  createBanner,
  updateBanner,
  deleteBanner,
  getBannersCount,
  listBanners,
  getBannerDetail,
  listBannerWebApp,
}
import ERROR from "../middlewares/web_server/http-error";
import { IBanner } from "../models/banner/banner-model";
import bannerRepository from "../repositories/banner-repository";
import { paginationValues } from "../utils/functions";

/**
 * Add Banner Data
 * @param { any } obj
 * @returns
 */

const addBanner = async (obj: any): Promise<IBanner | null> => {
  if (!obj.bannerTitle) throw new ERROR.InvalidInputError("Banner Title Required");
  if (!obj.bannerImage) throw new ERROR.InvalidInputError("Banner Image Required");

  return await bannerRepository.createBanner(obj);
}

/**
 * Update Banner Data
 * @param { any } obj
 * @returns
 */

const updateBanner = async (obj: any): Promise<IBanner | null> => {
  if (!obj._id) throw new ERROR.InvalidInputError("Please Select a Banner");
  if (!obj.bannerTitle) throw new ERROR.InvalidInputError("Banner Title Required");
  if (!obj.bannerImage) throw new ERROR.InvalidInputError("Banner Image Required");
  if (!obj.categortyId) obj.categortyId = null;
  if (!obj.productId) obj.productId = null;

  return await bannerRepository.updateBanner(obj, obj?._id);
}

/**
 * delete Banner Data
 * @param { any } obj
 * @returns
 */

const deleteBanner = async (obj: any): Promise<any | null> => {
  if (!obj.id) throw new ERROR.InvalidInputError("Please Select a Banner");
  let update = {
    documentStatus: false,
    updatedUser: obj.updatedUser,
    updatedAt: new Date(),
  }
  return await bannerRepository.deleteBanner(obj?.id, update);
}

/**
 * List all banners
 * @param { string } pageNumber
 * @param { string } pageSize
 * @param { string } productId
 * @param { string } categoryId
 * @returns {Promise<{count: number, banners: IBanner[], hasNext: boolean}> }
 */
const listAllbanners = async (pageNumber: string, pageSize: string, productId: string, categoryId: string): Promise<{ count: number, banners: IBanner[], hasNext: boolean }> => {
  let { limit, skip } = paginationValues(pageNumber, pageSize);
  let hasNext = false;
  const count = await bannerRepository.getBannersCount(productId, categoryId);

  if (!pageSize) limit = count;

  const banners: IBanner[] | any = await bannerRepository.listBanners(skip, limit, productId, categoryId);

  if (count > skip + limit) hasNext = true;

  return { count, banners, hasNext };
}

/**
 * List all banners
 * @param { string } bannerId
 * @returns {Promise<{banners: IBanner[]}> }
 */
const getBannerDetail = async (bannerId: string): Promise<{ banners: IBanner[] }> => {
  if (!bannerId) throw new ERROR.InvalidInputError("Please Select a Banner");
  const banner: IBanner[] | any = await bannerRepository.getBannerDetail(bannerId);

  return banner
}

/**
 * List all banners for web app
 * @returns {Promise<{banners: IBanner[]}> }
 */
const listBannerWebApp = async (): Promise<{ banners: IBanner[] }> => {
  const banner: IBanner[] | any = await bannerRepository.listBannerWebApp();

  return banner
}

export default {
  addBanner,
  updateBanner,
  deleteBanner,
  listAllbanners,
  getBannerDetail,
  listBannerWebApp,
}
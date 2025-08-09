import { Request, Response, NextFunction } from "express";
import { IBanner } from "../models/banner/banner-model";
import ApiResponse from "../utils/api-response";
import bannerService from "../services/banner-service";

/**
 * Create a banner
 * @param { Request } req
 * @param { Response } res
 * @param { NextFunction } next
 */
const addBanner = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    let obj: any = req.body;
    obj.createdUser = obj?.loginUserId;
    const bannerData: IBanner | null = await bannerService.addBanner(obj);
    const apiRespose: ApiResponse<{ bannerData: IBanner | null }> = new ApiResponse<{ bannerData: IBanner | null }>();
    apiRespose.message = 'Banner Created Successfully';
    apiRespose.data = { bannerData: bannerData };
    apiRespose.statusCode = 200;
    res.json(apiRespose);
  } catch (error) {
    next(error);
  }
}

const updateBanner = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    let obj: any = req.body;
    obj.updatedUser = obj?.loginUserId;
    const bannerData: IBanner | null = await bannerService.updateBanner(obj);
    const apiRespose: ApiResponse<{ bannerData: IBanner | null }> = new ApiResponse<{ bannerData: IBanner | null }>();
    apiRespose.message = 'Banner Updated Successfully';
    apiRespose.data = { bannerData: bannerData };
    apiRespose.statusCode = 200;
    res.json(apiRespose);
  } catch (error) {
    next(error);
  }
}

const deleteBanner = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    let obj: any = req.query;
    obj.updatedUser = obj?.loginUserId;
    const bannerData: IBanner | null = await bannerService.deleteBanner(obj);
    const apiRespose: ApiResponse<{ bannerData: IBanner | null }> = new ApiResponse<{ bannerData: IBanner | null }>();
    apiRespose.message = 'Banner Deleted Successfully';
    apiRespose.data = { bannerData: bannerData };
    apiRespose.statusCode = 200;
    res.json(apiRespose);
  } catch (error) {
    next(error);
  }
}

/**
 * Get all profiles
 * @param { Request } req
 * @param { Response } res
 * @param { NextFunction } next
 */
const getAllBanners = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const pageNumber: string = req.query.pageNumber ? (req.query.pageNumber as string) : '';
    const pageSize: string = req.query.pageSize ? (req.query.pageSize as string) : '';
    const productId: string = req.query.productId ? (req.query.productId as string) : '';
    const categortyId: string = req.query.categortyId ? (req.query.categortyId as string) : '';

    const banners = await bannerService.listAllbanners(pageNumber, pageSize, productId, categortyId);
    const apiRespose: ApiResponse<{ count: number, banners: IBanner[]; hasNext: boolean }> = new ApiResponse<{ count: number, banners: IBanner[]; hasNext: boolean }>();
    apiRespose.message = 'Success!';
    apiRespose.data = banners;
    apiRespose.statusCode = 200;
    res.json(apiRespose);
  } catch (e) {
    next(e);
  }
};

/**
 * Get all profiles
 * @param { Request } req
 * @param { Response } res
 * @param { NextFunction } next
 */
const getBannerDetails = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const bannerId: string = req.query.id ? req.query.id as string : ""
    const banner: any = await bannerService.getBannerDetail(bannerId);
    const apiRespose: ApiResponse<{ banner: IBanner[] }> = new ApiResponse<{ banner: IBanner[] }>();
    apiRespose.message = 'Success!';
    apiRespose.data = banner;
    apiRespose.statusCode = 200;

    res.json(apiRespose);

  } catch (error) {
    next(error);
  }
}

/**
 * Get all profiles
 * @param { Request } req
 * @param { Response } res
 * @param { NextFunction } next
 */
const listBannerWebApp = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const banners: any = await bannerService.listBannerWebApp();
    const apiRespose: ApiResponse<{ banners: IBanner[] }> = new ApiResponse<{ banners: IBanner[] }>();
    apiRespose.message = 'Success!';
    apiRespose.data = banners;
    apiRespose.statusCode = 200;

    res.json(apiRespose);

  } catch (error) {
    next(error);
  }
}

/**
 * Get all profiles
 * @param { Request } req
 * @param { Response } res
 * @param { NextFunction } next
 */
const listBannerMobile = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const banners: any = await bannerService.listBannerWebApp();
    const apiRespose: ApiResponse<{ banners: IBanner[] }> = new ApiResponse<{ banners: IBanner[] }>();
    apiRespose.message = 'Success!';
    apiRespose.data = {banners};
    apiRespose.statusCode = 200;

    res.json(apiRespose);

  } catch (error) {
    next(error);
  }
}

export default {
  addBanner,
  updateBanner,
  deleteBanner,
  getAllBanners,
  getBannerDetails,
  listBannerWebApp,
  listBannerMobile
}
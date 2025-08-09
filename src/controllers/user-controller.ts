import { Request, Response, NextFunction } from 'express';
import { IUser } from '../models/user/user-model';
import ApiResponse from '../utils/api-response';
import { userService } from '../services';

/**
 * Get all profiles
 * @param { Request } req
 * @param { Response } res
 * @param { NextFunction } next
 */
const getProfiles = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const pageNumber: string = req.query.pageNumber ? (req.query.pageNumber as string) : '';
    const pageSize: string = req.query.pageSize ? (req.query.pageSize as string) : '';
    const searchTag: string = req.query.searchTag ? (req.query.searchTag as string) : '';
    const isVerified: string = req.query.isVerified ? (req.query.isVerified as string) : '';
    const fromDate: string = req.query.fromDate ? (req.query.fromDate as string) : '';
    const toDate: string = req.query.toDate ? (req.query.toDate as string) : '';

    const profiles = await userService.listProfiles(pageNumber, pageSize, searchTag, isVerified, fromDate, toDate);
    const apiRespose: ApiResponse<{ profiles: IUser[]; hasNext: boolean }> = new ApiResponse<{ profiles: IUser[]; hasNext: boolean }>();
    apiRespose.message = 'Success!';
    apiRespose.data = profiles;
    apiRespose.statusCode = 200;
    res.json(apiRespose);
  } catch (e) {
    next(e);
  }
};

/**
 * Get Profile Details
 * @param { Request } req
 * @param { Response } res
 * @param { NextFunction } next
 */

const getProfileDetails = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId: string = req.body.loginUserId ? (req.body.loginUserId as string) : '';
    const profileDetails: IUser | null = await userService.findProfileDetails(userId);
    const apiRespose: ApiResponse<{ profileDetails: IUser | null }> = new ApiResponse<{ profileDetails: IUser | null }>();
    apiRespose.message = 'Success!';
    apiRespose.data = { profileDetails: profileDetails };
    apiRespose.statusCode = 200;
    res.json(apiRespose);
  } catch (e) {
    next(e);
  }
};

/**
 * Get Profile Details from admin
 * @param { Request } req
 * @param { Response } res
 * @param { NextFunction } next
 */

const getProfileDetailsAdmin = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId: string = req.params.id ? (req.params.id as string) : '';
    const profileDetails: IUser | null = await userService.findProfileDetails(userId);
    const apiRespose: ApiResponse<{ profileDetails: IUser | null }> = new ApiResponse<{ profileDetails: IUser | null }>();
    apiRespose.message = 'Success!';
    apiRespose.data = { profileDetails: profileDetails };
    apiRespose.statusCode = 200;
    res.json(apiRespose);
  } catch (e) {
    next(e);
  }
};

/**
 * Update user profile
 * @param { Request } req
 * @param { Response } res
 * @param { NextFunction } next
 */

const updateUserProfile = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const obj: any = req.body;
    const profileDetails: IUser | null = await userService.updateProfileDetails(obj);
    const apiRespose: ApiResponse<{ profileDetails: IUser | null }> = new ApiResponse<{ profileDetails: IUser | null }>();
    apiRespose.message = 'Success!';
    apiRespose.data = { profileDetails: profileDetails };
    apiRespose.statusCode = 200;
    res.json(apiRespose);
  } catch (e) {
    next(e);
  }
};

const updateUserProfileImage = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const obj: any = req.body;
    const profileDetails: IUser | null = await userService.updateProfileImage(obj);
    const apiRespose: ApiResponse<{ profileDetails: IUser | null }> = new ApiResponse<{ profileDetails: IUser | null }>();
    apiRespose.message = 'Success!';
    apiRespose.data = { profileDetails: profileDetails };
    apiRespose.statusCode = 200;
    res.json(apiRespose);
  } catch (e) {
    next(e);
  }
};

const updateSubscriptionAmount = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const obj: any = req.body;
    const profileDetails: IUser | null = await userService.updateSubscriptionAmount(obj);
    const apiRespose: ApiResponse<{ profileDetails: IUser | null }> = new ApiResponse<{ profileDetails: IUser | null }>();
    apiRespose.message = 'Success!';
    apiRespose.data = { profileDetails: profileDetails };
    apiRespose.statusCode = 200;
    res.json(apiRespose);
  } catch (e) {
    next(e);
  }
};

const getReferredList = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const pageNumber: string = req.query.pageNumber ? (req.query.pageNumber as string) : '';
    const pageSize: string = req.query.pageSize ? (req.query.pageSize as string) : '';
    const userId = req.body.loginUserId;

    const profiles = await userService.getReferralList(pageNumber, pageSize, userId);
    const apiRespose: ApiResponse<{ profiles: IUser[]; hasNext: boolean }> = new ApiResponse<{ profiles: IUser[]; hasNext: boolean }>();
    apiRespose.message = 'Success!';
    apiRespose.data = profiles;
    apiRespose.statusCode = 200;
    res.json(apiRespose);
  } catch (e) {
    next(e);
  }
};


export default {
  getProfiles,
  getProfileDetails,
  getProfileDetailsAdmin,
  updateUserProfile,
  updateUserProfileImage,
  updateSubscriptionAmount,
  getReferredList
};

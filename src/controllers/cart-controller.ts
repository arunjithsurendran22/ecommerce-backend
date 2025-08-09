import { Request, Response, NextFunction } from "express";
import ApiResponse from "../utils/api-response";
import cartService from "../services/cart-service";
import { ICart } from "../models/cart/cart-model";

/**
 * Add to cart
 */
const addToCart = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId: string = req.body.loginUserId;
    const productId: string = req.body.productId;
    const cartQuantity: number = Number(req.body.cartQuantity ?? 1);

    const cartData: ICart | null = await cartService.addToCart(userId, productId, cartQuantity);

    const apiResponse: ApiResponse<{ cartData: ICart | null }> = new ApiResponse();
    apiResponse.message = "Success. Cart updated!";
    apiResponse.data = { cartData };
    apiResponse.statusCode = 200;

    res.json(apiResponse);
  } catch (error) {
    next(error);
  }
};

/**
 * Remove from cart
 */
const removeFromCart = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId: string = req.body.loginUserId;
    const productId: string = req.body.productId;

    const cartData: ICart | null = await cartService.removeFromCart(userId, productId);

    const apiResponse: ApiResponse<{ cartData: ICart | null }> = new ApiResponse();
    apiResponse.message = "Success. Item removed from cart!";
    apiResponse.data = { cartData };
    apiResponse.statusCode = 200;

    res.json(apiResponse);
  } catch (error) {
    next(error);
  }
};

/**
 * Clear cart
 */
const clearCart = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId: string = req.body.loginUserId;

    const cartData: ICart | null = await cartService.clearCart(userId);

    const apiResponse: ApiResponse<{ cartData: ICart | null }> = new ApiResponse();
    apiResponse.message = "Success. Your cart is empty!";
    apiResponse.data = { cartData };
    apiResponse.statusCode = 200;

    res.json(apiResponse);
  } catch (error) {
    next(error);
  }
};

/**
 * Get cart items
 */
const getCartItems = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId = req.body.loginUserId;

    const cartData = await cartService.getCartItems(userId);

    const apiResponse: ApiResponse<{ cartData: any }> = new ApiResponse();
    apiResponse.message = "Success!";
    apiResponse.data = { cartData };
    apiResponse.statusCode = 200;

    res.json(apiResponse);
  } catch (error) {
    next(error);
  }
};

/**
 * Get cart total
 */
const getCartTotal = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId = req.body.loginUserId;

    const cartTotal = await cartService.getCartTotal(userId);

    const apiResponse: ApiResponse<any> = new ApiResponse();
    apiResponse.message = "Success!";
    apiResponse.data = { cartTotal };
    apiResponse.statusCode = 200;

    res.json(apiResponse);
  } catch (error) {
    next(error);
  }
};

export default {
  addToCart,
  removeFromCart,
  clearCart,
  getCartItems,
  getCartTotal,
};

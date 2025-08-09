import ERROR from "../middlewares/web_server/http-error";
import { ICart } from "../models/cart/cart-model";
import cartRepository from "../repositories/cart-repository";
import PRODUCT from "../models/product/product";

const addToCart = async (
  userId: string,
  productId: string,
  cartQuantity: number
): Promise<ICart | null> => {
  if (!userId) throw new ERROR.AutherizationError("Unauthorized");
  if (!productId) throw new ERROR.BadRequestError("Product id required!");
  if (!Number.isFinite(cartQuantity) || cartQuantity <= 0) {
    throw new ERROR.BadRequestError("Cart quantity must be > 0");
  }

  // make sure product exists and is live
  const product = await PRODUCT.findOne({ _id: productId, documentStatus: true }).lean();
  if (!product) throw new ERROR.NotFoundError("Product not found");

  return cartRepository.addOrUpdateItem(userId, productId, cartQuantity);
};

const removeFromCart = async (userId: string, productId: string): Promise<ICart | null> => {
  if (!userId) throw new ERROR.AutherizationError("Unauthorized");
  if (!productId) throw new ERROR.BadRequestError("Product id required!");
  return cartRepository.removeFromCart(userId, productId);
};

const clearCart = async (userId: string): Promise<ICart | null> => {
  if (!userId) throw new ERROR.AutherizationError("Unauthorized");
  return cartRepository.clearCart(userId);
};

const getCartItems = async (userId: string) => {
  if (!userId) throw new ERROR.AutherizationError("Unauthorized");
  return cartRepository.getCartItems(userId);
};

const getCartTotal = async (userId: string) => {
  if (!userId) throw new ERROR.AutherizationError("Unauthorized");
  return cartRepository.getCartTotal(userId);
};

const getCartDetails = async (cartId: string) => {
  return cartRepository.getCartById(cartId);
};

export default {
  addToCart,
  removeFromCart,
  clearCart,
  getCartItems,
  getCartTotal,
  getCartDetails,
};

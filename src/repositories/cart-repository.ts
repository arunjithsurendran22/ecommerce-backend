import { Types } from "mongoose";
import CART from "../models/cart/cart";
import ERROR from "../middlewares/web_server/http-error";
import { ICart } from "../models/cart/cart-model";

const addOrUpdateItem = async (
  userId: string,
  productId: string,
  cartQuantity: number
): Promise<ICart> => {
  if (!Types.ObjectId.isValid(userId)) throw new ERROR.BadRequestError("Invalid userId");
  if (!Types.ObjectId.isValid(productId)) throw new ERROR.BadRequestError("Invalid productId");
  if (!Number.isFinite(cartQuantity) || cartQuantity < 1) {
    throw new ERROR.BadRequestError("cartQuantity must be a positive number");
  }

  const userObjId = new Types.ObjectId(userId);
  const productObjId = new Types.ObjectId(productId);

  let cart = await CART.findOne({ user: userObjId, documentStatus: true });
  if (!cart) {
    return await CART.create({
      documentStatus: true,
      user: userObjId,
      items: [{ product: productObjId, cartQuantity }],
      itemCount: 1,
      createdUser: userObjId,
      updatedUser: userObjId,
    });
  }

  const idx = cart.items.findIndex((i) => i.product.toString() === productObjId.toString());

  if (idx === -1) {
    // new product → push
    cart.items.push({ product: productObjId, cartQuantity });
  } else {
    // existing product → increment qty
    cart.items[idx].cartQuantity += cartQuantity;
  }

  cart.itemCount = cart.items.length;
  cart.updatedUser = userObjId;

  return await cart.save();
};



const removeFromCart = async (userId: string, productId: string): Promise<ICart | null> => {
  const userObjId = new Types.ObjectId(userId);
  const productObjId = new Types.ObjectId(productId);

  const cart = await CART.findOne({ user: userObjId, documentStatus: true });
  if (!cart) throw new ERROR.NotFoundError("Failed to remove. Your cart is empty!");

  cart.items = cart.items.filter((i) => i.product.toString() !== productObjId.toString());
  cart.itemCount = cart.items.length;
  cart.updatedUser = userObjId;

  return cart.save();
};

const clearCart = async (userId: string): Promise<ICart | null> => {
  const userObjId = new Types.ObjectId(userId);

  const cart = await CART.findOne({ user: userObjId, documentStatus: true });
  if (!cart) throw new ERROR.NotFoundError("Failed. Your cart is already empty!");

  cart.items = [];
  cart.itemCount = 0;
  cart.updatedUser = userObjId;

  return cart.save();
};

const getCartItems = async (userId: string) => {
  const userObjId = new Types.ObjectId(userId);

  return CART.findOne(
    { user: userObjId, documentStatus: true },
    "_id user items itemCount createdAt updatedAt"
  )
    .populate(
      "items.product",
      "_id name description category images mrp sellingPrice discountPercentage rating ratingCount reviewCount"
    )
    .lean();
};

const getCartTotal = async (userId: string) => {
  const cart = await getCartItems(userId);
  let subTotal = 0;

  if (cart?.items?.length) {
    for (const item of cart.items as any[]) {
      const p = item.product;
      const price = p?.sellingPrice ?? 0;
      subTotal += price * item.cartQuantity;
    }
  }

  // keep it basic: total == subtotal (no coupons/coins/taxes here)
  return { subTotal, total: subTotal };
};

const getCartById = async (cartId: string) => {
  const id = new Types.ObjectId(cartId);
  return CART.findOne({ _id: id }, "_id user items itemCount createdAt updatedAt")
    .populate(
      "items.product",
      "_id name description category images mrp sellingPrice discountPercentage rating ratingCount reviewCount"
    )
    .lean();
};

// optional utility if you need subtotal by cart id
const getCartSubTotalById = async (cartId: string) => {
  const cart = await getCartById(cartId);
  let subTotal = 0;
  if (cart?.items?.length) {
    for (const item of cart.items as any[]) {
      const p = item.product;
      const price = p?.sellingPrice ?? 0;
      subTotal += price * item.cartQuantity;
    }
  }
  return { subTotal };
};

export default {
  addOrUpdateItem,
  removeFromCart,
  clearCart,
  getCartItems,
  getCartTotal,
  getCartById,
  getCartSubTotalById,
};

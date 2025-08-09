import { Router } from 'express';
import cartController from '../../../controllers/cart-controller'; // <-- default export
import { verifyUser } from '../../../middlewares/auth/verify-user';

const cartRouter = (router: Router) => {
  router.post('/cart/add', verifyUser, cartController.addToCart);
  router.put('/cart/remove', verifyUser, cartController.removeFromCart);
  router.post('/cart/clear', verifyUser, cartController.clearCart);
  router.get('/cart/items', verifyUser, cartController.getCartItems);
  router.get('/cart/total', verifyUser, cartController.getCartTotal);

  return router;
};

export default cartRouter;

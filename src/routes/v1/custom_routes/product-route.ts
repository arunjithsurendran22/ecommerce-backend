import { Router } from 'express';
import { productController } from '../../../controllers';
import { verifyAdmin } from '../../../middlewares/auth/verify-admin';

const productRouter = (router: Router) => {
  // Admin routes
  router.post('/create-product', verifyAdmin, productController.addProduct);
  router.get('/customer/get-products', productController.getProductsForUser);
  router.get('/customer/get-flash-sale', productController.getProductsForUser);
  router.get('/customer/get-recommended', productController.getProductsForUser);
  router.get('/customer/get-deals', productController.getProductsForUser);
  router.get('/customer/get-similar-products/:productId', productController.getProductsForUser);

  return router;
};

export default productRouter;

import { Router } from 'express';
import { bannerController } from '../../../controllers';
// import { verifyUser } from '../../../middlewares/auth/verify-user';
import { verifyAdmin } from '../../../middlewares/auth/verify-admin';

const bannerRouter = (router: Router) => {
  //admin routes
  router.route('/create').post(verifyAdmin, bannerController.addBanner);
  router.route('/update').put(verifyAdmin, bannerController.updateBanner);
  router.route('/delete').delete(verifyAdmin, bannerController.deleteBanner);
  router.route('/list').get(verifyAdmin, bannerController.getAllBanners);
  router.route('/list-single').get(verifyAdmin, bannerController.getBannerDetails);

  //customer routes
  router.route('/get-banners').get(bannerController.listBannerWebApp);
  router.route('/get-mobile-banners').get(bannerController.listBannerMobile)

  return router;
};

export default bannerRouter;
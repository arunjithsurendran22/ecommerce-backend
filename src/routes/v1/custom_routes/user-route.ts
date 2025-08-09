import { Router } from 'express';
import { userController } from '../../../controllers';
import { verifyUser } from '../../../middlewares/auth/verify-user';
import { verifyAdmin } from '../../../middlewares/auth/verify-admin';

const userRouter = (router: Router) => {
  //admin routes
  router.route('/get-user-profiles').get(verifyAdmin, userController.getProfiles);
  router.route('/get-user-profile/:id').get(verifyAdmin, userController.getProfileDetailsAdmin);

  //user routes
  router.route('/get-profile-details').get(verifyUser, userController.getProfileDetails);
  router.route('/update-profile').put(verifyUser, userController.updateUserProfile);
  router.route('/update-profile-image').put(verifyUser, userController.updateUserProfileImage);
  router.route('/update-subscription-amount').put(verifyUser, userController.updateSubscriptionAmount);
  router.route('/get-referral-list').get(verifyUser, userController.getReferredList);


  return router;
};

export default userRouter;

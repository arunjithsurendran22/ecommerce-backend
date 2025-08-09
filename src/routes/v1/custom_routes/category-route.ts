import { Router } from 'express';
import { categoryController } from '../../../controllers';
import { verifyAdmin } from '../../../middlewares/auth/verify-admin';
// import { verifyAdmin } from '../../../middlewares/auth/verify-admin';
const router = Router()

// Admin routes
router.post("/create", verifyAdmin, categoryController.addCategory)
router.put("/update", verifyAdmin, categoryController.updateCategory)
router.delete("/delete", verifyAdmin, categoryController.deleteCategory)
router.get("/customer/get-categories", categoryController.getCategoryForUser)
router.get("/customer/get-popular", categoryController.getCategoryForUser)


export default router;
import { Router } from "express";
import * as userController from "../controllers/userController";
import { uploadSingleImage } from "../middlewares/uploadMiddleware";

const router = Router();

router.get("/", userController.getUsers);
router.post("/", userController.createUser);
router.put("/update/:id", userController.updateUser);
router.delete("/delete/:id", userController.deleteUser);
router.patch("/upload/image/:id", uploadSingleImage, userController.uploadUserImage);

export default router;

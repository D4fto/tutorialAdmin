import { Router } from "express";
import { uploadSingleImage, uploadSingleVideo } from "../middlewares/uploadMiddleware";
import * as upload from "../controllers/uploadController";

const router = Router();

router.post("/image", uploadSingleImage, upload.uploadImageHandler);
router.post("/video", uploadSingleVideo, upload.uploadVideoHandler);

export default router;

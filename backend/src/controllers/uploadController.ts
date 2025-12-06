import * as uploadService from "../services/s3Service";
import { Request, Response, NextFunction } from "express";
import { uploadPaths } from "../config/uploadPaths";

export async function uploadImageHandler(
	req: Request,
	res: Response,
	next: NextFunction,
) {
	console.log(req.file);
	console.log(req.body);
	if (!req.file) {
		return res.status(400).send("No file uploaded.");
	}

	const file = req.file;
	try {
		await uploadService.uploadFileToS3(
			file.originalname,
			file.buffer,
			file.mimetype,
      uploadPaths.images,
		);
		res.status(200).send("File uploaded successfully.");
	} catch (error) {
		next(error);
	}
}

export async function uploadVideoHandler(
	req: Request,
	res: Response,
	next: NextFunction,
) {
	if (!req.file) {
		return res.status(400).send("No file uploaded.");
	}

	const file = req.file;
	try {
		await uploadService.uploadFileToS3(
			file.originalname,
			file.buffer,
			file.mimetype,
      uploadPaths.videos,
		);
		res.status(200).send("File uploaded successfully.");
	} catch (error) {
		next(error);
	}
}
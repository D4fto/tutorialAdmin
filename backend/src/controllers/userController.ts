import { Request, Response, NextFunction } from "express";
import * as userService from "../services/userService";
import * as userImageService from "../services/userImageService";

export async function getUsers(
	req: Request,
	res: Response,
	next: NextFunction,
) {
	try {
		const users = await userService.getAllUsers();
		const images = await userImageService.getPresignedsUrlsFromIds(users.map(user => user.id))
		res.status(200).send({users: users, images: images});
	} catch (error) {
		next(error);
	}
}

export async function createUser(
	req: Request,
	res: Response,
	next: NextFunction,
) {
	try {
		const user = await userService.createUser(req.body);
		res.status(201).send(user);
	} catch (error) {
		next(error);
	}
}

export async function updateUser(
	req: Request,
	res: Response,
	next: NextFunction,
) {
	const id = req.params.id;
	try {
		const user = await userService.updateUser(id, req.body);
		res.status(200).send(user);
	} catch (error) {
		next(error);
	}
}

export async function deleteUser(
	req: Request,
	res: Response,
	next: NextFunction,
) {
	const id = req.params.id;
	try {
		const user = await userService.deleteUser(id);
		res.status(200).send(user);
	} catch (error) {
		next(error);
	}
}

export async function uploadUserImage(
	req: Request,
	res: Response,
	next: NextFunction,
) {
	const userId = req.params.id;
	if (!req.file) {
		return res.status(400).send("No file uploaded.");
	}

	const file = req.file;
	try {
		const updatedUser = await userImageService.uploadUserImage(userId, file);
		res.status(200).send(updatedUser);
	} catch (error) {
		next(error);
	}
}



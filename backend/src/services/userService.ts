import prisma from "../config/database";
import { userInput } from "../models/userModel";

export async function getAllUsers() {
	return await prisma.user.findMany({
		orderBy: {
			name: "asc",
		},
	});
}

export async function createUser(data: userInput) {
	return await prisma.user.create({ data });
}

export async function updateUser(id: string, data: userInput) {
	return await prisma.user.update({
		where: {
			id: id,
		},
		data: data,
	});
}

export async function deleteUser(id: string) {
	return await prisma.user.delete({
		where: {
			id: id,
		},
	});
}

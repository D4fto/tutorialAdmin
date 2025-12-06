import { api } from "./http";

interface userInput {
	name?: string;
	image?: File;
	age?: number;
}

export const getUsers = async () => {
	const response = await api.get("/user");
	return response.data;
};

export const createUser = async (userData: userInput) => {
	const file = userData.image;
	delete userData.image;
	const response = await api.post("/user", userData);
	if(file && file.size !== 0){
		const formData = new FormData();
		formData.append("file", file);
		const responseImg = await api.patch(`/user/upload/image/${response.data.id}`, formData)
		return responseImg.data;
	}
	return response.data;
};

export const updateUser = async (userId: string, userData: userInput) => {
	const file = userData.image;
	delete userData.image;
	const response = await api.put(`/user/update/${userId}`, userData);
	if(file){
		const formData = new FormData();
		formData.append("file", file);
		const responseImg = await api.patch(`/user/upload/image/${response.data.id}`, formData)

		return responseImg.data;
	}
	return response.data;
};

export const deleteUser = async (userId: string) => {
	const response = await api.delete(`/user/delete/${userId}`);
	return response.data;
};

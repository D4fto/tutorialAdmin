import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getUsers, createUser, updateUser, deleteUser } from "../api/userApi";
import { toast } from "react-hot-toast";

export function useUsers() {
	return useQuery({
		queryKey: ["users"],
		queryFn: getUsers,
	});
}

export function useCreateUser() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: createUser,
		onSuccess: () => {
			toast.success("User created successfully");
			queryClient.invalidateQueries({ queryKey: ["users"] });
		},
		onError: (error: any) => {
			toast.error(`Error creating user: ${error.message}`);
		},
	});
}

export function useUpdateUser() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({ id, data }: { id: string; data: any }) =>
			updateUser(id, data),
		onSuccess: () => {
			toast.success("User updated successfully");
			queryClient.invalidateQueries({ queryKey: ["users"] });
		},
		onError: (error: any) => {
			toast.error(`Error updating user: ${error.message}`);
		},
	});
}

export function useDeleteUser() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (id: string) => deleteUser(id),
		onSuccess: () => {
			toast.success("User deleted successfully");
			queryClient.invalidateQueries({ queryKey: ["users"] });
		},
		onError: (error: any) => {
			toast.error(`Error deleting user: ${error.message}`);
		},
	});
}

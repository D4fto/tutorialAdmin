import { createContext, useContext, useEffect, useState } from "react";
import { useUsers } from "../hooks/useUsers";
import type { User } from "../types/user";

type FormState = "create" | "edit" | "toClear";

export const UsersContext = createContext<any>(null);

export function UsersProvider({ children }: { children: React.ReactNode }) {
	const userQuery = useUsers();
	const [formState, setFormState] = useState<FormState>("create");
	const [selectedUser, setSelectedUser] = useState<User | null>(null);

	return (
		<UsersContext.Provider
			value={{
				userQuery,
				formState,
				setFormState,
				selectedUser,
				setSelectedUser,
			}}
		>
			{children}
		</UsersContext.Provider>
	);
}

export function useUsersContext() {
	const context = useContext(UsersContext);
	if (!context)
		throw new Error("useUsersContext must be used within a UsersProvider");
	return context;
}

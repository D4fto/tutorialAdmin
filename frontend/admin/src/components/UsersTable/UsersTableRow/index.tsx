import styles from "./UsersTableRow.module.css";
import type { User } from "../../../types/user";
import { useDeleteUser } from "../../../hooks/useUsers";
import { useUsersContext } from "../../../contexts/UsersContext";

export function UsersTableRow({ user, images }: { user: User, images: { [key: string]: string } }) {
	const deleteUserMutation = useDeleteUser();
	const { setFormState, setSelectedUser, formState, selectedUser } = useUsersContext();

	function handleEditButton() {
		setFormState("edit");
		const temporaryUser: User = {
			id: user.id,
			name: user.name,
			image: images[user.id],
			age: user.age,
		};
		setSelectedUser(temporaryUser);
	}

	return (
		<tr key={user.id}>
			<td>{user.name}</td>
			<td>{user.age}</td>
			<td><img className={styles.userImg} src={images[user.id]} alt="Image User" /></td>
			<td>
				<button
					onClick={() => deleteUserMutation.mutate(user.id)}
					disabled={deleteUserMutation.isPending}
				>
					{deleteUserMutation.isPending ? "Deleting..." : "Delete"}
				</button>
				<button
					onClick={handleEditButton}
					disabled={deleteUserMutation.isPending}
				>
					{ formState == "edit" && selectedUser.id == user.id ? "Editing..." : "Edit"}
				</button>
			</td>
		</tr>
	);
}

import styles from "./UsersTable.module.css";
import { UsersTableRow } from "./UsersTableRow";
import type { User } from "../../types/user";
import { useUsersContext } from "../../contexts/UsersContext";
import { RefreshButton } from "../RefreshButton";

export function UsersTable() {
	const { userQuery } = useUsersContext();

	if (userQuery.isLoading) {
		return <div>Loading...</div>;
	}

	if (userQuery.error) {
		return (
			<div>
				Error loading users{" "}
				<RefreshButton
					refetch={userQuery.refetch}
					isFetching={userQuery.isFetching}
					text="Try again"
				/>
			</div>
		);
	}

	return (
		<div>
			<RefreshButton
				refetch={userQuery.refetch}
				isFetching={userQuery.isFetching}
			/>
			<table>
				<thead>
					<tr>
						<th>Name</th>
						<th>Age</th>
						<th>image</th>
						<th>Actions</th>
					</tr>
				</thead>
				<tbody>
					{userQuery.data.users?.map((user: User) => (
						<UsersTableRow key={user.id} user={user} images={userQuery.data.images}/>
					))}
				</tbody>
			</table>
		</div>
	);
}

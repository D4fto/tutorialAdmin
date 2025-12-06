import styles from "./Users.module.css";
import { UsersTable, UsersForm } from "../../components";
import { UsersProvider } from "../../contexts/UsersContext";

export function UsersPage() {
	return (
		<UsersProvider>
			<div>
				<h1>Admin Users Page</h1>
				<UsersTable />
				<UsersForm />
			</div>
		</UsersProvider>
	);
}

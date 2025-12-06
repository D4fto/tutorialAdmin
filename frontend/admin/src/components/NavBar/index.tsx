import styles from "./NavBar.module.css";
import { Link } from "react-router-dom";

export function NavBar() {
	return (
		<div>
			<Link to={"/"}>Home</Link>
			<Link to={"/users"}>Users</Link>
		</div>
	);
}

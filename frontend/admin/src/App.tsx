import { NavBar } from "./components";
import { Routes, Route } from "react-router-dom";
import { UsersPage } from "./pages/Users";
import { IndexPage } from "./pages";
import { Toaster } from "react-hot-toast";

function App() {
	return (
		<>
			<NavBar />

			<Routes>
				<Route path="/" element={<IndexPage />} />
				<Route path="/users" element={<UsersPage />} />
			</Routes>

			<Toaster position="top-right" />
		</>
	);
}

export default App;

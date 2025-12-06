import express from "express";
import cors from "cors";
import userRouter from "./routes/user.routes";
import { errorHandler } from "./middlewares/errorHandler";
import uploadRouter from "./routes/upload.routes";

const app = express();

app.use(
	cors({
		origin: "http://localhost:5173",
		methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
		allowedHeaders: ["Content-Type", "Authorization"],
	}),
);
app.use(express.json());

app.use("/user", userRouter);
app.use("/upload", uploadRouter);

app.use(errorHandler);

export default app;

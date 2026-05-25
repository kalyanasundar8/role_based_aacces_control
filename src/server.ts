import express from "express";
import dotenv from "dotenv";
import userRouter from "./modules/user/user.routes.js";
dotenv.config();
import { ConnectDb } from "./config/db.connection.js";
import clientRouter from "./modules/clients/client.routes.js";
const PORT = process.env.PORT || 3001;

const app = express();

console.log(process.env.MONGO_URI);

app.use(express.json());
ConnectDb();

app.use("/api/user", userRouter);
app.use("/api/client", clientRouter);

app.listen(PORT, () => {
  console.log(`Server listening port: ${PORT}`);
});

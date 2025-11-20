import express from "express"
import { config } from "dotenv"
config();

import { connectDB } from "./config/db.js";
import productRouter from "./router/product.routes.js";
import errorHandle from "./utils/error-handle.js";
const app = express();
const PORT = +process.env.PORT;

app.use(express.json());
await connectDB()
app.use("/products", productRouter);

// app.use(errorHandle)
app.listen(PORT, () => console.log('server satarted on port ', PORT));
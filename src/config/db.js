import { config } from "dotenv";
import { connect } from "mongoose";
config();

export async function connectDB() {
    try {
        await connect(String(process.env.MONGO_URI));
        console.log("connected ");
    } catch (error) {
        console.error(`Error on ${error}`)
    }
}
import { Schema, model } from "mongoose";

const productSchema = new Schema({
    name: { type: String, required: true },
    price: { type: Number },
    stock: { type: Number },
}, {
    versionKey: false,
    timestamps: true
});

export default model("Product", productSchema);
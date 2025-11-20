import Product from "../models/product.js";
import { successRes } from "../utils/success-response.js";
import asyncHandler from "../utils/async-handler.js"
import { ApiError } from "../utils/custom-error.js";
class ProductController {
    create = asyncHandler(async (req, res) => {
        const newProduct = await Product.create(req.body);
        return successRes(res, newProduct, 201)
    })

    findAll = asyncHandler(async (req, res) => {
        const newProduct = await Product.find();
        return successRes(res, newProduct);
    })

    findById = asyncHandler(async (req, res) => {
        const newProduct = await Product.findById(req.params.id);
        if (newProduct) {
            throw new ApiError(404, "not fount ID")
        }
        return successRes(res, newProduct)
    })

    update = asyncHandler(async (req, res) => {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true })
        if (product) {
            throw new ApiError(404, "not fount ID")
        }
        return successRes(res, product)
    })

    delete = asyncHandler(async (req, res) => {
        const products = await Product.findByIdAndDelete(req.params.id);
        if (products) {
            throw new ApiError(404, "not fount ID")
        }
        return successRes(res, products)
    })
}

export default new ProductController();
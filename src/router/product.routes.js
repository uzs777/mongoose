import { Router } from "express";
import pController from "../controller/products.controller.js";

const router = Router();

router
    .post("/", pController.create)
    .get("/", pController.findAll)
    .get("/:id", pController.findById)
    .put("/:id", pController.update)
    .delete("/:id", pController.delete)

export default router
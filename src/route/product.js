import express from 'express';

import { getProductById, getAllProducts, createProduct, updateProduct, deleteProduct } from '../controller/product.controller.js';

const route = express.Router();

route.get("/", getAllProducts)
route.get("/:id", getProductById)
route.post("/", createProduct)
route.put("/:id", updateProduct)
route.delete("/:id", deleteProduct);

export default route;
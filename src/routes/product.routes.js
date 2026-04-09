const express = require("express");
const router = express.Router();
const controller = require("../controllers/product.controller");

// Search
router.get("/products", controller.searchProducts);

// Detail
router.get("/products/:id", controller.getProduct);

// Admin CRUD
router.post("/admin/products", controller.createProduct);
router.put("/admin/products/:id", controller.updateProduct);
router.delete("/admin/products/:id", controller.deleteProduct);
router.get("/admin/products", controller.getAllProducts);

module.exports = router;
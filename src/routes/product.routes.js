const express = require("express");
const router = express.Router();
const controller = require("../controllers/product.controller");

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Search products
 *     parameters:
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/products", controller.searchProducts);

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Get product detail
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product detail
 */
router.get("/products/:id", controller.getProduct);

/**
 * @swagger
 * /api/admin/products:
 *   post:
 *     summary: Create product
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               sku:
 *                 type: string
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *               availability:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Product created
 */
router.post("/admin/products", controller.createProduct);

router.put("/admin/products/:id", controller.updateProduct);
router.delete("/admin/products/:id", controller.deleteProduct);
router.get("/admin/products", controller.getAllProducts);

module.exports = router;
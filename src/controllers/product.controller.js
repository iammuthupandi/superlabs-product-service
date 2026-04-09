const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Search API
exports.searchProducts = async (req, res) => {
  const { q = "", page = 1, limit = 10 } = req.query;

  const products = await prisma.product.findMany({
    where: {
      name: {
        contains: q,
        mode: "insensitive"
      }
    },
    skip: (page - 1) * limit,
    take: Number(limit)
  });

  res.json(products);
};

// Product Detail
exports.getProduct = async (req, res) => {
  const product = await prisma.product.findUnique({
    where: { id: req.params.id },
    include: { reviews: true }
  });

  res.json(product);
};

// Create
exports.createProduct = async (req, res) => {

  const data = req.body;

  const product = await prisma.product.create({
    data
  });
  
  res.json(product);
};

// Update
exports.updateProduct = async (req, res) => {
  const product = await prisma.product.update({
    where: { id: req.params.id },
    data: req.body
  });

  res.json(product);
};

// Delete
exports.deleteProduct = async (req, res) => {
  await prisma.product.delete({
    where: { id: req.params.id }
  });

  res.json({ message: "Deleted" });
};

// Get All
exports.getAllProducts = async (req, res) => {
  const products = await prisma.product.findMany();
  res.json(products);
};
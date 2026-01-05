/*
Yail Salem
Leon Mavrin
50/1*/
const express = require("express");
const router = express.Router();
const data = require("../data.js");

// Middleware for check if a product that is being added has a price (different than 0) and the the stock is positive
const validator = (req, res, next) => {
  const product = req.body;

  // Checking if an item already exists with the same id
  const prod = data.products.find((prod) => prod.id === Number(product.id));

  if (product.price < 0 || product.stock < 0 || prod)
    res.status(400).json({ message: "Invalid data entered" });
  else {
    next();
  }
};

router.post("/", validator);
router.put("/", validator);

// Middleware for validating products added using post
router.post("/", (req, res, next) => {
  const prodData = req.body;

  // Checking if the id added by the user already exists
  const prodIndexInArr = data.products.findIndex((product) => {
    product.id === prodData.id;
  });

  if (prodIndexInArr !== -1) {
    res.status(400).json({ message: "Product already exists" });
  }
  if (!prodData.name && !prodData.price)
    res.status(400).json({ message: "Product must contain a name and price" });

  next();
});

// GET /api/products
// Return a list of all the products
router.get("/", (req, res) => {
  res.json({ products: data.products });
});

// GET /api/products/:id
// Return a certain product using it's id
router.get("/:id", (req, res) => {
  const { id } = req.params;

  const requestedProduct = data.products.find(
    (product) => product.id === Number(id)
  );

  if (requestedProduct) {
    res.json(requestedProduct);
  } else {
    res.status(404).json({ message: `Product with ID: ${id} was not found` });
  }
});

// POST /api/products
// Adding a product using the information provided by the user
router.post("/", (req, res) => {
  const prodData = req.body;

  data.products.push(prodData);
  res.status(200).json({ message: `Product added` });
});

// PUT /api/products/:id
// Updating a product with the information provided by the user
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const prodData = req.body;

  const prodIndex = data.products.findIndex((product) => product.id == id);

  if (prodIndex !== -1) {
    data.products[prodIndex] = prodData;
    res.status(200).json({ message: "Product updated successfully" });
  } else {
    res.status(404).json({ message: "Product not found" });
  }
});

// DELETE /api/products/:id
// Deletes a product using the id provided by the user
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const index = data.products.findIndex((product) => product.id === Number(id));

  if (index !== -1) {
    data.products.splice(index, 1);
    res.json({ message: "Product deleted" });
  } else {
    res.status(404).json({ message: "Product not found" });
  }
});

module.exports = router;

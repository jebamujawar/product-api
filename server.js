const express = require("express");
const Product = require("./product");
require("./database");

const app = express();
app.use(express.json());

// CREATE PRODUCT 
app.post("/add", async (req, res) => {
  const product = new Product(req.body);
  const result = await product.save();
  res.send(result);
});

//READ ALL PRODUCTS 
app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.send(products);
});

// READ ONE PRODUCT
app.get("/product/:id", async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.send(product);
});

// UPDATE PRODUCT
app.put("/update/:id", async (req, res) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.send(product);
});

// DELETE PRODUCT 
app.delete("/delete/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.send({ message: "Product Deleted" });
});

//Run Server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});

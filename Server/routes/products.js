
const express = require("express");
const router = express.Router();

const ProductModel = require("../databases/productsDb");

// Test route
router.get("/", (req, res) => {
  res.send("Products route working");
});

// Get all products

router.post("/product-search", async (req, res) => {
  const { product_name } = req.body;

  try {
    const productsData = await ProductModel.find({
      Product_Name: {
        $regex: product_name,
        $options: "i"
      }
    });

    res.status(200).json({
      success: true,
      count: productsData.length,
      products: productsData
    });

  } catch (error) {
    console.error("Error fetching products:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong..."
    });
  }
});

module.exports = router;

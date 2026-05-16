const router = require("express").Router();
const Product = require("../models/Product");

// ✅ ONLY ONE GET ROUTE
// ✅ ONLY ONE GET ROUTE (FINAL)
// ✅ GET SINGLE PRODUCT (DETAIL PAGE)
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const products = await Product.find();

    console.log("✅ Products fetched:", products);

    res.status(200).json(products);  // ✅ always array
  } catch (err) {
    console.error("❌ ERROR:", err.message);

    res.status(500).json({
      message: "Server error",
      error: err.message
    });
  }
});
// ✅ CREATE PRODUCT
router.post("/", async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json(err);
  }
});

// ✅ UPDATE PRODUCT
router.put("/:id", async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json(err);
  }
});

// ✅ DELETE PRODUCT
router.delete("/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;

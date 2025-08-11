const express = require("express");
const { getProducts, postProduct, getSingleProduct, updateProducts, deleteProduct } = require("../controllers/product.controller");
const router = express.Router();

router.get('/', getProducts);
router.post('/', postProduct);
router.get("/:id", getSingleProduct);
router.put("/:id", updateProducts);
router.delete("/:id", deleteProduct);


module.exports = router;


let router = require("express").Router();
let productcontroler = require("../controllers/product.controller");
router.get("/products", productcontroler.getfinalproducts);
router.post("/products", productcontroler.storeallproducts);

module.exports = router;

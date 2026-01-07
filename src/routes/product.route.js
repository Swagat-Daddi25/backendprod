let router = require("express").Router();
let productcontroler = require("../controllers/product.controller");
router.get("/products", productcontroler.getfinalproducts);
router.post("/products", productcontroler.storeallproducts);
router.delete("/products/:id", productcontroler.deletepro);
router.put("/products/:id", productcontroler.updatepro);
module.exports = router;

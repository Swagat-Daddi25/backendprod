let productservices = require("../services/product.service");
const getfinalproducts = (req, res) => {
  let finalproducts = productservices.getallproducts();
  res.status(200).json(finalproducts);
};

const storeallproducts = async (req, res) => {
  await productservices.createallproducts(req.body);
  res.status(201).json({ msg: "products stored successfully" });
};
module.exports = { getfinalproducts, storeallproducts };

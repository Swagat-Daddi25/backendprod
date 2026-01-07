let productservices = require("../services/product.service");
const getfinalproducts = async (req, res) => {
  let finalproducts = await productservices.getallproducts();
  res.status(200).json(finalproducts);
};
// const gettheproduct = async (req, res) => {
// let product = await productservices.getoneproduct();
// res.status(200).json(product);

const storeallproducts = async (req, res) => {
  await productservices.createallproducts(req.body);
  res.status(201).json({ msg: "products stored successfully" });
};

const deletepro = async (req, res) => {
  await productservices.deletetheproduct(req.params.id);
  res.json({ msg: "product is deleted succesfully" });
};

const updatepro = async (req, res) => {
  await productservices.updateproducts(req.params.id, req.body);
  res.status(203).json({ msg: "product is updated successfully" });
};
module.exports = { getfinalproducts, storeallproducts, deletepro, updatepro };

let products = require("../models/product.model");
const fetchproducts = async () => {
  return await products.find();
};

// const findproduct = async (data) => {
//   return await products.findOne(data);
// };

let createproducts = async (payload) => {
  return await products.create(payload);
};

const deleteproducts = async (id) => {
  return await products.findByIdAndDelete(id);
};

const updateproducts = async (id, payload) => {
  return await products.findByIdAndUpdate(id, payload);
};
module.exports = {
  fetchproducts,
  createproducts,
  deleteproducts,
  updateproducts,
  // findproduct,
};

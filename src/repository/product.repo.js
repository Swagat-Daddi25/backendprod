let products = require("../models/product.model");
let fetchproducts = async () => {
  return await products.find();
};
let createproducts = (payload) => {
  return products.create(payload);
};

module.exports = { fetchproducts, createproducts };

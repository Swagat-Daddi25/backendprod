let response = require("../services/status.service");
let serviceStatus = async (req, res) => {
  res.json(response());
};
module.exports = serviceStatus;

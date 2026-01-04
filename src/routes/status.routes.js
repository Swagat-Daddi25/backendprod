// express router
let router = require("express").Router();
let serviceStatus = require("../controllers/status.controller");
router.get("/", serviceStatus);

module.exports = router;

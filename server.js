require("dotenv").config();
let app = require("./app");
let connection = require("./src/config/db.config");

const port = process.env.PORT;

app.listen(port, () => {
  console.log("Server is running on port " + port);
  connection();
});

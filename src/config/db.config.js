// connecting mongoose
// step-1---require package
const mongoose = require("mongoose");

// step-2----establish connection
// pass connection string
async function connection() {
  try {
    await mongoose.connect(process.env.MONGODBURL);
    console.log("db connected");
  } catch (error) {
    console.log("db not connected");
  }
}

module.exports = connection;

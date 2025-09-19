const mongoose = require("mongoose");

function connectDB() {
  mongoose
    .connect(process.env.MONGOdb_URL)
    .then(() => {
      console.log("MongoDB connected successfully");
    })
    .catch((err) => {
      console.log("mongoDB connection error", err);
    });
}
 module.exports = connectDB; 
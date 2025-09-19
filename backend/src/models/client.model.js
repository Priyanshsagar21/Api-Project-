const mongoose = require("mongoose");

const clientSchema = new mongoose.Schema(
  {
    clientName: {
      type: String,
      require: true,
    },
    email: {
      type: String,
      require: true,
      unique: true,
    },
    password: {
      type: String,
    },
  },   
  {
    timestamps: true,
  }
);

const client =mongoose.model("client",clientSchema);



module.exports = client; 

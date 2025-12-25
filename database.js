const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/productDB")
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((error) => {inst
    console.log(error);
  });

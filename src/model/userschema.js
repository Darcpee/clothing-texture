const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema({
  label: String,
  street: String,
  city: String,
  state: String,
  zip: String,
  country: String
});

const measurementSchema = new mongoose.Schema({
  height: String,
  chest: String,
  waist: String,
  hips: String,
  image: String // path to uploaded file
});

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  phone: String,
  password: String,
   isAdmin:{
        type:Boolean,
        default:true,
    },
  addresses: [addressSchema],
  measurements: measurementSchema
},
{timestamps:true}
);

module.exports = mongoose.model("User", userSchema);




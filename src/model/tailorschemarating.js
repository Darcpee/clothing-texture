const mongoose = require("mongoose");
const tailorSchema = new mongoose.Schema({
  orderId: {type: mongoose.Schema.Types.ObjectId, ref: "Order"},
  userId:  {type: mongoose.Schema.Types.ObjectId, ref: "User"},
  name: String,
  rating: Number, // e.g. 4.8
  trusted:{
    type: Boolean,
    default: true
},
 status:{type:String, default:"pending"},
 assignedTailor: { type: mongoose. Schema.Types.ObjectId, ref: "Tailor"}
  

},
{timestamps:true});

module.exports = mongoose.model("Tailor", tailorSchema);
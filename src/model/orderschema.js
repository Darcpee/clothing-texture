const mongoose = require ("mongoose");

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

  attireType: {
    type: String,
    enum: ["Agbada", "Senator", "Kaftan", "Buba & Sokoto", "Iro & Buba"],
    required: true
  },

  material: {
    type: String,
    enum: ["Cotton", "Brocade", "Atiku", "Ankara", "Lace"],
    required: true
  },

  branding: {
    type: String, // e.g., name or logo
    default: null
  },

  measurements: {
    neck:String,
    chest:String,
    sleeve:String,
    formUpload:String // if they upload a form instead of filling fields
  },

  designImage: {type:String}, // sample design image URL or path
  estimatedPrice: Number,
  assignedTailor: { type: mongoose.Schema.Types.ObjectId, ref: "Tailor", default: null },

  tailorQuotes: [
    {
      tailorId: { type: mongoose.Schema.Types.ObjectId, ref: "Tailor" },
      price: Number
    }
  ]
},
 { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);

const mongoose = require("mongoose");

const paymentorderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  customerName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
      quantity: { type: Number, required: true },
      price: { type: Number, required: true }
    }
  ],
  totalAmount: { type: Number, required: true },
  tailorId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    tailorSelectionMode: { 
    type: String, 
    enum: ["auto_assign", "customer_selected"], 
    default: "auto_assign" 
  },
  paymentStatus: { type: String, default: "pending" }, // pending, deposit_paid, paid
  amountPaid: { type: Number, default: 0 },
  trackingCode: { type: String },
  paystackRef: { type: String },
  ETA: { type: Date, required: true  },
orderStatus: { 
    type: String, 
    enum: ["pending", "in-progress", "ready", "delivered"], 
    default: "pending" 
  },
  logisticsTrackingCode: String,
  deliveryETA: Date,
  feedback: {
    designRating: { type: Number, min: 1, max: 5 },
    deliveryRating: { type: Number, min: 1, max: 5 },
    comments: String,
    givenAt: { type: Date }
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("paymentOrder", paymentorderSchema);


const paymentorder = require("../../model/paymentorder") 
const crypto = require("crypto");

// 1️⃣ Tailor marks order as ready & handoff to logistics
exports.markAsReady = async (req, res) => {
  try {
    const { orderId } = req.body;

    const order = await paymentorder.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    // Change status to ready for pickup
    order.status = "ready_for_pickup";

    // Generate logistics tracking code
    order.logisticsTrackingCode = "LOG-" + crypto.randomBytes(4).toString("hex").toUpperCase();

    // Example: Set delivery ETA to 1 day from pickup
    order.deliveryETA = new Date(Date.now() + 1 * 24 * 60 * 60 * 1000);

    await order.save();

    res.json({
      message: "Order marked as ready & handed to logistics",
      logisticsTrackingCode: order.logisticsTrackingCode,
      deliveryETA: order.deliveryETA
    });
  } catch (error) {
    res.status(500).json({ message: "Error marking as ready", error: error.message });
  }
};


exports.assingToLogistics= async (req, res) => {
  try {
    const { logisticsPartner } = req.body; // e.g. DHL, GIG, or rider name
    const order = await paymentorder.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (order.status !== "ready") {
      return res.status(400).json({ message: "Order must be ready before assigning logistics" });
    }

    order.status = "in_transit";
    order.logisticsPartner = logisticsPartner;
    await order.save();

    res.json({ message: "Order handed off to logistics partner", order });
  } catch (err) {
    res.status(500).json({ message: "Error assigning logistics", error: err.message });
  }
};

// 2️⃣ Customer tracks logistics delivery
exports.trackDelivery = async (req, res) => {
  try {
    const { logisticsTrackingCode } = req.params;

    const order = await paymentorder.findOne({ logisticsTrackingCode });
    if (!order) return res.status(404).json({ message: "Delivery tracking code not found" });

    res.json({
      logisticsTrackingCode: order.logisticsTrackingCode,
      status: order.status,
      deliveryETA: order.deliveryETA
    });
  } catch (error) {
    res.status(500).json({ message: "Error tracking delivery", error: error.message });
  }
};

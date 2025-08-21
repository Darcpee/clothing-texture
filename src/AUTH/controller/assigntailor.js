// controllers/orderController.js
const order = require ("../../model/orderschema");
const tailor = require("../../model/tailorschemarating")

// Assign tailor to order
// If `autoAssign` is true, assign a trusted tailor automatically
// Otherwise, use the tailorId passed by customer

exports.assignTailor = async (req, res) => {
  try {
    const { orderId, autoAssign, selectedTailorId } = req.body;

    // Find the order
    const Order = await order.findById(orderId);
    if (!Order) {
      return res.status(404).json({ message: "Order not found" });
    }

    let tailorToAssign;

    if (autoAssign) {
      // Auto assign: pick one trusted tailor (example: highest rated and trusted)
      tailorToAssign = await tailor.findOne({ trusted: true })
        .sort({ rating: -1 })
        .exec();

      if (!tailorToAssign) {
        return res.status(404).json({ message: "No trusted tailor available" });
      }
    } else {
      // Manual assign: use the tailor ID chosen by customer
      if (!selectedTailorId) {
        return res.status(400).json({ message: "No tailor selected" });
      }
      tailorToAssign = await tailor.findById(selectedTailorId);
      if (!tailorToAssign) {
        return res.status(404).json({ message: "Selected tailor not found" });
      }
    }

    // Save tailor assignment to order
    Order.assignedTailor = tailorToAssign._id;
    await Order.save();

    res.json({
      message: "Tailor assigned successfully",
      assignedTailor: tailorToAssign,
      order
    });
  } catch (error) {
    res.status(500).json({ message: "Error assigning tailor", error: error.message });
  }
};

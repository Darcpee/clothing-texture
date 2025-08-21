// controllers/orderController.js
const order = require("../../model/orderschema")
const tailor = require("../../model/tailorschemarating")

// Utility: Auto calculate estimated price
function calculatePrice(order) {
  let basePrice = 5000; // NGN
  if (order.attireType.toLowerCase() === "ankara shirt") basePrice += 2000;
  if (order.branding) basePrice += 1500;
  return basePrice;
}

exports.reviewAndQuote = async (req, res) => {
  try {
    const { orderId, method } = req.body; // method = "auto" or "tailor"

    const Order = await order.findById(orderId).populate("userId", "name email");

    if (!Order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Method 1: Auto price calculation
    if (method === "auto") {
      const estimatedPrice = calculatePrice(Order);
      order.estimatedPrice = estimatedPrice;
      await Order.save();

      return res.json({
        message: "Review & Auto-Quote",
        summary: {
          customer: Order.userId.name,
          attire: Order.attireType,
          material:Order.material,
          branding: Order.branding,
          measurements: Order.measurements,
          designImage: Order.designImage
        },
        estimatedPrice
      });
    }

    // Method 2: Send to top-rated tailors
    if (method === "tailor") {
      const topTailors = await tailor.find().sort({ rating: -1 }).limit(3);

      // Simulate sending request to tailors
      const quotes = topTailors.map(tailor => ({
        tailorId: tailor._id,
        price: calculatePrice(Order) + Math.floor(Math.random() * 2000) // random adjust
      }));

      Order.tailorQuotes = quotes;
      await Order.save();

      return res.json({
        message: "Review & Tailor Quotes",
        summary: {
          customer:Order.userId.name,
          attire: Order.attireType,
          material: Order.material,
          branding: Order.branding,
          measurements: Order.measurements,
          designImage: Order.designImage
        },
        quotes: quotes
      });
    }

    res.status(400).json({ message: "Invalid method" });

  } catch (error) {
    res.status(500).json({ message: "Error generating review & quote", error });
  }
};

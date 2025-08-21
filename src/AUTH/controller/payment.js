const express = require("express");
const axios = require("axios");
const paymentOrder = require("../../model/paymentorder");
const crypto = require("crypto");
require("dotenv").config();


exports.createorder = async (req,res)=>{
  try {
        const {  customerName, email, phone, items,tailorSelectionMode,tailorId, totalAmount, paymentType } = req.body;
          
        if (!["full", "deposit"].includes(paymentType)) {
      return res.status(400).json({ message: "Invalid payment type" });
    }

        const amountPaid = paymentType === "full" ? totalAmount : totalAmount * 0.4;
           const etaDate = new Date();
    etaDate.setDate(etaDate.getDate() + 7);   // ETA: 7 days later
         // Generate tracking code
    const trackingcode = "TRK-" + crypto.randomBytes(4).toString("hex").toUpperCase();
        const order = await paymentOrder.create({
            customerName,
            email,
            phone,            
            items,
            tailorSelectionMode,
            tailorId,
            totalAmount,
            amountPaid,
            trackingcode,
            ETA: etaDate,
            paymentStatus: paymentType === "full" ? "paid" : "deposit_paid"

        });
        // Initialize Paystack payment
    const paystackResponse = await axios.post(
      "https://api.paystack.co/transaction/initialize",
      {
        email,
        amount: amountPaid * 100, // Paystack uses kobo
        callback_url: `${process.env.FRONTEND_URL}/order-success/${order._id}`
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    // Save Paystack reference
    order.paystackRef = paystackResponse.data.data.reference;
    await order.save();

    res.json({
      message: "Order created. Proceed to payment.",
      paymentUrl: paystackResponse.data.data.authorization_url,
      ETA: etaDate
    });

  } catch (error) {
      console.error(err);
      res.status(500).json({ message: "Error creating order" });
  }
}

// Check Order Status
exports.trackorder= async (req, res) => {
  try {
    const order = await paymentOrder.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    res.json({
      customerName: order.customerName,
      items: order.items,
      amountPaid: order.amountPaid,
      paymentStatus: order.paymentStatus,
      orderStatus: order.orderStatus,
      ETA: order.ETA,
    });
  } catch (err) {
    res.status(500).json({ message: "Error tracking order" });
  }
};

//module.exports = router;
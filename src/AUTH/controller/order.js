// controller/orderController.js
const order = require("../../model/orderschema");

exports.placeOrder = async (req, res) => {
  try {
    const {
      userId,
      attireType,
      material,
      branding,
      neck,
      chest,
      sleeve
    } = req.body;

    let designImage = "";
    let measurementForm = "";

    if (req.files["designImage"]) {
      designImage = req.files["designImage"][0].path; // This will be the Cloudinary URL
    }

    if (req.files["measurementForm"]) {
      measurementForm = req.files["measurementForm"][0].path; // Cloudinary URL
    }

    const newOrder = new order({
      userId,
      attireType,
      material,
      branding,
      measurements: {
        neck,
        chest,
        sleeve,
        formUpload: measurementForm
      },
      designImage,
    });

    await newOrder.save();

    res.status(201).json({ message: "order placed successfully", newOrder });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const express = require("express");;
const mongoose = require("mongoose");
const user = require("../../model/userschema");

// 2. Add Delivery Address
exports.addaddress= async (req, res) => {
  
  try {
    const { label, street, city, state, zip, country } = req.body;
    
    const User = await user.findById(req.params.userId);
     if (!User) {
      return res.status(404).json({ message: "User not found" });
    }
    
    User.addresses.push({ label, street, city, state, zip, country });
    
    await User.save();
    res.status(200).json({ message: "Address added", address: User.addresses });
  } catch (err) {
    res.status(500).json({ message: "Failed to add address", error: err.message });
  }
};





const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();
const bcrypt = require("bcrypt");
const user = require("../../model/userschema");
const saltRound =10;
//CHECK EXISTING USER
exports.existinguser = async(req,res)=>{
    try {
        const existinguser= await user.findOne({email});
        if (!existinguser) {
          res.status(404).json({
            status:"user email doest exist",
            message:"doest exist"
          })  
        }
        res.status(200).json({
            status:"user found",
            message:"user found"
          }) 
          
    } catch (error) {
      res.status(404).json({
            status:"usser email doest exist",
            message:"doest exist"
          })   
    }
}



//REGISTER USER
exports.registerUser= async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, saltRound);

    const newUser = new user({
      name,
      email,
      phone,
      password: hashedPassword
    });

    await newUser.save();
    res.status(201).json({ message: "User registered successfully", user: newUser });
  } catch (err) {
    res.status(500).json({ message: "Registration failed", error: err.message });
  }
};
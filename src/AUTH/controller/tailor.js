const express = require("express");
const mongoose = require("mongoose");
const tailor= require("../../model/tailorschemarating");


exports.tailor=async (req,res)=>{
    const name = req.body.name;
    const rating = req.body.rating;
    const trusted = req.body.trusted 

    try {
        const Tailor = new tailor({
            name,
            rating,
            trusted

        })
        await Tailor.save();
        res.status(200).json({
            status:"tailor rating done",
            message:"taillor rating"
        }) 
    } catch (error) {
      res.status(505).json({
            status:"error",
            message:"error"
        })  
    }
}
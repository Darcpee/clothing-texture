const express = require("express");
const app = express();
const mongoose = require ("mongoose");
const dotenv = require("dotenv");
dotenv.config();
const router = require("./router");
const DB= process.env.DB




app.use(express.json());
app.use("/",router);


app.listen(2000,async()=>{
    console.log("server is running on 2000");
   
    try {
        await mongoose.connect(DB);
        console.log("DB is connected");
    } catch (error) {
        console.log(error)
    }
})
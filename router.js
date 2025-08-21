const express= require("express");
const { registerUser } = require("./src/AUTH/controller/user");
const { addaddress } = require("./src/AUTH/controller/address");
const { uploadMeasurement } = require("./src/AUTH/controller/uploadmeasurement");
const { placeOrder } = require("./src/AUTH/controller/order");
const { upload } = require("./cloudinary");
const { assignTailor } = require("./src/AUTH/controller/assigntailor");
const { reviewAndQuote } = require("./src/AUTH/controller/reveiw&quotes");
const { tailor } = require("./src/AUTH/controller/tailor");
const { trackorder, createorder } = require("./src/AUTH/controller/payment");
const { markAsReady, trackDelivery, assingToLogistics } = require("./src/AUTH/controller/delivery");
const router = express.Router();



router.post("/registerUser",registerUser);
router.post("/addaddress/:userId",addaddress);
router.post("/uploadmeasurement/:userId",upload.single("image"),uploadMeasurement);
router.post("/placeOrder",upload.fields([
    { name: "designImage", maxCount: 1 },
    { name: "measurementForm", maxCount: 1 }
  ]),placeOrder);
  router.post ("/assigntailor",assignTailor);
  router.post("/tailor",tailor);
  router.post("/reviewandquote",upload.single("designImage"),reviewAndQuote);
  router.post("/createorder/",createorder);
  router.get("/track-order/:id", trackorder);
  router.post("/markAsReady",markAsReady);
  router.get("/trackdelivery",trackDelivery);
  router.post("/assignToLogistics/:id", assingToLogistics);




module.exports=router;
const cloudinary = require("cloudinary").v2;
const multer = require("multer");
const dotenv = require("dotenv");
dotenv.config();
const {CloudinaryStorage} = require("multer-storage-cloudinary");

cloudinary.config({
    cloud_name:process.env.CLOUD_NAME,
    api_key:process.env.API_KEY,
    api_secret:process.env.API_SECRET,
});
const storage = new CloudinaryStorage({
    cloudinary:cloudinary,
    params:async (req, file) =>{
        if (file.fieldname === "image") {
      return { folder: "single_uploads" };
    } else if (file.fieldname === "designImage") {
      return { folder: "design_images" };
    } else if (file.fieldname === "measurementForm") {
      return { folder: "measurement_forms" };
    }
    return { folder: "others" };
    },
});

const upload = multer({storage:storage})

module.exports= {cloudinary,upload}
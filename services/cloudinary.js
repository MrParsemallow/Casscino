
const cloudinary = require('cloudinary').v2;
//the config for the api key, secret and so on. to connect to cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
});



module.exports = cloudinary;
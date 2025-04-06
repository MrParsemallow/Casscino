const cloudinary = require('./Cloudinary.js');

const { CloudinaryStorage } = require('@fluidjs/multer-cloudinary');


const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'user-profile-pics',
        allowed_formats: ['jpg', 'png', 'jpeg'],
        // public_id: (req, file) => `${req.params.id}-avatar`,
    }
});

module.exports = storage;
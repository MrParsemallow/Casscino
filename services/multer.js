const multer = require ('multer');
const storage = require('./cloudinaryStorage');

// const maxSize = 5 * 1024 * 1024; // 5MB limit (adjust as needed)

const upload = multer({
    storage: storage, // Use the CloudinaryStorage instance
    // limits: {
    //     fileSize: maxSize // Set the maximum file size
    // }
});

module.exports = upload;
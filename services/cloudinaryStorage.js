const cloudinary = require('./cloudinary.js');
const { CloudinaryStorage } = require('multer-storage-cloudinary');


const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: (req, file) => { // Use a function for params to access the request object
        // Generate a predictable public_id based on the user ID from the route params
        const userId = req.user.id;
        console.log(userId);
        const publicId = `user_profile_${userId}`; // Consistent ID for this user's profile pic

        // Define the transformations
        const transformations = [
            { width: 150, crop: "scale" }, // Scale width to 1000px, maintaining aspect ratio
            { quality: "auto" },           // Apply automatic quality optimization
            { fetch_format: "auto" }       // Apply automatic format selection (e.g., webp, avif)
        ];

        return {
            folder: 'user-profile-pics',        // The folder where images are stored
            allowed_formats: ['jpg', 'png', 'jpeg'], // Allowed image formats
            public_id: publicId,                // Use the consistent public_id
            overwrite: true,                    // Allow overwriting the image with the same public_id
            invalidate: true,                    // Invalidate CDN cache upon overwrite
            transformation: transformations
        };
    }
});

module.exports = storage;
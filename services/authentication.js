// Import JWT for token generation and bcrypt for password hashing
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

// Secret keys for signing tokens
const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET; // for regular users
const ACCESS_TOKEN_SECRET_ADMIN = process.env.ACCESS_TOKEN_SECRET_ADMIN; // for admins

/**
 * Authenticate admin credentials
 */
async function authenticateAdmin({username, password}, admins, res){
    // Find the admin by username
    const admin = admins.find(a => {
        return a.username === username
    })
    console.log(" admin checked");

    // If admin exists and password matches
    if (admin && await checkPassword(password, admin.password)){
        // Generate admin access token
        const accessToken = jwt.sign(
            {id: admin.id, name: admin.username, role: "admin"},
            ACCESS_TOKEN_SECRET_ADMIN,
            {expiresIn: '7d'}
        )
        console.log(" pw checked");

        // Respond with token and redirect URL
        res.json({
            token: accessToken,
            redirectUrl: '/admin/overview'
        });
    }
    else{
        // If authentication fails, throw error
        throw new Error("Not an admin");
    }
}


/**
 * Authenticate user credentials
 */
async function authenticateUser({username, password}, users, res){
    // Find the user by username
    const user = users.find(u => {
        return u.username === username
    });
    console.log(" user checked");

    // If user exists and password matches
    if(user && await checkPassword(password, user.password)){
        // Generate user access token
        const accessToken = jwt.sign(
            {id: user.id, name: user.username, role: "user"},
            ACCESS_TOKEN_SECRET,
            {expiresIn: '7d'}
        )
        console.log(" user pw checked");

        // Respond with token and redirect URL
        res.json({
            token: accessToken,
            redirectUrl: '/user/overview/'+user.id
        });

    }
    else{
        // On failure, redirect to login with error query
        res.redirect('/login?error=true'); // redirect to pop-up
    }
}


/**
 * Middleware to authenticate JWT tokens
 */
function authenticateJWTForUser(req, res, next) {
    console.log("Authorization Header:", req.headers.authorization);
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {

        return res.status(401).json({ message: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];

    try {
        // Try verifying with admin secret
        let decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
        req.user = decoded;
        console.log("Decoded user1:", req.user);
        return next();
    } catch (err) {
        res.status(401)
        next(err);

    }
}
function authenticateJWTForAdmin(req, res, next) {
    console.log("Authorization Header:", req.headers.authorization);
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {

        return res.status(401).json({ message: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];

    try {
        // Try verifying with admin secret
        let decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET_ADMIN);
        req.user = decoded;
        console.log("Decoded user1:", req.user);
        return next();
    } catch (err) {
        res.status(401)
        next(err);
    }
}



/**
 * Compare plaintext password with hashed password
 */
async function checkPassword(password, hash){
    console.log(" password");
    let pw = await bcrypt.compare(password, hash)
    return pw;
}


// Export all functions
module.exports = {
    authenticateUser,
    authenticateAdmin,
    authenticateJWTForAdmin,
    authenticateJWTForUser
}

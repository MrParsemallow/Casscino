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
            {id: admin.id, name: admin.username, role: "admin"},//Payload
            ACCESS_TOKEN_SECRET_ADMIN,//Secret
            {expiresIn: '7d'}
        )
        console.log(" pw checked");

        // Set token as HTTP-only cookie
        res.cookie('jwt', accessToken, {
            httpOnly: true, // only for security / cannot be lookup by JS
            secure: false, // set to true if using HTTPS or not sending in insecure http
            sameSite: 'lax',  //against Cross-Site Request Forgery (CSRF) attacks
            maxAge: 7 * 24 * 60 * 60 * 1000 //Expiration date in Milliseconds
        });
        res.redirect('/admin/overview');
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

        // Set token as HTTP-only cookie
        res.cookie('jwt', accessToken, {
            httpOnly: true,
            secure: false, // set to true if using HTTPS
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: '/'
        });
        res.redirect('/user/overview');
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
    //Checking cookie if exists
    let token = req.cookies.jwt;
    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }
    try {
        //decode token and check if it is valid
        let decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
        req.user = decoded;
        return next();
    } catch (err) {
        res.status(401);
        next(err);
    }
}

function authenticateJWTForAdmin(req, res, next) {
    //Checking cookie if exists
    let token = req.cookies.jwt;
    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }
    try {
        //decode token and check if it is valid
        let decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET_ADMIN);
        req.user = decoded;
        return next();
    } catch (err) {
        res.status(401);
        next(err);
    }
}



/**
 * Compare plaintext password with hashed password
 */
async function checkPassword(password, hash){
    console.log(" password");
    // compare the password with the hash
    // with salt new hash and then compare the new hash with the old hash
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

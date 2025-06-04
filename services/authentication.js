const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET; // for regular user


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
            ACCESS_TOKEN_SECRET,//secret Salt
            {expiresIn: '7d'}
        )
        console.log(" user pw checked");

        // Set token as HTTP-only cookie and send its as a cookie to the frontend
        res.cookie('jwt', accessToken, {
            httpOnly: true, //only for security can not be looked at by JavaScript
            secure: false, // set to true if using HTTPS
            sameSite: 'lax', //Secured against CSRF, Cross site request forgery, a type of attack, no PUT requests from elsewhere
            maxAge: 7 * 24 * 60 * 60 * 1000, //Ms
        });
        res.redirect('user/');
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
    let token = req.cookies.jwt;
    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }
    try {
        let decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
        req.user = decoded;
        console.log(req.user);
        return next();
    } catch (err) {
        res.status(401);
        next(err);
    }
}

async function checkPassword(password, hash) {
    let pw = await bcrypt.compare(password, hash);
    console.log('passwort gechekt')
    return pw;
}



module.exports = {
    authenticateUser,
    authenticateJWTForUser,
};
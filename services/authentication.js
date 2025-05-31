const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET; // for regular user
const ACCESS_TOKEN_SECRET_ADMIN = process.env.ACCESS_TOKEN_SECRET_ADMIN; // for admins


async function checkPassword(password, hash) {
    let pw = await bcrypt.compare(password, hash);
    return pw;
}

async function authenticateAdmin({username, password}, admins, res){
    // Find the admin by username
    const admin = admins.find(a => {
        return a.username === username
    })
    console.log(" admin checked");
    //console.log(admin);

    // If admin exists and password matches
    if (admin && await checkPassword(password, admin.password)){
        // Generate admin access token
        const accessToken = jwt.sign(
            {id: admin.id, name: admin.username, role: "admin"},
            ACCESS_TOKEN_SECRET_ADMIN,
            {expiresIn: '7d'}
        )
        console.log(" pw checked");

        // Set token as HTTP-only cookie
        res.cookie('jwt', accessToken, {
            httpOnly: true,
            secure: false, // set to true if using HTTPS
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });
        res.redirect('admin/');
    }
    else{
        // If authentication fails, throw error
        throw new Error("Not an admin");
    }
}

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
        res.redirect('user/userHome');
    }
    else{
        // On failure, redirect to login with error query
        res.redirect('/login?error=true'); // redirect to pop-up
    }
}


function authenticateJWT(req, res, next) {
    const token = req.cookies ['accessToken'];

    if (token) {
        jwt.verify(token, ACCESS_TOKEN_SECRET, (err, user) => {
            if (err) {
                res.sendStatus(403);
                // res.status(403;
                // next(err)
            }
            console.log(user);
            req.user = user;
            next();
        })
    } else {
        res.sendStatus(401);
    //.catch(err => next(err))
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
        return next();
    } catch (err) {
        res.status(401);
        next(err);
    }
}

function authenticateJWTForAdmin(req, res, next) {
    let token = req.cookies.jwt;
    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }
    try {
        let decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET_ADMIN);
        req.user = decoded;
        return next();
    } catch (err) {
        res.status(401);
        next(err);
    }
}



module.exports = {
    authenticateUser,
    authenticateAdmin,
    authenticateJWTForAdmin,
    authenticateJWTForUser,
};
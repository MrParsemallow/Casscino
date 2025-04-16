const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;
// admins get their own access token
const ACCESS_TOKEN_SECRET_ADMIN = process.env.ACCESS_TOKEN_SECRET_ADMIN;

// authenticate function for admin login
async function authenticateAdmin({username, password}, admins, res){

        const admin = admins.find(a =>{
            return a.username === username

        })
        console.log(" admin checked");
        if (admin && await checkPassword(password, admin.password)){
            const accessToken = jwt.sign({id: admin.id, name: admin.name, role:"admin" }, ACCESS_TOKEN_SECRET_ADMIN, {expiresIn: '7d'})
            console.log(accessToken);
            res.json({token: accessToken, redirectUrl: `/admin`
            });
        }
        else{
            throw new Error("Not an admin");
        }

}

async function authenticateUser({username, password}, users, res){
    const user = users.find(u => {
        return u.username === username
    });
    console.log(" user checked");
    if(user && await checkPassword(password, user.password)){
        // Generate an access token
        const accessToken = jwt.sign({id: user.id, name: user.name, role: "user" }, ACCESS_TOKEN_SECRET, {expiresIn: '7d'})
        console.log(" user pw checked");
        res.json({token: accessToken, redirectUrl: `/user/${user.id}`
        });

    }
    else{
        res.redirect('/login?error=true'); //redirect to pop-up
    }
}

function authenticateJWT(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).send('No token provided');
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
        req.user = decoded;
        next();
    } catch {
        return res.status(403).send('Invalid token');
    }
}


// jwt authentication for admins
function authenticateJWTForAdmin(req, res, next){

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, ACCESS_TOKEN_SECRET_ADMIN);

        if (decoded.role !== "admin") {
            return res.status(403).json({ message: "Admin access required" });
        }

        req.user = decoded;
        next();
    } catch (err) {
        return res.status(403).json({ message: "Invalid token" });
    }
}

async function checkPassword(password, hash){
    console.log(" password");
    let pw = await bcrypt.compare(password, hash)
    return pw;
}

module.exports = {
    authenticateUser,
    authenticateAdmin,
    authenticateJWT,
    authenticateJWTForAdmin
}
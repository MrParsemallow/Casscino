const jwt = require('jsonwebtoken')

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;
// admins get their own access token
const ACCESS_TOKEN_SECRET_ADMIN = process.env.ACCESS_TOKEN_SECRET_ADMIN;

// authenticate function for admin login
function authenticateAdmin({username, password}, admins, res){
    return new Promise((resolve, reject) => {
        const admin = admins.find(a =>{
            return a.username === username && a.password === password
        })
        if (admin){
            const accessToken = jwt.sign({id: admin.id, name: admin.name }, ACCESS_TOKEN_SECRET_ADMIN, {expiresIn: '7d'})

            res.cookie('accessToken', accessToken);
            res.redirect('/admin')
        }
        else{
            return reject('Admin not found!');
        }
    })
}

function authenticateUser({username, password}, users, res){
    const user = users.find(u => {
        return u.username === username && u.password === password
    });
    if(user){
        // Generate an access token
        const accessToken = jwt.sign({id: user.id, name: user.name }, ACCESS_TOKEN_SECRET, {expiresIn: '7d'})

        res.cookie('accessToken', accessToken);
        res.redirect('/user/' + user.id)

    }
    else{
        res.send('Username or password incorrect');
    }
}

function authenticateJWT(req, res, next){
    // save the value of the accessToken cookie into a variable
    const token = req.cookies['accessToken'];

    if(token){
        jwt.verify(token, ACCESS_TOKEN_SECRET, (err, user) => {
            if (err){
                return res.sendStatus(403);
            }
            req.user = user;
            next();
        });
    }
    else{
        res.sendStatus(401)
    }
}

// jwt authentication for admins
function authenticateJWTForAdmin(req, res, next){
    // save the value of the accessToken cookie into a variable
    const token = req.cookies['accessToken'];

    if(token){
        jwt.verify(token, ACCESS_TOKEN_SECRET_ADMIN, (err, user) => {
            if (err){
                return res.sendStatus(403);
            }
            req.user = user;
            next();
        });
    }
    else{
        res.sendStatus(401)
    }
}

module.exports = {
    authenticateUser,
    authenticateAdmin,
    authenticateJWT,
    authenticateJWTForAdmin
}
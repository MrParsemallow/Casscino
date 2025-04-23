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
            const accessToken = jwt.sign({id: admin.id, name: admin.name }, ACCESS_TOKEN_SECRET_ADMIN, {expiresIn: '7d'})
            console.log(" pw checked");
            res.cookie('accessToken', accessToken);
            res.redirect('/admin')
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
        const accessToken = jwt.sign({id: user.id, name: user.name }, ACCESS_TOKEN_SECRET, {expiresIn: '7d'})
        console.log(" user pw checked");
        res.cookie('accessToken', accessToken);
        // res.redirect('/user/' + user.id)
        const userId = encodeURIComponent(user.id)
        // pass userId to routing through url
        // should be changed in the future
        // massive security issue
        res.redirect('user/overview/'+userId);

    }
    else{
        res.redirect('/login?error=true'); //redirect to pop-up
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
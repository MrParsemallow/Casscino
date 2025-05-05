// import jsonwebtoken
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt') // import bcrypt module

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
// req-body => {username, password}
async function authenticateUser({username, password}, users, res){
    // check through the users array
    const user = users.find(u => {
        // if user in the current iteration passes the check: u.username === username
        // u.username has to match up with the input fields (name="username") in the login.ejs
        // return u.email === username && u.password === password;
        return u.username === username // return that one user in the current iteration, when condition is met
    });
    console.log(" user checked");
    // if user exists and the checkPassword has successfully returned true
    // await just means it waits until checkPassword operation has been finished
    // checkPassword just compares the hashed password with bcrypt library
    // await because checkPassword takes a bit of time
    if(user && await checkPassword(password, user.password)){
        // Generate an access token
        // pass id and username in the payload of the
        const accessToken = jwt.sign({id: user.id, name: user.name }, ACCESS_TOKEN_SECRET, {expiresIn: '7d'})
        console.log(" user pw checked");
        // set cookie called accessToken with value of accessToken
        res.cookie('accessToken', accessToken);
        // res.redirect('/user/' + user.id)
        const userId = encodeURIComponent(user.id)
        // pass userId to routing through url
        // should be changed in the future
        // could be a security issue if it is not checked if current user matches the id
        res.redirect('user/overview/'+userId);

    }
    else{
        res.redirect('/login?error=true'); //redirect to pop-up
    }
}

function authenticateJWT(req, res, next){
    // save the value of the accessToken cookie into token variable
    const token = req.cookies['accessToken'];
    if(token){
        // if there is a token, verify it, set the user object, and proceed to the next function
        jwt.verify(token, ACCESS_TOKEN_SECRET, (err, user) => {
            if (err){
                return res.redirect('/forbidden');
            }
            req.user = user;
            next();
        });
    }
    else{
        // if there is no token send status 401 (unauthorized)
        res.sendStatus(401);
    }
}

// jwt authentication for admins
function authenticateJWTForAdmin(req, res, next){
    // save the value of the accessToken cookie into a variable
    const token = req.cookies['accessToken'];

    if(token){
        jwt.verify(token, ACCESS_TOKEN_SECRET_ADMIN, (err, user) => {
            if (err){
                return res.redirect('/forbidden');
            }
            req.user = user;
            next();
        });
    }
    else{
        res.sendStatus(401)
    }
}

// function to check hashed password
async function checkPassword(password, hash){
    console.log(" password");
    // let it compare the password the user provided in the login
    // with the hash from the database with bcrypt.compare()
    let pw = await bcrypt.compare(password, hash)
    // return true or false
    return pw;
}

module.exports = {
    authenticateUser,
    authenticateAdmin,
    authenticateJWT,
    authenticateJWTForAdmin
}
const jwt = require('jsonwebtoken')

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;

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

module.exports = {
    authenticateUser,
    authenticateJWT
}
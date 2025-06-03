const db = require('../services/database.js')
//const bcrypt = require('bcrypt')


async function getAdmins() {
    const [users] = await db.execute("SELECT * FROM casino_admin");
    return users;
}

async function getUsers() {
    const [users] = await db.execute("SELECT * FROM codeReview_users");
    return users;
}





module.exports = {
    getUsers,
    getAdmins
}
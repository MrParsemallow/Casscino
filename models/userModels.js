const users = [
    {
        "id": 1,
        "name": "HighRoller99",
        "email": "highroller99@example.com",
        "balance": 1500.75,
        "bonus_balance": 200.00,
        "currency": "USD",
        "status": "active",
    },
    {
        "id": 2,
        "name": "Mick Maker",
        "email": "Mick.Maker@example.com",
        "balance": 500,
        "bonus_balance": 10.00,
        "currency": "EUR",
        "status": "inactive",
    },
    {
        "id": 3,
        "name": "LeJames Brown",
        "email": "PeterParker@example.com",
        "balance": -60,
        "bonus_balance": 0,
        "currency": "USD",
        "status": "active",
    },
    {
        "id": 4,
        "name": "John Johnson",
        "email": "JohnJohnson@example.com",
        "balance": 10454.53,
        "bonus_balance": 350,
        "currency": "EUR",
        "status": "inactive",
    },
    {
        "id": 5,
        "name": "Bob the Baker",
        "email": "highroller99@example.com",
        "balance": 1500.75,
        "bonus_balance": 200.00,
        "currency": "USD",
        "status": "active",
    },
]

function getUsers(){
    return users;
}

function getUser(id){
    let user = users.find(user=> user.id === parseInt(id));
    if (typeof user !== 'undefined'){
        return user;
    }
    else {
        return 'Error 404; User not found'
    }
}

module.exports = {
    getUsers,
    getUser
}
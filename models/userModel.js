// hardcoded users instead of database users
const users = [
    {
        id: 1,
        name: 'Tony',
        lastName: 'Stark',
        hero: 'Iron Man',
    },
    {
        id: 2,
        name: 'Wanda',
        lastName: 'Maximoff',
        hero: 'Scarlet Witch',
    },
    {
        id: 3,
        name: 'Peter',
        lastName: 'Parker',
        hero: 'Spider Man',
    }
];

function getUsers(){
    return users;
}

function getUser(id){
    let user = users.find(user => user.id === parseInt(id));
    if(typeof user !== "undefined"){
        return user;
    }
    else{
        return "Error 404: User not found!";
    }
}

module.exports = {
    getUsers,
    getUser
}
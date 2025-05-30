// Import the user model to interact with the database
const userModel = require('../models/userModels');


/**
 * Controller: Get a user's profile (based on JWT)
 */
async function getUser(req, res, next) {
    try {
        const user = await userModel.getUser(req.user.id);
        const history = await userModel.getHistory(req.user.id);
        if (!req.user || !req.user.id) {
            return res.redirect('/login');
        }
        res.render('user/profile', { user, history });

    } catch (err) {
        res.status(500);
        next(err);
    }
}

async function getUserOverview(req, res, next) {
    try {
        const user = await userModel.getUserOverview(req.user.id);
        res.render('user/gameOverview', { user });
    } catch (err) {
        res.status(500);
        next(err);
    }
}


/**
 * Controller: Register a new user
 */
async function registerUser(req, res, next) {
    const { username, email, password, date_of_birth, country, firstname, lastname } = req.body;
    try {
        await userModel.registerUser(username, email, password, date_of_birth, country, firstname, lastname);
        res.redirect('/login');
    } catch (err) {
        res.status(500);
        next(err);
    }
}


/**
 * Controller: Show profile edit form (uses JWT ID)
 */
async function editUserForm(req, res, next) {
    try {
        const user = await userModel.getUser(req.user.id);
        if (!user) return res.status(404).send("User not found");
        res.render('user/edit-profile', { user });
    } catch (err) {
        res.status(500);
        next(err);
    }
}


/**
 * Controller: Save edited user profile (uses JWT ID)
 */
async function editUser(req, res, next) {
    const { username, firstname, lastname, email, date_of_birth, country } = req.body;
    try {
        await userModel.editUser(req.user.id, username, firstname, lastname, email, date_of_birth, country);
        res.redirect('/user/profile');
    } catch (err) {
        res.status(500);
        next(err);
    }
}


/**
 * Controller: Delete logged-in user (based on JWT)
 */
async function deleteUser(req, res, next) {
    try {
        await userModel.deleteUser(req.user.id);
        res.redirect('/');
    } catch (err) {
        res.status(500);
        next(err);
    }
}


/**
 * Controller: Upload a profile picture (based on JWT)
 */
async function uploadImage(req, res, next) {
    try {
        if (!req.file) {
            return res.status(400).redirect('/user/profile?error=No file selected');
        }

        const imageUrl = req.file.path;
        if (!imageUrl) {
            return res.status(500).send('Upload succeeded but failed to get image URL.');
        }

        await userModel.saveProfilePicture(req.user.id, imageUrl);
        res.redirect('/user/profile');
    } catch (err) {
        res.status(500);
        next(err);
    }
}


/**
 * Controller: Get balance (based on JWT)
 */
async function getBalance(req, res, next) {
    try {
        const balance = await userModel.getUserBalance(req.user.id);
        if (balance === null) return res.status(404).json({ error: 'User not found' });
        res.json({ balance });
    } catch (err) {
        console.error("Error fetching balance:", err);
        res.status(500).json({ error: 'Failed to fetch balance' });
        next(err);
    }
}


/**
 * Controller: Update balance (based on JWT)
 */
async function updateBalance(req, res, next) {
    const { newBalance } = req.body;
    if (typeof newBalance !== 'number') {
        return res.status(400).json({ error: 'Invalid balance value' });
    }

    try {
        await userModel.updateUserBalance(req.user.id, newBalance);
        res.json({ message: 'Balance updated' });
    } catch (err) {
        console.error("Error updating balance:", err);
        res.status(500).json({ error: 'Failed to update balance' });
        next(err);
    }
}

async function getUserChat(req, res, next) {
    try {
        const user = await userModel.getUserChat(req.user.id);
        res.render('user/chat', { user });
    } catch (err) {
        res.status(500);
        next(err);
    }
}

async function getStore(req, res, next) {
    try {
        const user = await userModel.getUser(req.user.id);
        const product = await userModel.getStore();

        res.render('user/store', { product , user });
    } catch (err) {
        res.status(500);
        next(err);
    }
}

async function updateStore(req, res, next) {
    const { newBalance, userId, productId, productState, productName } = req.body;
    if (typeof newBalance !== 'number') {
        return res.status(400).json({ error: 'Invalid balance value' });
    }

    try{
        await userModel.updateUserBalance(userId, newBalance);
        console.log({message: 'Balance updated'});
        await userModel.addProductUser(userId, productId, productName);
        console.log({message: 'Product updated'});
        await userModel.updatePicstate(productId,productState);
        console.log({message: 'ProductState updated'});


        res.json({message: 'all updated'});
    }catch(err){
        res.status(500);
        next(err);
    }

}


// Export functions
module.exports = {
    getUser,
    registerUser,
    editUser,
    editUserForm,
    uploadImage,
    deleteUser,
    getBalance,
    updateBalance,
    getUserOverview,
    getUserChat,
    getStore,
    updateStore,
};

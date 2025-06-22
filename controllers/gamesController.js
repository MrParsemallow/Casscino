const gamesModels = require("../models/gamesModels");

// Update the current user’s balance
async function updateBalance(req, res, next) {
    // Pull user ID from the authenticated request
    const userId = req.user.id;
    // Expect newBalance in the request body
    const { newBalance } = req.body;

    try {
        // Call model to update the balance in the database
        await gamesModels.updateBalance(userId, newBalance);
        // Send confirmation JSON
        res.json({ message: 'Balance updated' });
    } catch (err) {
        // On error, set HTTP 500 and forward to error handler
        res.status(500);
        next(err);
    }
}

// Render the appropriate game view for the logged-in user
async function getGamer(req, res, next) {
    // Determine which game from the URL param :name
    const gameName = req.params.name;

    try {
        // If user isn’t authenticated, redirect to login
        //getting from token the req.user / from the middleware
        if (!req.user || !req.user.id) {
            return res.redirect('/login');
        }
        // Fetch the full user record from models (e.g., to get balance, stats)
        const user = await gamesModels.getGamer(req.user.id);

        // Choose view based on game name
        switch (gameName) {
            case 'blackjack-classic':
                return res.render('games/blackjack-classic', { user });
            case 'blackjack-retro':
                return res.render('games/blackjack-retro', { user });
            case 'blackjack-pixel':
                return res.render('games/blackjack-pixel', { user });
            case 'blackjack-underwater':
                return res.render('games/blackjack-underwater', { user });
            case 'lucky-wheel':
                return res.render('games/lucky-wheel', { user });
            case 'slots':
                return res.render('games/slots', { user });
            default:
                // If gameName is unrecognized, show 404 error page
                return res.status(404).render('error', { message: 'Game not found' });
        }

    } catch (err) {
        // On any failure, send 500 and forward error
        res.status(500);
        next(err);
    }
}

// Save the result of a finished game round
function saveResult(req, res, next) {
    // Destructure game result data from request body
    const { roomId, playerId, playerCards, dealerCards, result } = req.body;

    // Persist the result via the model, returns a promise
    gamesModels.saveGameResult({roomId,playerId,playerCards,dealerCards,result})
        .then(() => {
            // On success, send back a simple JSON confirmation
            res.status(200).json({ message: 'Game result saved' });
        })
        .catch(err => {
            // On failure, set status 500 and forward error
            res.status(500);
            next(err);
        });
}

// Export controller functions for use in your routes
module.exports = {
    saveResult,
    getGamer,
    updateBalance
};

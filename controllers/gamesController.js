const gamesModels = require("../models/gamesModels");


async function updateBalance(req, res, next) {
    const userId = req.user.id;
    const {newBalance} = req.body;

    try{

        await gamesModels.updateBalance(userId, newBalance);
        res.json({message: 'Balance updated'});
    }catch(err){
        res.status(500);
        next(err);
    }
}

async function getGamer(req, res, next) {
    const gameName = req.params.name;
    try{
        const user = await gamesModels.getGamer(req.user.id);
        if (!req.user || !req.user.id) {
            return res.redirect('/login');
        }
        switch (gameName) {
            case 'blackjack-classic':
                return res.render('games/blackjack-classic', { user});
            case 'blackjack-retro':
                return res.render('games/blackjack-retro', { user});
            case 'blackjack-pixel':
                return res.render('games/blackjack-pixel', { user});
            default:
                return res.status(404).render('error', { message: 'Game not found' });
        }

    }catch(err){
        res.status(500);
        next(err)
    }
}

function saveResult(req, res, next) {
    const { roomId, playerId, playerCards, dealerCards, result } = req.body;

    gamesModels.saveGameResult({
        roomId,
        playerId,
        playerCards,
        dealerCards,
        result
    })
        .then(() => {
            res.status(200).json({ message: 'Game result saved' });
        })
        .catch(err => {
            res.status(500);
            next(err);
        });
}

module.exports = {
    saveResult,
    getGamer,
    updateBalance
};
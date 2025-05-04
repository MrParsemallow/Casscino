const gamesModels = require("../models/gamesModels");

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
    saveResult
};
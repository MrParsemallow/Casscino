const db = require('../services/database');


async function saveGameResult({ roomId, playerId, playerCards, dealerCards, result }) {
    const sql = `
    INSERT INTO game_results (room_id, player_id, player_cards, dealer_cards, result)
    VALUES (?, ?, ?, ?, ?)
  `;
    try {
        const [res] = await db.execute(sql, [
            roomId,
            playerId,
            JSON.stringify(playerCards),
            JSON.stringify(dealerCards),
            result
        ]);

    } catch (err) {
        console.error("❌ DB insert error:", err.message);
        throw err;
    }
}


module.exports = {
    saveGameResult

}
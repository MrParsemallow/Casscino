const db = require('../services/database');


async function updateBalance(userId, newBalance){
    const sql = `UPDATE casino_users SET balance = ? WHERE id = ? `;
    await db.execute(sql, [newBalance, userId]);
}

async function getGamer(id){
    const [rows] = await db.execute("SELECT * FROM casino_users WHERE id = ?", [id]);
    return rows[0] || null; // Return user or null if not found
}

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
    saveGameResult,
    getGamer,
    updateBalance,

}
const db = require('../services/database');

/**
 * Update the user's balance in the database.
 *
 * @param {number} userId     - ID of the user whose balance to update
 * @param {number} newBalance - New balance amount to set
 */
async function updateBalance(userId, newBalance) {
    // SQL query to update the balance field for a specific user
    const sql = `UPDATE casino_users SET balance = ? WHERE id = ?`;
    // Execute the query, passing in newBalance and userId as parameters
    await db.execute(sql, [newBalance, userId]);
}

/**
 * Fetch a single casino user record by ID.
 *
 * @param {number} id - ID of the user to retrieve
 * @returns {Object|null} User record object or null if not found
 */
async function getGamer(id) {
    // Execute SELECT to retrieve all columns from casino_users for the given id
    const [rows] = await db.execute(
        "SELECT * FROM casino_users WHERE id = ?",
        [id]
    );
    // Return the first row if exists, otherwise null
    return rows[0] || null;
}

/**
 * Save the result of a completed game round.
 *
 * @param {Object}   params                      - Object containing game result details
 * @param {string}   params.roomId               - Identifier for the game room
 * @param {string}   params.playerId             - ID of the player
 * @param {Array}    params.playerCards          - Array of the player's card objects
 * @param {Array}    params.dealerCards          - Array of the dealer's card objects
 * @param {string}   params.result               - Outcome string (e.g., 'win', 'lose', 'push')
 */
async function saveGameResult({ roomId, playerId, playerCards, dealerCards, result }) {
    // SQL INSERT to record the game outcome and the cards in JSON form
    const sql = `
        INSERT INTO game_results (room_id, player_id, player_cards, dealer_cards, result)
        VALUES (?, ?, ?, ?, ?)
    `;
    try {
        // Convert card arrays to JSON strings and execute the insert
        await db.execute(sql, [
            roomId,
            playerId,
            JSON.stringify(playerCards),
            JSON.stringify(dealerCards),
            result
        ]);
    } catch (err) {
        // Log the error message for debugging
        console.error("❌ DB insert error:", err.message);
        // Re-throw so calling code can handle the error
        throw err;
    }
}

module.exports = {
    saveGameResult,
    getGamer,
    updateBalance,
};

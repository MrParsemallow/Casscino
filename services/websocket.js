// Import the WebSocket library
const WebSocket = require('ws')

// Establish websocket server, tell on which port this server will run
const wss = new WebSocket.Server({ port: 8080 })

// Handle new client connections
wss.on('connection', ws => {
    ws.room = ""; // Initialize room for each client

    // Handle incoming messages from clients
    ws.on('message', message => {
        websocketSendToAll(`${message}`); // Broadcast message to relevant clients
        console.log(`Received message => ${message}`)

        let msg = JSON.parse(message); // Parse incoming message

        // If client is joining a room, assign the room
        if (msg.joinRoom) { ws.room = msg.joinRoom }

        // If message includes a room field, rebroadcast to all clients in that room
        if (msg.room) { websocketSendToAll(JSON.stringify(msg)) }
    })

    // Send welcome message to the client after connection is established
    ws.send(JSON.stringify({message: 'Hello! Message From Server!!'}))
})


/**
 * Broadcast messages only to clients in the same room
 */
function websocketSendToAll(text) {
    wss.clients.forEach(function each(client) {
        // Ensure client is connected
        if (client.readyState === WebSocket.OPEN) {
            // Only send to clients in the same room
            if (client.room === JSON.parse(text).room) {
                client.send(text);
            }
        }
    });
}

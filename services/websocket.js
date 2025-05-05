const WebSocket = require('ws')

// Establish websocket server, tell on which port this server will run
const wss = new WebSocket.Server({ port: 8080 })

wss.on('connection', ws => {
    ws.room = ""; // this websocket.room is currently empty
    ws.on('message', message => {
        // websocketSendToAll(`${message}`);
        console.log(`Received message => ${message}`)
        // parse incoming message into JSON
        let msg = JSON.parse(message);
        // if the user wants to join a room set the room of this socket correspondingly
        if (msg.joinRoom) {ws.room = msg.joinRoom}
        // if the user is already in a room send the message to this room
        if (msg.room) {websocketSendToAll(JSON.stringify(msg))}
    })
        // stringify response
        ws.send(JSON.stringify({message: 'Hello! Message From Server!!'}))
})
function websocketSendToAll(text) {
    wss.clients.forEach(function each(client) {
        // if client is ready and websocket is open then proceed
        if (client.readyState === WebSocket.OPEN) {
            // send the message only to the clients who are also in the same room
            if (client.room === JSON.parse(text).room) {
                client.send(text);
            }
        }
    });
}
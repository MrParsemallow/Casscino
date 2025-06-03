const WebSocket = require('ws')

const wss = new WebSocket.Server({port: 8080})

wss.on('connection', ws => {
    //we define that we are in no room yet
    ws.room = "";

    ws.on('message', message => {
// websocketSendToAll(message);
        console.log(`Received message => ${message}`)
        let msg = JSON.parse(message);
        //if a message exists(we send it), we are joining the room that we declared on the web
        if (msg.joinRoom) {ws.room = msg.joinRoom}
        //if message contains a room already(as a parameter), then we broadcast the message to that room
        if (msg.room) {websocketSendToAll(JSON.stringify(msg))}
    })
    ws.send(JSON.stringify({message: 'Hello! Message From Server!!'}))
})

//distributes the message to all connected clients in the roo
function websocketSendToAll(text) {
    wss.clients.forEach(function each(client) {
        if (client.readyState === WebSocket.OPEN) {
            if (client.room === JSON.parse(text).room) {
                client.send(text);
            }
        }
    });
}
const ws = new WebSocket('ws://localhost:8080');

ws.onopen = function () {
    console.log('websocket is connected ...')
    ws.send(JSON.stringify({
        room: '',
        message: 'connected',
    }))
}
ws.onmessage = function (ev) {
    console.log(ev)
    addTextMessage(JSON.parse(ev.data));
}

function sendMyMessage() {
    let room = document.getElementById("room").value;
    let text = document.getElementById("textInput").value;
    let message = {
        room: room,
        message: text,
    }
    ws.send(JSON.stringify(message))
}

// function addTextMessage(message){
//     let tag = document.createElement("p");
//     let text = document.createTextNode(message);
//     tag.appendChild(text);
//     let element = document.getElementById("messages");
//     element.appendChild(tag);
// }

function addTextMessage(message) {
    let tag = document.createElement("p");
    tag.innerHTML = message.message;
    document.getElementById("messages").appendChild(tag);
}

function join() {
    let room = document.getElementById("room").value;
    ws.send(JSON.stringify({joinRoom: room}));
}
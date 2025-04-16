//on opening /chat connect to "Chat Server"
const ws = new WebSocket('ws://localhost:8080');
ws.onopen = function () {
    console.log('websocket is connected ...')
    ws.send(JSON.stringify({
        room: '',
        message: 'connected',
    }))
}
// if a message comes in log the message and execute the addTextMessage function
ws.onmessage = function (ev) {
    console.log(ev)
    addTextMessage(JSON.parse(ev.data));
}
//take the value from the input field "text" and pass its value to send it
function sendMyMessage() {
    let room = document.getElementById("room").value;
    let text = document.getElementById("textInput").value;
    let message = {
        room: room,
        message: text,
    }
    ws.send(JSON.stringify(message))
}
//creates a new paragraph, and displays recieved/sent message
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
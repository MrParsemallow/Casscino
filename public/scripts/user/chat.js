//on opening /chat connect to "Chat Server"
const ws = new WebSocket('ws://localhost:8080');
ws.onopen = function () {
    console.log('websocket is connected ...')
    ws.send('connected')
}
// if a message comes in log the message and execute the addTextMessage function
ws.onmessage = function (ev) {
    console.log(ev);
    addTextMessage(ev.data);
}
//take the value from the input field "text" and pass its value to send it
function sendMyMessage() {
    let text = document.getElementById("text").value;
    ws.send(text);
}
//creates a new paragraph, and displays recieved/sent message
function addTextMessage(message){
    let tag = document.createElement("p");
    let text = document.createTextNode(message);
    tag.appendChild(text);
    let element = document.getElementById("messages");
    element.appendChild(tag);
}
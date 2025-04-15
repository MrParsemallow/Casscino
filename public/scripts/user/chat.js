const ws = new WebSocket('ws:192.168.7.174:8080');
ws.onopen = function () {
    console.log('websocket is connected ...')
    ws.send('connected')
}
ws.onmessage = function (ev) {
    console.log(ev);
    addTextMessage(ev.data);
}
function sendMyMessage() {
    let text = document.getElementById("text").value;
    ws.send(text);
}
function addTextMessage(message){
    let tag = document.createElement("p");
    let text = document.createTextNode(message);
    tag.appendChild(text);
    let element = document.getElementById("messages");
    element.appendChild(tag);
}
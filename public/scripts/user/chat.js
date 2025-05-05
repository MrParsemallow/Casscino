//on opening /chat connect to "Chat Server"
const ws = new WebSocket('ws://localhost:8080');

// adapt the message in the onopen functionality accordingly

ws.onopen = function () {
    console.log('websocket is connected ...')
    // stringify the JSON and send a JSON
    ws.send(JSON.stringify({
        room: '',
        message: 'connected',
    }))
}
// if a message comes in log the message and execute the addTextMessage function
ws.onmessage = function (ev) {
    console.log(ev)
    // parse the incoming message into JSON format
    addTextMessage(JSON.parse(ev.data));
}
//take the value from the input field "text" and pass its value to send it
function sendMyMessage() {
    let room = document.getElementById("room").value;
    let text = document.getElementById("textInput").value;
    let message = {
        room: room, // add the room
        message: text, // and the message to the message that you sent
    }
    ws.send(JSON.stringify(message)) // stringify before sending message
}

function addTextMessage(message) {
    let tag = document.createElement("p");
    tag.innerHTML = message.message; // display the text that the user sent (without the whole JSON)
    document.getElementById("messages").appendChild(tag);
}

function join() {
    let room = document.getElementById("room").value;
    /* this function sends a JSON with the
    key „joinRoom“ and the value of the
     room the user wants to join */
    ws.send(JSON.stringify({joinRoom: room}));
}

// Handles room change

let currentRoom = 'global';

document.querySelectorAll('#roomList .list-group-item').forEach(item => {
    item.addEventListener('click', function (e) {
        e.preventDefault();
        const selectedRoom = this.getAttribute('data-room');

        if (selectedRoom === currentRoom) return;

        // Update UI: make clicked room active
        document.querySelectorAll('#roomList .list-group-item').forEach(i => i.classList.remove('active'));
        this.classList.add('active');

        // Update the current room
        currentRoom = selectedRoom;
        document.getElementById("currentRoomName").textContent = selectedRoom.charAt(0).toUpperCase() + selectedRoom.slice(1);
        document.getElementById("room").value = selectedRoom;

        // Join the new room
        ws.send(JSON.stringify({ joinRoom: selectedRoom }));

        // Clear chat messages
        document.getElementById("messages").innerHTML = '';
    });
});
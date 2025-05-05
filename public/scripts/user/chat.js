//on opening /chat connect to "Chat Server"
const ws = new WebSocket('ws://localhost:8080');
ws.onopen = function () {
    console.log('websocket is connected ...')
    ws.send(JSON.stringify({
        room: '',
        message: 'connected',
        // name: 'name'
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
        // name: 'name'
    }
    ws.send(JSON.stringify(message))
}

function addTextMessage(message) {
    let tag = document.createElement("p");
    tag.innerHTML = message.message;
    document.getElementById("messages").appendChild(tag);
}

function join() {
    let room = document.getElementById("room").value;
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

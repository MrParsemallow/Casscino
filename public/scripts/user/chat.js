// on opening /chat connect to "Chat Server"
const ws = new WebSocket('ws://localhost:8080');

// Handles room change
let currentRoom = 'global'; // Default room on page load

ws.onopen = function () {
    console.log('websocket is connected ...')

    // Send initial connection message
    ws.send(JSON.stringify({
        room: '',
        message: 'connected',
        // name: 'name'
    }))
    document.getElementById("currentRoomName").textContent = currentRoom.charAt(0).toUpperCase() + currentRoom.slice(1);
}

// if a message comes in log the message and execute the addTextMessage function
ws.onmessage = function (ev) {
    console.log(ev)
    addTextMessage(JSON.parse(ev.data)); // Render incoming message
}

// take the value from the input field "text" and pass its value to send it
function sendMyMessage() {
    let roomToSend = currentRoom; // Get current room value
    let text = document.getElementById("textInput").value; // Get text input value

    // Prevent sending empty messages
    if (!text.trim()) {
        console.log("Cannot send empty message.");
        return;
    }

    let message = {
        room: roomToSend,
        message: text,
        // name: 'name'
    }

    ws.send(JSON.stringify(message)); // Send message to server
    document.getElementById("textInput").value = ''; // Clear the input field after sending
}

// display a text message in the chat area
function addTextMessage(message) {
    let tag = document.createElement("p"); // Create paragraph element
    tag.innerHTML = message.message; // Set message text
    document.getElementById("messages").appendChild(tag); // Append to chat area
}

// send joinRoom request to server for the selected room
function join() {
    let room = document.getElementById("room").value.trim(); // Get room input value
    currentRoom = room;

    ws.send(JSON.stringify({joinRoom: room})); // Send joinRoom event
    document.getElementById("currentRoomName").textContent = currentRoom.charAt(0).toUpperCase() + currentRoom.slice(1);
    document.getElementById("room").value = '';
    document.getElementById("messages").innerHTML = '';
}

// Add click listener to all room items
document.querySelectorAll('#roomList .list-group-item').forEach(item => {
    item.addEventListener('click', function (e) {
        e.preventDefault();
        const selectedRoom = this.getAttribute('data-room'); // Get selected room from data attribute

        if (selectedRoom === currentRoom) return; // If already in this room, do nothing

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

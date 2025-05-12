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
        name: currentUser.name,
        senderId: currentUser.id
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
        name: currentUser.name,
        senderId: currentUser.id
    }

    ws.send(JSON.stringify(message)); // Send message to server
    document.getElementById("textInput").value = ''; // Clear the input field after sending
}

// display a text message in the chat area
function addTextMessage(message) {
    const messagesDiv = document.getElementById("messages");

    // Create a container for the whole message block
    const messageContainer = document.createElement("div");
    messageContainer.classList.add("message-container");

    // Create an element for the sender's name
    const nameElement = document.createElement("span");
    nameElement.classList.add("sender-name");

    // --- Check if the message is from the current user ---
    // Display "You" for the current user's messages, otherwise display the sender's name
    if (message.senderId === currentUser.id) {
        // This message is from the current user
        messageContainer.classList.add("current-user-message");
        nameElement.textContent = "You: "; // Display "You" for your own messages
    } else {
        // This message is from another user
        messageContainer.classList.add("other-user-message");
        nameElement.textContent = message.name + ": "; // Display sender's name for others' messages
    }


    let textElement  = document.createElement("p"); // Create paragraph element
    textElement.innerHTML = message.message; // Set message text


    // Append name and text to the container
    messageContainer.appendChild(nameElement);
    messageContainer.appendChild(textElement);

    // Append the completed messageContainer to the chat area
    messagesDiv.appendChild(messageContainer);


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

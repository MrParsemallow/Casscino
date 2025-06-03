//on opening /chat connect to "Chat Server"
const ws = new WebSocket('ws://localhost:8080');
ws.onopen = function () {
    console.log('websocket is connected ...')
    ws.send(JSON.stringify({
        room: '',
        message: 'connected'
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
        name: currentUser.name,
        senderId: currentUser.id

    }
    ws.send(JSON.stringify(message))
    document.getElementById("textInput").value = '';
    document.getElementById("textInput").focus();
}
//shows us received or sent messages in the chat field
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


function join() {
    let room = document.getElementById("room").value;
    ws.send(JSON.stringify({joinRoom: room}));
}


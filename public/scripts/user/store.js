const statusDiv = document.getElementById('status');


let balance = user.balance;     // Player’s current balance (injected from server)
let userId = user.id;           // Player’s current id (injected from server)


function setStatus(message) {
    statusDiv.textContent = message;
}

async function buy(event) {

    const button = event.target;
    const productId = button.dataset.id;
    const price = parseFloat(button.dataset.price);
    const productName = button.dataset.name;
    let productState = button.dataset.sold;
    let newbalance = 0;

    if(productState == "sold"){
        setStatus("Not Available");
        return;
    }
    if(price > balance) {
        setStatus("Invalid balance");
        return;
    }
    newBalance = balance - price;
    productState = "sold";
    try {
        const res = await fetch('/user/store', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            credentials: 'include',       // include cookies if using them for auth
            body: JSON.stringify({newBalance, userId, productId, productState, productName})
        });
        const result = await res.json();
        if (res.ok) {
            setStatus("Purchase successful: " + productName);

        } else {
            setStatus("Purchase failed: " + result.message);
        }     // Log confirmation
    }catch(err) {
        console.error("Fetch error:", err);
        setStatus("Server error");
    }

}
// Event Listener für alle Buy-Buttons
document.querySelectorAll('.buy-btn').forEach(button => {
    button.addEventListener('click', buy);
});
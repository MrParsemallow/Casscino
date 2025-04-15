// Example: Show alert if URL contains ?error=true
// Auto-close alert after 3 seconds

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('loginBtn').addEventListener('click', loginAction);
});

function loginAction(event){
    event.preventDefault(); // stop default form action!

    console.log("buttonnn");
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    fetch('/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    })
        .then(res => res.json())
        .then(data => {
            localStorage.setItem('jwt', data.token);
            window.location.href = data.redirectUrl; // or just "/admin"
        })
        .catch(err => {
            console.error('Login failed:', err);
        });

}


const alertEl = document.querySelector('.alert');
if (alertEl) {
    setTimeout(() => {
        const alert = bootstrap.Alert.getOrCreateInstance(alertEl);
        alert.close();
    }, 3000);
}

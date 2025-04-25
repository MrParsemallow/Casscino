// Example: Show alert if URL contains ?error=true
// Auto-close alert after 3 seconds
document.addEventListener('DOMContentLoaded', () => {
    const loginBtn = document.getElementById('loginBtn');
    if (!loginBtn) return;

    loginBtn.addEventListener('click', loginHandler);
});

async function loginHandler(event) {
    event.preventDefault(); // Stop form from submitting the old-school way

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    try {
        const res = await fetch('/Login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        if (!res.ok) {
            throw new Error('Login failed');
        }

        const data = await res.json();

        // 🔐 Store token in localStorage
        localStorage.setItem('jwt', data.token);

        // 🚀 Redirect user to the protected page
        window.location.href = data.redirectUrl; // usually /admin
    } catch (err) {
        console.error('Login error:', err);
        alert('Login failed. Please check your credentials.');
    }
}


const alertEl = document.querySelector('.alert');
if (alertEl) {
    setTimeout(() => {
        const alert = bootstrap.Alert.getOrCreateInstance(alertEl);
        alert.close();
    }, 3000);
}

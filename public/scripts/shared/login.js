// Example: Show alert if URL contains ?error=true
// Auto-close alert after 3 seconds
document.addEventListener('DOMContentLoaded', () => {
    const loginBtn = document.getElementById('loginBtn'); // Get the login button
    if (!loginBtn) return; // If not found, exit

    loginBtn.addEventListener('click', loginHandler); // Attach click event to login button
});


/**
 * Handle login form submission
 */
async function loginHandler(event) {
    event.preventDefault(); // Stop form from submitting the old-school way

    const username = document.getElementById('username').value; // Get username input
    const password = document.getElementById('password').value; // Get password input

    try {
        // Send login request to server
        const res = await fetch('/Login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password }) // Send credentials as JSON
        });

        if (!res.ok) {
            throw new Error('Login failed'); // Throw error if login unsuccessful
        }

        const data = await res.json(); // Parse response JSON

        // 🔐 Store token in localStorage
        localStorage.setItem('jwt', data.token);

        // 🚀 Redirect user to the protected page
        window.location.href = data.redirectUrl; // usually /admin
    } catch (err) {
        console.error('Login error:', err); // Log the error
        alert('Login failed. Please check your credentials.'); // Show user-friendly alert
    }
}


// Handle auto-dismiss of bootstrap alert messages
const alertEl = document.querySelector('.alert'); // Select alert element
if (alertEl) {
    setTimeout(() => {
        const alert = bootstrap.Alert.getOrCreateInstance(alertEl); // Get or create alert instance
        alert.close(); // Auto-close after 3 seconds
    }, 3000);
}

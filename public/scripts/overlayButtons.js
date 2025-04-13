const loginButton = document.getElementsByName('user-profile');
const overlay = document.getElementById('loginOverlay');
const closeButton = document.getElementById('closeButton');

loginButton.forEach(button => {
    button.addEventListener('click', () => {
        overlay.style.display = 'flex';
    });
});

closeButton.addEventListener('click', () => {
    overlay.style.display = 'none'; // Hide the overlay
});

// Optionally, close when clicking outside the overlay content
window.addEventListener('click', (event) => {
    if (event.target === overlay) {
        overlay.style.display = 'none';
    }
});

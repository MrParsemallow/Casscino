// scripts/gameOverview.js

window.addEventListener('DOMContentLoaded', () => {
    const right = document.querySelector('#nav .nav-right');
    if (right) {
        right.innerHTML = `
      <div class="profile-summary">
        <img src="/assets/userPlaceholder.png" alt="User Profile" class="profile-image" />
        <p class="user-balance">Balance: $1,250.00</p>
      </div>
    `;
    }
});
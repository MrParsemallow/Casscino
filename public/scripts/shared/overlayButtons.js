const loginButton = document.getElementById('login-User');
const loginOverlay = document.getElementById('loginOverlay');
const closeLogin = document.getElementById('closeLogin');
// const closeMenu =document.getElementById('homepage-container');

loginButton.addEventListener('click', () => {
    loginOverlay.style.display = 'flex';
    console.log('Open login overlay')
});

closeLogin.addEventListener('click', () => {
    loginOverlay.style.display = 'none';

});






// closeMenu.addEventListener('click', () => {
//     menu.style.display = 'none';
//
// });

// window.addEventListener('click', (event) => {
//     if (event.target === loginOverlay || registerOverlay) {
//         loginOverlay.style.display = 'none';
//         registerOverlay.style.display = 'none';
//         console.log('Close overlay')
//     }
// });

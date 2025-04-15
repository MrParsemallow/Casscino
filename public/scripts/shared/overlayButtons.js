const loginButton = document.getElementById('login-User');
const signupButton = document.getElementById('signup-User')
const loginOverlay = document.getElementById('loginOverlay');
const closeLogin = document.getElementById('closeLogin');

loginButton.addEventListener('click', () => {
    loginOverlay.style.display = 'flex';
    console.log('Open login overlay')
});

closeLogin.addEventListener('click', () => {
    loginOverlay.style.display = 'none';

});



// window.addEventListener('click', (event) => {
//     if (event.target === loginOverlay || registerOverlay) {
//         loginOverlay.style.display = 'none';
//         registerOverlay.style.display = 'none';
//         console.log('Close overlay')
//     }
// });

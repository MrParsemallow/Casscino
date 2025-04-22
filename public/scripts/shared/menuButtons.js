const menu = document.getElementById('menu');
const openMenu = document.getElementById('openMenu');
const closeMenu = document.getElementById('closeMenu');

openMenu.addEventListener('click', () => {
    console.log('open menu')
    menu.style.display ='flex'
})

closeMenu.addEventListener('click', () => {
    console.log('close menu')
    menu.style.display ='none'
})
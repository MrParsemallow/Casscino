// Carousel drag/swipe functionality (for both mouse and touch)
function enableCarouselSwipe() {
    let isMouseDown = false;
    let startX;
    let scrollLeft;

    const carousels = document.querySelectorAll('.carousel');

    carousels.forEach(carousel => {
        // Mouse events for desktop (drag to scroll)
        carousel.addEventListener('mousedown', (e) => {
            isMouseDown = true;
            startX = e.pageX - carousel.offsetLeft;  // Get the current position of the mouse relative to the carousel
            scrollLeft = carousel.scrollLeft;  // Record the current scroll position
        });

        carousel.addEventListener('mouseleave', () => {
            isMouseDown = false;  // Stop dragging when the mouse leaves the carousel area
        });

        carousel.addEventListener('mouseup', () => {
            isMouseDown = false;  // Stop dragging when the mouse is released
        });

        carousel.addEventListener('mousemove', (e) => {
            if (!isMouseDown) return;  // Only perform scroll logic if the mouse is down
            e.preventDefault();  // Prevent selection while dragging
            const x = e.pageX - carousel.offsetLeft;  // Calculate the current mouse position
            const walk = (x - startX) * 3;  // Scroll speed (increase the multiplier for faster scrolling)
            carousel.scrollLeft = scrollLeft - walk;  // Adjust scroll position
        });

        // Touch events for mobile (swipe to scroll)
        carousel.addEventListener('touchstart', (e) => {
            isMouseDown = true;
            startX = e.touches[0].pageX - carousel.offsetLeft;  // Get the touch start position
            scrollLeft = carousel.scrollLeft;  // Record the current scroll position
        });

        carousel.addEventListener('touchend', () => {
            isMouseDown = false;  // Stop dragging when touch ends
        });

        carousel.addEventListener('touchmove', (e) => {
            if (!isMouseDown) return;  // Only perform scroll logic if touch is active
            e.preventDefault();  // Prevent the default touch behavior (like scrolling the page)
            const x = e.touches[0].pageX - carousel.offsetLeft;  // Calculate the current touch position
            const walk = (x - startX) * 3;  // Scroll speed (increase the multiplier for faster scrolling)
            carousel.scrollLeft = scrollLeft - walk;  // Adjust scroll position
        });
    });
}

// Menu open/close functionality
document.getElementById('openMenu')?.addEventListener('click', () => {
    document.getElementById('menu').classList.add('menu-open');
});

document.getElementById('closeMenu')?.addEventListener('click', () => {
    document.getElementById('menu').classList.remove('menu-open');
});

// Initialize the carousel swipe functionality when DOM is ready
document.addEventListener('DOMContentLoaded', enableCarouselSwipe);

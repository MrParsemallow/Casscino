// Example: Show alert if URL contains ?error=true
// Auto-close alert after 3 seconds


const alertEl = document.querySelector('.alert');
if (alertEl) {
    setTimeout(() => {
        const alert = bootstrap.Alert.getOrCreateInstance(alertEl);
        alert.close();
    }, 3000);
}

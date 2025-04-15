
(function () {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');
    console.log("hejo its function");

    if (token) {
        try {
            const decoded = JSON.parse(atob(token.split('.')[1]));
            const role = decoded.role;

            // Store based on role
            if (role === 'admin') {
                localStorage.setItem('admin_jwt', token);
            } else if (role === 'user') {
                localStorage.setItem('user_jwt', token);
            }

            // Clean up the URL
            const cleanUrl = window.location.origin + window.location.pathname;
            window.history.replaceState({}, document.title, cleanUrl);
        } catch (e) {
            console.error("Invalid JWT", e);
        }
    }

    // Optional: make token accessible globally
    window.getToken = function (role = 'user') {
        return localStorage.getItem(`${role}_jwt`);
    };
})();

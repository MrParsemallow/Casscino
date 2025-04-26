// Immediately process token from ?token=... in URL (optional entry point)
(function () {
    const params = new URLSearchParams(window.location.search)
    console.log(params);
    const token = params.get('token');

    if (!token) return;

    try {
        const decoded = JSON.parse(atob(token.split('.')[1]));
        const role = decoded.role || 'user'; // fallback

        TokenHandler.set(token, role);

        // Clean up URL
        const cleanUrl = window.location.origin + window.location.pathname;
        window.history.replaceState({}, document.title, cleanUrl);
    } catch (e) {
        console.error('Invalid JWT:', e);
    }
})();

document.addEventListener('DOMContentLoaded', () => {
    const token = TokenHandler.get(); // or localStorage.getItem('jwt')
    console.log("Token from storage:", token);

    if (!TokenHandler.has()) {
        return window.location.href = '/login';

    }

    fetch('/admin/api/data', {
        headers: {
            Authorization: TokenHandler.bearer()
        }
    })
        .then(res => res.json())
        .then(data => {
            console.log('Authenticated as:', data.user);
        })
        .catch(err => {
            console.error('Auth error:', err);
            if(TokenHandler.getRole() === 'user') {
                return window.location.href = '/forbidden';
            }
            return window.location.href = '/login'
        });
});

// 🔐 Reusable Token Utility
const TokenHandler = {
    key: 'jwt',

    set(token, role = 'user') {
        // Optional: per-role keys if needed
        // localStorage.setItem(`${role}_jwt`, token);
        localStorage.setItem(this.key, token);
    },

    get() {
        return localStorage.getItem(this.key);
    },

    has() {
        return !!this.get();
    },

    remove() {
        localStorage.removeItem(this.key);
        window.location.href = '/';
    },

    decode() {
        try {
            const token = this.get();
            return token ? JSON.parse(atob(token.split('.')[1])) : null;
        } catch {
            return null;
        }
    },

    getRole() {
        const decoded = this.decode();
        return decoded?.role || null;
    },

    bearer() {
        const token = this.get();
        return token ? `Bearer ${token}` : null;
    }
};

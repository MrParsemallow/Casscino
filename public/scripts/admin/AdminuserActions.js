document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('jwt');
    if (!token) return (window.location.href = '/login');

    fetch('/admin/api/data', {
        headers: {
            Authorization: 'Bearer ' + token
        }
    })
        .then(res => {
            if (!res.ok) throw new Error('Not authorized');
            return res.json();
        })
        .then(data => {
            document.getElementById('welcomeMessage').textContent = `Hello, ${data.user.name}`;
            // render user list etc.
        })
        .catch(err => {
            console.error('Auth failed:', err);
            window.location.href = '/login';
        });
});

document.addEventListener('DOMContentLoaded', function () {
    const deleteButtons = document.querySelectorAll('.delete-form button');

    deleteButtons.forEach(button => {
        button.addEventListener('click', function () {
            const userId = this.getAttribute('data-user-id');

            Swal.fire({
                title: 'Are you sure?',
                text: "This action cannot be undone!",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#d33',
                cancelButtonColor: '#6c757d',
                confirmButtonText: 'Yes, delete it!',
                reverseButtons: true
            }).then((result) => {
                if (result.isConfirmed) {
                    document.getElementById(`delete-form-${userId}`).submit();
                }
            });
        });
    });
});


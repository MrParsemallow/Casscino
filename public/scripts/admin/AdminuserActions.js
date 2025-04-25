// Wait until the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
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
            window.location.href = '/login';
        });
});



// Wait again for DOM to handle delete buttons separately
document.addEventListener('DOMContentLoaded', function () {
    const deleteButtons = document.querySelectorAll('.delete-form button'); // Get all delete buttons

    // Attach click handler to each delete button
    deleteButtons.forEach(button => {
        button.addEventListener('click', function () {
            const userId = this.getAttribute('data-user-id'); // Get user ID from data attribute

            // Show SweetAlert confirmation before delete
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
                    // If confirmed, submit the delete form
                    document.getElementById(`delete-form-${userId}`).submit();
                }
            });
        });
    });
});

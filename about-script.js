// Check authentication status and update nav
document.addEventListener('DOMContentLoaded', () => {
    const authLink = document.getElementById('auth-link');
    const accountLink = document.getElementById('account-link');

    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('heartmix_user') !== null;

    if (isLoggedIn) {
        const user = JSON.parse(localStorage.getItem('heartmix_user'));
        authLink.textContent = 'Log Out';
        authLink.href = '#';
        authLink.addEventListener('click', handleLogout);
        accountLink.href = 'account.html';
    } else {
        authLink.textContent = 'Sign In';
        authLink.href = 'auth.html';
        accountLink.href = 'auth.html';
    }
});

function handleLogout(e) {
    e.preventDefault();
    if (confirm('Are you sure you want to log out?')) {
        localStorage.removeItem('heartmix_user');
        window.location.href = 'about.html';
    }
}

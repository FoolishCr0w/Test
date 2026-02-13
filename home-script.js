// Initialize
init();

function init() {
    // Check if user is logged in (placeholder for now)
    updateAuthLinks();
}

function updateAuthLinks() {
    const authLink = document.getElementById('auth-link');
    const accountLink = document.getElementById('account-link');

    // Check localStorage for user session (will be implemented with backend)
    const isLoggedIn = localStorage.getItem('heartmix_user') !== null;

    if (isLoggedIn) {
        authLink.textContent = 'Log Out';
        authLink.href = '#';
        authLink.addEventListener('click', handleLogout);
        accountLink.style.display = 'block';
        accountLink.href = 'account.html';
    } else {
        authLink.textContent = 'Sign In';
        authLink.href = 'auth.html';
        accountLink.style.display = 'none';
    }
}

function handleLogout(e) {
    e.preventDefault();
    localStorage.removeItem('heartmix_user');
    window.location.reload();
}

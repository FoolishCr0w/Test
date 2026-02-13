// Initialize
init();

function init() {
    setupTabs();
    setupPasswordToggles();
    setupPasswordStrength();
    setupFormSubmissions();
}

// Tab switching
function setupTabs() {
    const tabs = document.querySelectorAll('.auth-tab');
    const forms = document.querySelectorAll('.auth-form');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs and forms
            tabs.forEach(t => t.classList.remove('active'));
            forms.forEach(f => f.classList.remove('active'));

            // Add active class to clicked tab
            tab.classList.add('active');

            // Show corresponding form
            const formId = tab.dataset.tab + '-form';
            document.getElementById(formId).classList.add('active');

            // Clear error messages
            clearErrors();
        });
    });
}

// Password toggle visibility
function setupPasswordToggles() {
    const toggleButtons = document.querySelectorAll('.toggle-password');

    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.dataset.target;
            const input = document.getElementById(targetId);
            const showIcon = button.querySelector('.show-icon');
            const hideIcon = button.querySelector('.hide-icon');

            if (input.type === 'password') {
                input.type = 'text';
                showIcon.style.display = 'none';
                hideIcon.style.display = 'inline';
            } else {
                input.type = 'password';
                showIcon.style.display = 'inline';
                hideIcon.style.display = 'none';
            }
        });
    });
}

// Password strength indicator
function setupPasswordStrength() {
    const passwordInput = document.getElementById('signup-password');
    const strengthIndicator = document.getElementById('password-strength');

    passwordInput.addEventListener('input', () => {
        const password = passwordInput.value;
        const strength = calculatePasswordStrength(password);

        strengthIndicator.className = 'password-strength';

        if (password.length === 0) {
            strengthIndicator.textContent = '';
        } else if (strength < 30) {
            strengthIndicator.classList.add('weak');
            strengthIndicator.textContent = '⚠️ Weak password';
        } else if (strength < 60) {
            strengthIndicator.classList.add('medium');
            strengthIndicator.textContent = '⚡ Medium password';
        } else {
            strengthIndicator.classList.add('strong');
            strengthIndicator.textContent = '✓ Strong password';
        }
    });
}

function calculatePasswordStrength(password) {
    let strength = 0;

    // Length
    strength += Math.min(password.length * 4, 40);

    // Uppercase letters
    if (/[A-Z]/.test(password)) strength += 10;

    // Lowercase letters
    if (/[a-z]/.test(password)) strength += 10;

    // Numbers
    if (/[0-9]/.test(password)) strength += 10;

    // Special characters
    if (/[^A-Za-z0-9]/.test(password)) strength += 20;

    return strength;
}

// Form submissions
function setupFormSubmissions() {
    // Login
    document.getElementById('login-submit').addEventListener('click', handleLogin);

    // Allow Enter key on login form
    document.getElementById('login-email').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleLogin();
    });
    document.getElementById('login-password').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleLogin();
    });

    // Signup
    document.getElementById('signup-submit').addEventListener('click', handleSignup);

    // Allow Enter key on signup form
    document.getElementById('signup-confirm').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSignup();
    });
}

async function handleLogin() {
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const errorDiv = document.getElementById('login-error');
    const submitButton = document.getElementById('login-submit');

    // Clear previous errors
    errorDiv.classList.remove('show');
    errorDiv.textContent = '';

    // Validate
    if (!email || !password) {
        showError('login-error', 'Please enter both email and password');
        return;
    }

    // Disable button
    submitButton.disabled = true;
    submitButton.textContent = 'Logging in...';

    try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
            // Store user data in localStorage
            localStorage.setItem('heartmix_user', JSON.stringify(data.user));

            // Redirect to main app
            window.location.href = 'index.html';
        } else {
            showError('login-error', data.error || 'Login failed');
            submitButton.disabled = false;
            submitButton.textContent = 'Log In';
        }
    } catch (error) {
        console.error('Login error:', error);
        showError('login-error', 'Network error. Please try again.');
        submitButton.disabled = false;
        submitButton.textContent = 'Log In';
    }
}

async function handleSignup() {
    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm').value;
    const errorDiv = document.getElementById('signup-error');
    const submitButton = document.getElementById('signup-submit');

    // Clear previous errors
    errorDiv.classList.remove('show');
    errorDiv.textContent = '';

    // Validate
    if (!email || !password || !confirmPassword) {
        showError('signup-error', 'Please fill in all required fields');
        return;
    }

    if (password.length < 6) {
        showError('signup-error', 'Password must be at least 6 characters');
        return;
    }

    if (password !== confirmPassword) {
        showError('signup-error', 'Passwords do not match');
        return;
    }

    // Disable button
    submitButton.disabled = true;
    submitButton.textContent = 'Creating account...';

    try {
        const response = await fetch('/api/auth/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password, name })
        });

        const data = await response.json();

        if (response.ok) {
            // Store user data in localStorage
            localStorage.setItem('heartmix_user', JSON.stringify(data.user));

            // Redirect to main app
            window.location.href = 'index.html';
        } else {
            showError('signup-error', data.error || 'Signup failed');
            submitButton.disabled = false;
            submitButton.textContent = 'Create Account';
        }
    } catch (error) {
        console.error('Signup error:', error);
        showError('signup-error', 'Network error. Please try again.');
        submitButton.disabled = false;
        submitButton.textContent = 'Create Account';
    }
}

function showError(elementId, message) {
    const errorDiv = document.getElementById(elementId);
    errorDiv.textContent = message;
    errorDiv.classList.add('show');
}

function clearErrors() {
    const errors = document.querySelectorAll('.error-message');
    errors.forEach(error => {
        error.classList.remove('show');
        error.textContent = '';
    });
}

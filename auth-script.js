// DOM Elements
const tabBtns = document.querySelectorAll('.tab-btn');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const togglePasswordBtns = document.querySelectorAll('.toggle-password');
const signupPasswordInput = document.getElementById('signup-password');
const strengthFill = document.getElementById('strength-fill');
const strengthText = document.getElementById('strength-text');

// Initialize
init();

function init() {
    // Tab switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Password toggle
    togglePasswordBtns.forEach(btn => {
        btn.addEventListener('click', () => togglePasswordVisibility(btn));
    });

    // Password strength checker
    if (signupPasswordInput) {
        signupPasswordInput.addEventListener('input', checkPasswordStrength);
    }

    // Form submissions
    loginForm.addEventListener('submit', handleLogin);
    signupForm.addEventListener('submit', handleSignup);

    // Forgot password (placeholder)
    const forgotPasswordLink = document.querySelector('.forgot-password');
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Password reset functionality coming soon! For demo purposes, you can create a new account.');
        });
    }
}

// Tab Switching
function switchTab(tabName) {
    // Update tab buttons
    tabBtns.forEach(btn => {
        if (btn.dataset.tab === tabName) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Update forms
    if (tabName === 'login') {
        loginForm.classList.add('active');
        signupForm.classList.remove('active');
    } else {
        signupForm.classList.add('active');
        loginForm.classList.remove('active');
    }

    // Clear messages
    clearMessages();
}

// Password Visibility Toggle
function togglePasswordVisibility(btn) {
    const targetId = btn.dataset.target;
    const input = document.getElementById(targetId);

    if (input.type === 'password') {
        input.type = 'text';
        btn.textContent = '🙈';
    } else {
        input.type = 'password';
        btn.textContent = '👁️';
    }
}

// Password Strength Checker
function checkPasswordStrength() {
    const password = signupPasswordInput.value;
    let strength = 0;

    // Length check
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;

    // Character variety checks
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;

    // Update UI
    strengthFill.className = 'strength-fill';
    if (strength <= 2) {
        strengthFill.classList.add('weak');
        strengthText.textContent = 'Weak password';
        strengthText.style.color = '#ff4444';
    } else if (strength <= 4) {
        strengthFill.classList.add('medium');
        strengthText.textContent = 'Medium password';
        strengthText.style.color = '#ffaa00';
    } else {
        strengthFill.classList.add('strong');
        strengthText.textContent = 'Strong password';
        strengthText.style.color = '#4CAF50';
    }
}

// Simple hash function (for demo purposes - in production use bcrypt or similar)
async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password + 'heartmix_salt_2026');
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Handle Login
async function handleLogin(e) {
    e.preventDefault();
    clearMessages();

    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;

    // Validation
    if (!email || !password) {
        showError('login', 'Please fill in all fields');
        return;
    }

    if (!isValidEmail(email)) {
        showError('login', 'Please enter a valid email address');
        return;
    }

    // Check if user exists
    const users = JSON.parse(localStorage.getItem('heartmix_users') || '{}');
    const user = users[email];

    if (!user) {
        showError('login', 'No account found with this email');
        return;
    }

    // Verify password
    const hashedPassword = await hashPassword(password);
    if (user.password !== hashedPassword) {
        showError('login', 'Incorrect password');
        return;
    }

    // Login successful
    const currentUser = {
        email: user.email,
        name: user.name,
        loginDate: new Date().toISOString()
    };

    localStorage.setItem('heartmix_user', JSON.stringify(currentUser));

    showSuccess('login', 'Login successful! Redirecting...');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

// Handle Signup
async function handleSignup(e) {
    e.preventDefault();
    clearMessages();

    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;

    // Validation
    if (!name || !email || !password || !confirmPassword) {
        showError('signup', 'Please fill in all fields');
        return;
    }

    if (!isValidEmail(email)) {
        showError('signup', 'Please enter a valid email address');
        return;
    }

    if (password.length < 8) {
        showError('signup', 'Password must be at least 8 characters long');
        return;
    }

    if (password !== confirmPassword) {
        showError('signup', 'Passwords do not match');
        return;
    }

    // Check if user already exists
    const users = JSON.parse(localStorage.getItem('heartmix_users') || '{}');
    if (users[email]) {
        showError('signup', 'An account with this email already exists');
        return;
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user
    const newUser = {
        name,
        email,
        password: hashedPassword,
        createdAt: new Date().toISOString(),
        donations: []
    };

    users[email] = newUser;
    localStorage.setItem('heartmix_users', JSON.stringify(users));

    // Auto login
    const currentUser = {
        email: newUser.email,
        name: newUser.name,
        loginDate: new Date().toISOString()
    };

    localStorage.setItem('heartmix_user', JSON.stringify(currentUser));

    showSuccess('signup', 'Account created successfully! Redirecting...');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

// Helper Functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showError(formType, message) {
    const errorElement = document.getElementById(`${formType}-error`);
    errorElement.textContent = message;
    errorElement.classList.remove('hidden');
}

function showSuccess(formType, message) {
    const successElement = document.getElementById(`${formType}-success`);
    successElement.textContent = message;
    successElement.classList.remove('hidden');
}

function clearMessages() {
    document.querySelectorAll('.error-message, .success-message').forEach(el => {
        el.classList.add('hidden');
        el.textContent = '';
    });
}

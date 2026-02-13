// DOM Elements
const userName = document.getElementById('user-name');
const totalDonated = document.getElementById('total-donated');
const charitiesSupported = document.getElementById('charities-supported');
const donationsCount = document.getElementById('donations-count');
const valuesCount = document.getElementById('values-count');
const emptyState = document.getElementById('empty-state');
const donationHistory = document.getElementById('donation-history');
const authLink = document.getElementById('auth-link');

// Initialize
init();

function init() {
    // Check if user is logged in
    const currentUser = JSON.parse(localStorage.getItem('heartmix_user'));

    if (!currentUser) {
        // Redirect to auth page if not logged in
        window.location.href = 'auth.html';
        return;
    }

    // Set up logout
    authLink.addEventListener('click', handleLogout);

    // Load user data
    loadUserData(currentUser);
}

function loadUserData(currentUser) {
    // Display user name
    userName.textContent = currentUser.name;

    // Get all users to find donation data
    const users = JSON.parse(localStorage.getItem('heartmix_users') || '{}');
    const userData = users[currentUser.email];

    if (!userData || !userData.donations || userData.donations.length === 0) {
        // Show empty state
        emptyState.classList.remove('hidden');
        donationHistory.classList.add('hidden');
        return;
    }

    // Calculate stats
    const donations = userData.donations;
    let total = 0;
    const charitiesSet = new Set();
    const valuesSet = new Set();

    donations.forEach(donation => {
        total += parseFloat(donation.amount);
        donation.charities.forEach(charity => {
            charitiesSet.add(charity.name);
        });
        donation.values.forEach(value => {
            valuesSet.add(value.text);
        });
    });

    // Update stats
    totalDonated.textContent = formatCurrency(total);
    charitiesSupported.textContent = charitiesSet.size;
    donationsCount.textContent = donations.length;
    valuesCount.textContent = valuesSet.size;

    // Display donation history
    displayDonationHistory(donations);
}

function displayDonationHistory(donations) {
    // Hide empty state
    emptyState.classList.add('hidden');
    donationHistory.classList.remove('hidden');

    // Clear existing history
    donationHistory.innerHTML = '';

    // Sort donations by date (most recent first)
    const sortedDonations = [...donations].sort((a, b) => {
        return new Date(b.date) - new Date(a.date);
    });

    // Create donation cards
    sortedDonations.forEach(donation => {
        const card = createDonationCard(donation);
        donationHistory.appendChild(card);
    });
}

function createDonationCard(donation) {
    const card = document.createElement('div');
    card.className = 'donation-card';

    // Format date
    const date = new Date(donation.date);
    const formattedDate = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    // Create values tags HTML
    const valuesTags = donation.values.map((value, index) => {
        return `<span class="value-tag" style="border-color: ${value.color}; color: ${value.color}">${value.text}</span>`;
    }).join('');

    // Create charities HTML
    const charitiesHTML = donation.charities.map(charity => {
        return `
            <div class="charity-item">
                <div class="charity-name">
                    <span class="charity-icon">${charity.icon}</span>
                    <span class="charity-text">${charity.name}</span>
                </div>
                <div class="charity-allocation">${formatCurrency(charity.amount)}</div>
            </div>
        `;
    }).join('');

    card.innerHTML = `
        <div class="donation-header">
            <div class="donation-date">${formattedDate}</div>
            <div class="donation-amount">${formatCurrency(donation.amount)}</div>
        </div>

        <div class="donation-values">
            <div class="values-label">Your Values:</div>
            <div class="values-tags">${valuesTags}</div>
        </div>

        <div class="donation-charities">
            <div class="charities-label">Charities Supported:</div>
            ${charitiesHTML}
        </div>
    `;

    return card;
}

function formatCurrency(amount) {
    return '$' + parseFloat(amount).toLocaleString('en-US', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    });
}

function handleLogout(e) {
    e.preventDefault();
    if (confirm('Are you sure you want to log out?')) {
        localStorage.removeItem('heartmix_user');
        window.location.href = 'about.html';
    }
}

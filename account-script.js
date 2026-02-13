// Initialize
init();

async function init() {
    // Check if user is logged in
    const user = JSON.parse(localStorage.getItem('heartmix_user'));

    if (!user) {
        // Redirect to auth page if not logged in
        window.location.href = 'auth.html';
        return;
    }

    // Display user name
    document.getElementById('user-name').textContent = user.name || user.email.split('@')[0];

    // Setup logout
    document.getElementById('logout-link').addEventListener('click', handleLogout);

    // Load donation history
    await loadDonationHistory();
}

async function handleLogout(e) {
    e.preventDefault();

    try {
        await fetch('/api/auth/logout', {
            method: 'POST'
        });
    } catch (error) {
        console.error('Logout error:', error);
    }

    localStorage.removeItem('heartmix_user');
    window.location.href = 'home.html';
}

async function loadDonationHistory() {
    const loadingState = document.getElementById('loading-state');
    const emptyState = document.getElementById('empty-state');
    const donationsList = document.getElementById('donations-list');

    try {
        const response = await fetch('/api/donations');

        if (!response.ok) {
            throw new Error('Failed to fetch donations');
        }

        const data = await response.json();
        const donations = data.donations || [];

        // Hide loading
        loadingState.style.display = 'none';

        if (donations.length === 0) {
            // Show empty state
            emptyState.style.display = 'block';
            document.getElementById('total-donated').textContent = '$0';
        } else {
            // Calculate total
            const total = donations.reduce((sum, d) => sum + parseFloat(d.amount), 0);
            document.getElementById('total-donated').textContent = formatCurrency(total);

            // Show donations list
            donationsList.style.display = 'block';

            // Render donations
            donations.forEach(donation => {
                donationsList.appendChild(createDonationCard(donation));
            });
        }
    } catch (error) {
        console.error('Error loading donations:', error);
        loadingState.innerHTML = `
            <div class="error-message">
                <p>Failed to load donation history. Please try again later.</p>
            </div>
        `;
    }
}

function createDonationCard(donation) {
    const card = document.createElement('div');
    card.className = 'donation-card';

    // Format date
    const date = new Date(donation.created_at);
    const formattedDate = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    // Parse values
    const values = donation.values;

    // Parse charities
    const charities = donation.charities;

    // Build values tags HTML
    const valuesTags = values.map(v =>
        `<span class="value-tag" style="border-color: ${v.color}">${v.text}</span>`
    ).join('');

    // Build charities grid HTML
    const charitiesGrid = charities.map(c => {
        const formattedAmount = formatCurrency(parseFloat(c.amount));
        return `
            <div class="charity-item">
                <div class="charity-icon">${c.charity.icon}</div>
                <div class="charity-info">
                    <div class="charity-name">${c.charity.name}</div>
                    <div class="charity-amount">${formattedAmount}</div>
                </div>
            </div>
        `;
    }).join('');

    card.innerHTML = `
        <div class="donation-header">
            <div class="donation-date">${formattedDate}</div>
            <div class="donation-amount">${formatCurrency(parseFloat(donation.amount))}</div>
        </div>
        <div class="donation-values">
            <h4>Your Values:</h4>
            <div class="values-tags">
                ${valuesTags}
            </div>
        </div>
        <div class="donation-charities">
            <h4>Charities Supported:</h4>
            <div class="charities-grid">
                ${charitiesGrid}
            </div>
        </div>
    `;

    return card;
}

function formatCurrency(amount) {
    return amount.toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

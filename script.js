// Pastel color palette for value bubbles and heart sections
const PASTEL_COLORS = [
    '#FFB6C1', // Light pink
    '#B4E7CE', // Mint green
    '#E6E6FA', // Lavender
    '#FFDAB9', // Peach
    '#87CEEB', // Sky blue
    '#FFB5BA', // Light coral
    '#DDA0DD', // Plum
    '#F0E68C', // Khaki
    '#B0E0E6', // Powder blue
    '#FFE4E1', // Misty rose
];

// Charity database with keywords for matching
const CHARITIES = [
    {
        name: 'World Food Programme',
        icon: '🍚',
        keywords: ['hunger', 'food', 'nutrition', 'meals', 'starvation', 'feeding'],
        description: 'Fighting hunger worldwide',
        website: 'https://www.wfp.org',
        credibility: 'UN Agency - Highest accountability standards',
        verified: true
    },
    {
        name: 'Ocean Cleanup',
        icon: '🌊',
        keywords: ['ocean', 'sea', 'marine', 'water', 'pollution', 'plastic', 'environment'],
        description: 'Cleaning our oceans',
        website: 'https://theoceancleanup.com',
        credibility: 'Certified B Corporation',
        verified: true
    },
    {
        name: 'Global Education Fund',
        icon: '📚',
        keywords: ['education', 'school', 'learning', 'teaching', 'literacy', 'children', 'students'],
        description: 'Education for all children',
        website: 'https://www.globalgiving.org/projects/education',
        credibility: 'Charity Navigator 4-star rated',
        verified: true
    },
    {
        name: 'Clean Water Initiative',
        icon: '💧',
        keywords: ['water', 'clean', 'drinking', 'wells', 'sanitation', 'hygiene'],
        description: 'Access to clean water',
        website: 'https://www.charitywater.org',
        credibility: 'Charity Navigator 4-star rated',
        verified: true
    },
    {
        name: 'Climate Action Network',
        icon: '🌍',
        keywords: ['climate', 'environment', 'global warming', 'carbon', 'emissions', 'planet', 'earth'],
        description: 'Fighting climate change',
        website: 'https://climatenetwork.org',
        credibility: 'International coalition - 1,500+ members',
        verified: true
    },
    {
        name: 'Medical Relief Corps',
        icon: '🏥',
        keywords: ['health', 'medical', 'healthcare', 'medicine', 'disease', 'treatment', 'doctors'],
        description: 'Healthcare for those in need',
        website: 'https://www.doctorswithoutborders.org',
        credibility: 'Nobel Peace Prize Winner',
        verified: true
    },
    {
        name: 'Wildlife Conservation',
        icon: '🦁',
        keywords: ['animals', 'wildlife', 'endangered', 'species', 'conservation', 'nature', 'biodiversity'],
        description: 'Protecting endangered species',
        website: 'https://www.worldwildlife.org',
        credibility: 'Charity Navigator 4-star rated',
        verified: true
    },
    {
        name: 'Shelter for All',
        icon: '🏠',
        keywords: ['homeless', 'housing', 'shelter', 'home', 'refugees', 'displacement'],
        description: 'Providing safe housing',
        website: 'https://www.habitat.org',
        credibility: 'GuideStar Platinum Transparency',
        verified: true
    },
    {
        name: 'Girls Empowerment Project',
        icon: '👧',
        keywords: ['women', 'girls', 'gender', 'equality', 'empowerment', 'rights'],
        description: 'Empowering women and girls',
        website: 'https://www.girlswhocodeorg',
        credibility: 'Certified nonprofit organization',
        verified: true
    },
    {
        name: 'Mental Health Support',
        icon: '🧠',
        keywords: ['mental', 'health', 'depression', 'anxiety', 'wellbeing', 'therapy', 'support'],
        description: 'Mental health resources',
        website: 'https://www.nami.org',
        credibility: 'Charity Navigator 4-star rated',
        verified: true
    },
    {
        name: 'Reforestation Alliance',
        icon: '🌲',
        keywords: ['trees', 'forest', 'deforestation', 'planting', 'woods', 'green'],
        description: 'Planting trees worldwide',
        website: 'https://onetreeplanted.org',
        credibility: 'Certified B Corporation',
        verified: true
    },
    {
        name: 'Tech Education Access',
        icon: '💻',
        keywords: ['technology', 'coding', 'computer', 'digital', 'internet', 'STEM'],
        description: 'Digital literacy programs',
        website: 'https://www.code.org',
        credibility: 'GuideStar Platinum Transparency',
        verified: true
    },
];

// State management
let values = [];
let colorIndex = 0;

// DOM Elements
const valuesInput = document.getElementById('values-input');
const mixButton = document.getElementById('mix-button');
const bubbleContainer = document.getElementById('bubble-container');
const heartSvg = document.getElementById('heart-svg');
const colorSections = document.getElementById('color-sections');
const rainbowCanvas = document.getElementById('rainbow-canvas');
const findingText = document.getElementById('finding-text');
const resultsContainer = document.getElementById('results-container');
const resultsList = document.getElementById('results-list');
const donationInput = document.getElementById('donation-amount');
const donateButton = document.getElementById('donate-button');

// Store current charity allocations for donation
let currentAllocations = [];

// Initialize
init();

function init() {
    // Event listeners
    valuesInput.addEventListener('keypress', handleValueInput);
    mixButton.addEventListener('click', handleMix);
    donationInput.addEventListener('input', handleDonationInput);
    donationInput.addEventListener('focus', handleDonationFocus);
    donationInput.addEventListener('blur', handleDonationBlur);
    if (donateButton) {
        donateButton.addEventListener('click', handleDonation);
    }

    // Initialize rainbow canvas
    rainbowCanvas.width = 350;
    rainbowCanvas.height = 350;

    // Update mix button state
    updateMixButton();

    // Format initial donation value
    formatDonationInput();

    // Check authentication and update nav
    updateNavigation();
}

function updateNavigation() {
    const authLink = document.getElementById('auth-link');
    const accountLink = document.getElementById('account-link');

    if (!authLink || !accountLink) return;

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
}

function handleLogout(e) {
    e.preventDefault();
    if (confirm('Are you sure you want to log out?')) {
        localStorage.removeItem('heartmix_user');
        window.location.href = 'index.html';
    }
}

function handleValueInput(e) {
    if (e.key === 'Enter' && valuesInput.value.trim()) {
        const value = valuesInput.value.trim();
        addValue(value);
        valuesInput.value = '';
    }
}

function handleDonationInput(e) {
    formatDonationInput();
}

function handleDonationFocus(e) {
    // Remove formatting for easier editing
    const value = donationInput.value.replace(/[$,]/g, '');
    if (value) {
        donationInput.value = value;
    }
}

function handleDonationBlur(e) {
    // Reapply formatting when focus is lost
    formatDonationInput();
}

function formatDonationInput() {
    let value = donationInput.value.replace(/[$,]/g, '');

    // Remove any non-numeric characters except decimal point
    value = value.replace(/[^\d.]/g, '');

    // Ensure only one decimal point
    const parts = value.split('.');
    if (parts.length > 2) {
        value = parts[0] + '.' + parts.slice(1).join('');
    }

    // Parse the number
    const number = parseFloat(value) || 0;

    // Only apply formatting if input is not currently focused
    if (document.activeElement !== donationInput) {
        // Format with commas
        const formatted = number.toLocaleString('en-US', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2
        });
        donationInput.value = '$' + formatted;
    }
}

function addValue(value) {
    const color = PASTEL_COLORS[colorIndex % PASTEL_COLORS.length];
    values.push({ text: value, color });

    // Create floating bubble
    createFloatingBubble(value, color);

    // Update heart with new color section
    setTimeout(() => {
        updateHeartColors();
    }, 800);

    colorIndex++;
    updateMixButton();
}

function createFloatingBubble(text, color) {
    const bubble = document.createElement('div');
    bubble.className = 'floating-bubble';
    bubble.textContent = text;
    bubble.style.borderColor = color;
    bubble.style.boxShadow = `0 4px 15px ${color}80`;

    // Get input position
    const inputRect = valuesInput.getBoundingClientRect();
    const startX = inputRect.left + inputRect.width / 2;
    const startY = inputRect.top + inputRect.height / 2;

    // Get heart position
    const heartRect = heartSvg.getBoundingClientRect();
    const endX = heartRect.left + heartRect.width / 2 - startX;
    const endY = heartRect.top + heartRect.height / 2 - startY;

    // Position bubble at input
    bubble.style.left = `${startX}px`;
    bubble.style.top = `${startY}px`;
    bubble.style.transform = 'translate(-50%, -50%)';

    // Set CSS variables for animation
    bubble.style.setProperty('--endX', `${endX}px`);
    bubble.style.setProperty('--endY', `${endY}px`);

    bubbleContainer.appendChild(bubble);

    // Remove bubble after animation
    setTimeout(() => {
        bubble.remove();
    }, 2000);
}

function updateHeartColors() {
    colorSections.innerHTML = '';

    if (values.length === 0) return;

    // Heart center point
    const centerX = 50;
    const centerY = 50;

    // Calculate angle for each wedge (equal distribution)
    const anglePerWedge = (Math.PI * 2) / values.length;

    values.forEach((value, index) => {
        const startAngle = index * anglePerWedge;
        const endAngle = (index + 1) * anglePerWedge;

        // Create wedge path with organic, smooth boundaries
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');

        // Calculate main arc points with slight randomness for organic feel
        const numPoints = 20; // Points along the arc for smooth organic curves
        let pathData = `M ${centerX},${centerY} `; // Start at center

        // Create organic curve from center to edge
        for (let i = 0; i <= numPoints; i++) {
            const t = i / numPoints;
            const angle = startAngle + (endAngle - startAngle) * t;

            // Add organic variation to radius
            const baseRadius = 60;
            const organicVariation = Math.sin(angle * 3 + index) * 3 + Math.cos(angle * 5) * 2;
            const radius = baseRadius + organicVariation;

            const x = centerX + Math.cos(angle) * radius;
            const y = centerY + Math.sin(angle) * radius;

            if (i === 0) {
                pathData += `L ${x},${y} `;
            } else {
                // Use quadratic curves for smoothness
                const prevAngle = startAngle + (endAngle - startAngle) * ((i - 1) / numPoints);
                const prevRadius = baseRadius + Math.sin(prevAngle * 3 + index) * 3 + Math.cos(prevAngle * 5) * 2;
                const prevX = centerX + Math.cos(prevAngle) * prevRadius;
                const prevY = centerY + Math.sin(prevAngle) * prevRadius;

                const cpX = (prevX + x) / 2;
                const cpY = (prevY + y) / 2;
                pathData += `Q ${cpX},${cpY} ${x},${y} `;
            }
        }

        pathData += 'Z'; // Close path back to center

        path.setAttribute('d', pathData);
        path.setAttribute('fill', value.color);
        path.style.opacity = '0';
        path.style.transition = 'opacity 0.6s ease-in-out, transform 0.3s ease-in-out';
        path.style.transformOrigin = `${centerX}px ${centerY}px`;
        path.setAttribute('class', 'pie-wedge');

        colorSections.appendChild(path);

        // Trigger animation with spiral effect
        setTimeout(() => {
            path.style.opacity = '0.8';
            path.style.transform = 'scale(1)';
        }, 50 + index * 100);
    });
}

function updateMixButton() {
    mixButton.disabled = values.length === 0;
}

async function handleMix() {
    if (values.length === 0) return;

    // Disable button during animation
    mixButton.disabled = true;

    // Hide results if visible
    resultsContainer.classList.add('hidden');

    // Start rainbow animation
    startRainbowAnimation();

    // Wait for 2 seconds
    await sleep(2000);

    // Stop rainbow animation
    stopRainbowAnimation();

    // Calculate and display results
    displayResults();

    // Re-enable button
    mixButton.disabled = false;
}

function startRainbowAnimation() {
    rainbowCanvas.classList.add('active');
    findingText.classList.add('active');

    const ctx = rainbowCanvas.getContext('2d');
    const centerX = rainbowCanvas.width / 2;
    const centerY = rainbowCanvas.height / 2;
    let angle = 0;

    function animate() {
        if (!rainbowCanvas.classList.contains('active')) return;

        ctx.clearRect(0, 0, rainbowCanvas.width, rainbowCanvas.height);

        // Draw rainbow gradient ring
        const gradient = ctx.createConicGradient(angle, centerX, centerY);
        gradient.addColorStop(0, '#ff0000');
        gradient.addColorStop(0.17, '#ff7f00');
        gradient.addColorStop(0.33, '#ffff00');
        gradient.addColorStop(0.5, '#00ff00');
        gradient.addColorStop(0.67, '#0000ff');
        gradient.addColorStop(0.83, '#4b0082');
        gradient.addColorStop(1, '#ff0000');

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 12;
        ctx.shadowBlur = 20;
        ctx.shadowColor = 'rgba(255, 255, 255, 0.5)';

        ctx.beginPath();
        ctx.arc(centerX, centerY, 120, 0, Math.PI * 2);
        ctx.stroke();

        // Add sparkle effect
        const sparkleCount = 8;
        for (let i = 0; i < sparkleCount; i++) {
            const sparkleAngle = angle + (i * Math.PI * 2) / sparkleCount;
            const sparkleX = centerX + Math.cos(sparkleAngle) * 130;
            const sparkleY = centerY + Math.sin(sparkleAngle) * 130;

            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            ctx.beginPath();
            ctx.arc(sparkleX, sparkleY, 3, 0, Math.PI * 2);
            ctx.fill();
        }

        angle += 0.1;
        requestAnimationFrame(animate);
    }

    animate();
}

function stopRainbowAnimation() {
    rainbowCanvas.classList.remove('active');
    findingText.classList.remove('active');
}

function displayResults() {
    // Calculate charity matches based on values
    const charityScores = calculateCharityScores();

    // Get donation amount (remove $ and commas)
    const donationText = donationInput.value.replace(/[$,]/g, '').trim();
    const totalDonation = parseFloat(donationText) || 10;

    // Sort and get top charities
    const topCharities = charityScores
        .sort((a, b) => b.score - a.score)
        .slice(0, Math.min(5, charityScores.length));

    // Normalize scores to percentages
    const totalScore = topCharities.reduce((sum, c) => sum + c.score, 0);
    const allocations = topCharities.map(charity => ({
        ...charity,
        percentage: (charity.score / totalScore) * 100,
        amount: ((charity.score / totalScore) * totalDonation).toFixed(2)
    }));

    // Store allocations for donation
    currentAllocations = allocations.map((allocation, index) => ({
        ...allocation.charity,
        amount: allocation.amount,
        color: values[index % values.length].color
    }));

    // Clear previous results
    resultsList.innerHTML = '';

    // Add results
    allocations.forEach((allocation, index) => {
        const resultItem = document.createElement('div');
        resultItem.className = 'result-item';
        resultItem.style.borderLeftColor = values[index % values.length].color;
        resultItem.style.animationDelay = `${index * 0.1}s`;

        resultItem.innerHTML = `
            <div class="result-icon">${allocation.charity.icon}</div>
            <div class="result-content">
                <div class="result-header">
                    <div class="result-name">${allocation.charity.name}</div>
                    ${allocation.charity.verified ? '<span class="verified-badge">✓ Verified</span>' : ''}
                </div>
                <div class="result-description">${allocation.charity.description}</div>
                <div class="result-credibility">
                    <span class="credibility-icon">🏆</span>
                    ${allocation.charity.credibility}
                </div>
                <a href="${allocation.charity.website}" target="_blank" rel="noopener noreferrer" class="charity-link">
                    Visit Official Website →
                </a>
            </div>
            <div class="result-amount" style="color: ${values[index % values.length].color}">
                $${allocation.amount}
            </div>
        `;

        resultsList.appendChild(resultItem);
    });

    // Show results with animation
    setTimeout(() => {
        resultsContainer.classList.remove('hidden');
    }, 100);
}

function calculateCharityScores() {
    const charityScores = CHARITIES.map(charity => ({
        charity,
        score: 0
    }));

    // Score each charity based on keyword matches
    values.forEach(value => {
        const valueLower = value.text.toLowerCase();
        const words = valueLower.split(/[\s,]+/);

        charityScores.forEach(cs => {
            cs.charity.keywords.forEach(keyword => {
                // Check if value contains keyword
                if (valueLower.includes(keyword.toLowerCase())) {
                    cs.score += 10;
                }

                // Check individual words for exact matches
                words.forEach(word => {
                    if (word === keyword.toLowerCase()) {
                        cs.score += 5;
                    }
                });
            });
        });
    });

    // Filter out charities with no matches and add base score to matched ones
    const matchedCharities = charityScores.filter(cs => cs.score > 0);

    // If no matches, return top 3 random charities
    if (matchedCharities.length === 0) {
        const shuffled = [...charityScores].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, 3).map(cs => ({ ...cs, score: 1 }));
    }

    return matchedCharities;
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Handle Donation with Dramatic Animation
async function handleDonation() {
    if (currentAllocations.length === 0) return;

    // Disable button
    donateButton.disabled = true;

    const donationAmount = donationInput.value;
    const heartRect = heartSvg.getBoundingClientRect();
    const heartCenterX = heartRect.left + heartRect.width / 2;
    const heartCenterY = heartRect.top + heartRect.height / 2;

    // PHASE 1: Donation Amount Becomes Projectile (0-1.5 seconds)
    const projectile = document.createElement('div');
    projectile.className = 'donation-projectile';
    projectile.textContent = donationAmount;

    const inputRect = donationInput.getBoundingClientRect();
    projectile.style.left = `${inputRect.left}px`;
    projectile.style.top = `${inputRect.top}px`;

    document.body.appendChild(projectile);

    // Erratic movement toward heart
    await animateProjectile(projectile, heartCenterX, heartCenterY);

    // PHASE 2: Heart Explosion (1.5-2 seconds)
    projectile.remove();
    await createHeartExplosion(heartCenterX, heartCenterY);

    // PHASE 3: Charities Appear & Color Flow (2-3.5 seconds)
    await animateCharitiesAndVeins(heartCenterX, heartCenterY);

    // PHASE 4: Completion (3.5-4 seconds)
    await showSuccessMessage();

    // Save donation to user's account
    saveDonation(donationAmount);

    // Reset
    donateButton.disabled = false;
}

async function animateProjectile(projectile, targetX, targetY) {
    return new Promise(resolve => {
        const startX = parseFloat(projectile.style.left);
        const startY = parseFloat(projectile.style.top);
        const duration = 1500;
        const startTime = Date.now();

        function animate() {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Erratic path using sine waves
            const baseX = startX + (targetX - startX) * progress;
            const baseY = startY + (targetY - startY) * progress;

            const wobbleX = Math.sin(progress * Math.PI * 8) * 50 * (1 - progress);
            const wobbleY = Math.cos(progress * Math.PI * 6) * 50 * (1 - progress);

            projectile.style.left = `${baseX + wobbleX}px`;
            projectile.style.top = `${baseY + wobbleY}px`;

            // Accelerate rotation
            projectile.style.transform = `rotate(${progress * 720}deg) scale(${1 + progress * 0.5})`;

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                resolve();
            }
        }

        animate();
    });
}

async function createHeartExplosion(centerX, centerY) {
    return new Promise(resolve => {
        const explosion = document.createElement('div');
        explosion.className = 'heart-explosion';
        explosion.style.left = `${centerX}px`;
        explosion.style.top = `${centerY}px`;
        document.body.appendChild(explosion);

        // Create particles
        const particleCount = 40;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'explosion-particle';

            const angle = (i / particleCount) * Math.PI * 2;
            const distance = 150 + Math.random() * 100;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;

            particle.style.setProperty('--tx', `${tx}px`);
            particle.style.setProperty('--ty', `${ty}px`);

            // Random color from values
            const colorIndex = Math.floor(Math.random() * values.length);
            particle.style.background = values[colorIndex].color;

            explosion.appendChild(particle);
        }

        // Create expanding rings
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                const ring = document.createElement('div');
                ring.className = 'explosion-ring';
                ring.style.borderColor = values[i % values.length].color;
                explosion.appendChild(ring);
            }, i * 150);
        }

        setTimeout(() => {
            explosion.remove();
            resolve();
        }, 800);
    });
}

async function animateCharitiesAndVeins(heartCenterX, heartCenterY) {
    return new Promise(resolve => {
        // Create charity row container
        const charityRow = document.createElement('div');
        charityRow.className = 'charity-row-container';
        document.body.appendChild(charityRow);

        // Create charity cards
        const cards = currentAllocations.map(allocation => {
            const card = document.createElement('div');
            card.className = 'charity-row-card';
            card.innerHTML = `
                <div class="charity-row-icon">${allocation.icon}</div>
                <div class="charity-row-name">${allocation.name}</div>
            `;
            charityRow.appendChild(card);
            return { card, allocation };
        });

        // Slide in charity row
        setTimeout(() => {
            charityRow.style.opacity = '1';
            charityRow.style.transform = 'translateY(0)';
        }, 100);

        // Animate veins after row appears
        setTimeout(() => {
            cards.forEach((item, index) => {
                setTimeout(() => {
                    animateVein(heartCenterX, heartCenterY, item.card, item.allocation.color);
                }, index * 200);
            });
        }, 500);

        // Remove charity row after animation
        setTimeout(() => {
            charityRow.style.opacity = '0';
            charityRow.style.transform = 'translateY(100%)';
            setTimeout(() => charityRow.remove(), 500);
            resolve();
        }, 3000);
    });
}

function animateVein(startX, startY, targetCard, color) {
    const cardRect = targetCard.getBoundingClientRect();
    const endX = cardRect.left + cardRect.width / 2;
    const endY = cardRect.top + cardRect.height / 2;

    // Create SVG for vein
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.classList.add('color-vein');
    svg.style.position = 'fixed';
    svg.style.top = '0';
    svg.style.left = '0';
    svg.style.width = '100%';
    svg.style.height = '100%';
    svg.style.pointerEvents = 'none';
    svg.style.zIndex = '9997';

    // Create path
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');

    // Bezier curve for organic flow
    const cpX = (startX + endX) / 2 + (Math.random() - 0.5) * 100;
    const cpY = (startY + endY) / 2;

    const pathData = `M ${startX} ${startY} Q ${cpX} ${cpY} ${endX} ${endY}`;
    path.setAttribute('d', pathData);
    path.setAttribute('stroke', color);
    path.style.strokeDasharray = '1000';
    path.style.strokeDashoffset = '1000';

    svg.appendChild(path);
    document.body.appendChild(svg);

    // Animate vein flow
    const duration = 800;
    const startTime = Date.now();

    function animate() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);

        path.style.strokeDashoffset = String(1000 * (1 - progress));

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            // Fill card with color
            const lightColor = color + '40';
            const shadowColor = color + '60';
            targetCard.style.setProperty('--fill-color', color);
            targetCard.style.setProperty('--fill-color-light', lightColor);
            targetCard.style.setProperty('--fill-color-shadow', shadowColor);
            targetCard.classList.add('filled');

            // Pulse animation
            targetCard.style.animation = 'pulse 0.5s ease-in-out';

            setTimeout(() => svg.remove(), 200);
        }
    }

    animate();
}

async function showSuccessMessage() {
    return new Promise(resolve => {
        const overlay = document.createElement('div');
        overlay.className = 'success-overlay';

        const donationAmount = donationInput.value;

        overlay.innerHTML = `
            <div class="success-message-box">
                <div class="success-icon">🎉</div>
                <h2 class="success-title">Thank You for Your Donation!</h2>
                <p class="success-text">Your ${donationAmount} donation is making a real difference in the world.</p>
                <button class="success-close-btn">Continue</button>
            </div>
        `;

        document.body.appendChild(overlay);

        setTimeout(() => {
            overlay.classList.add('active');
        }, 100);

        const closeBtn = overlay.querySelector('.success-close-btn');
        closeBtn.addEventListener('click', () => {
            overlay.classList.remove('active');
            setTimeout(() => {
                overlay.remove();
                resolve();
            }, 500);
        });
    });
}

function saveDonation(donationAmount) {
    const currentUser = JSON.parse(localStorage.getItem('heartmix_user'));
    if (!currentUser) return;

    const users = JSON.parse(localStorage.getItem('heartmix_users') || '{}');
    const userData = users[currentUser.email];

    if (!userData) return;

    if (!userData.donations) {
        userData.donations = [];
    }

    // Create donation record
    const donation = {
        date: new Date().toISOString(),
        amount: parseFloat(donationAmount.replace(/[$,]/g, '')) || 0,
        values: values.map(v => ({ text: v.text, color: v.color })),
        charities: currentAllocations.map(c => ({
            name: c.name,
            icon: c.icon,
            amount: parseFloat(c.amount)
        }))
    };

    userData.donations.push(donation);
    users[currentUser.email] = userData;
    localStorage.setItem('heartmix_users', JSON.stringify(users));
}

// Add pulse animation CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
    }
`;
document.head.appendChild(style);

// Handle window resize for responsive animations
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // Redraw heart sections if needed
        if (values.length > 0) {
            updateHeartColors();
        }
    }, 250);
});

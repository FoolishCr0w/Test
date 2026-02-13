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
        verification: 'Charity Navigator 4-star rated'
    },
    {
        name: 'Ocean Cleanup',
        icon: '🌊',
        keywords: ['ocean', 'sea', 'marine', 'water', 'pollution', 'plastic', 'environment'],
        description: 'Cleaning our oceans',
        website: 'https://theoceancleanup.com',
        verification: 'Verified environmental nonprofit'
    },
    {
        name: 'Global Education Fund',
        icon: '📚',
        keywords: ['education', 'school', 'learning', 'teaching', 'literacy', 'children', 'students'],
        description: 'Education for all children',
        website: 'https://www.globalgiving.org/education',
        verification: 'GuideStar Platinum transparency'
    },
    {
        name: 'Clean Water Initiative',
        icon: '💧',
        keywords: ['water', 'clean', 'drinking', 'wells', 'sanitation', 'hygiene'],
        description: 'Access to clean water',
        website: 'https://www.charitywater.org',
        verification: 'Charity Navigator 4-star rated'
    },
    {
        name: 'Climate Action Network',
        icon: '🌍',
        keywords: ['climate', 'environment', 'global warming', 'carbon', 'emissions', 'planet', 'earth'],
        description: 'Fighting climate change',
        website: 'https://climatenetwork.org',
        verification: 'UN-accredited organization'
    },
    {
        name: 'Medical Relief Corps',
        icon: '🏥',
        keywords: ['health', 'medical', 'healthcare', 'medicine', 'disease', 'treatment', 'doctors'],
        description: 'Healthcare for those in need',
        website: 'https://www.doctorswithoutborders.org',
        verification: 'Nobel Peace Prize recipient'
    },
    {
        name: 'Wildlife Conservation',
        icon: '🦁',
        keywords: ['animals', 'wildlife', 'endangered', 'species', 'conservation', 'nature', 'biodiversity'],
        description: 'Protecting endangered species',
        website: 'https://www.worldwildlife.org',
        verification: 'Charity Navigator 4-star rated'
    },
    {
        name: 'Shelter for All',
        icon: '🏠',
        keywords: ['homeless', 'housing', 'shelter', 'home', 'refugees', 'displacement'],
        description: 'Providing safe housing',
        website: 'https://www.habitat.org',
        verification: 'Better Business Bureau accredited'
    },
    {
        name: 'Girls Empowerment Project',
        icon: '👧',
        keywords: ['women', 'girls', 'gender', 'equality', 'empowerment', 'rights'],
        description: 'Empowering women and girls',
        website: 'https://www.girlsnotbrides.org',
        verification: 'UN Women partner organization'
    },
    {
        name: 'Mental Health Support',
        icon: '🧠',
        keywords: ['mental', 'health', 'depression', 'anxiety', 'wellbeing', 'therapy', 'support'],
        description: 'Mental health resources',
        website: 'https://www.nami.org',
        verification: 'Charity Navigator 4-star rated'
    },
    {
        name: 'Reforestation Alliance',
        icon: '🌲',
        keywords: ['trees', 'forest', 'deforestation', 'planting', 'woods', 'green'],
        description: 'Planting trees worldwide',
        website: 'https://onetreeplanted.org',
        verification: 'GuideStar Platinum transparency'
    },
    {
        name: 'Tech Education Access',
        icon: '💻',
        keywords: ['technology', 'coding', 'computer', 'digital', 'internet', 'STEM'],
        description: 'Digital literacy programs',
        website: 'https://www.code.org',
        verification: 'Verified 501(c)(3) nonprofit'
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

// Store current charity allocations
let currentAllocations = [];

// Initialize
init();

function init() {
    // Event listeners
    valuesInput.addEventListener('keypress', handleValueInput);
    mixButton.addEventListener('click', handleMix);
    donationInput.addEventListener('input', formatDonationAmount);
    donateButton.addEventListener('click', handleDonate);

    // Initialize rainbow canvas
    rainbowCanvas.width = 350;
    rainbowCanvas.height = 350;

    // Update mix button state
    updateMixButton();

    // Update authentication links
    updateAuthLinks();
}

function updateAuthLinks() {
    const authLink = document.getElementById('auth-link');
    const accountLink = document.getElementById('account-link');

    if (!authLink || !accountLink) return;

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

function formatDonationAmount(e) {
    // Get current cursor position
    const cursorPosition = e.target.selectionStart;
    const oldValue = e.target.value;

    // Remove all non-numeric characters except decimal point
    let value = oldValue.replace(/[^0-9.]/g, '');

    // Ensure only one decimal point
    const parts = value.split('.');
    if (parts.length > 2) {
        value = parts[0] + '.' + parts.slice(1).join('');
    }

    // Split into integer and decimal parts
    let integerPart = parts[0];
    const decimalPart = parts[1];

    // Add commas to integer part
    if (integerPart) {
        integerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    // Reconstruct the number
    let formattedValue = integerPart;
    if (decimalPart !== undefined) {
        formattedValue += '.' + decimalPart;
    }

    // Add dollar sign
    if (formattedValue) {
        formattedValue = '$' + formattedValue;
    } else {
        formattedValue = '$';
    }

    // Update input value
    e.target.value = formattedValue;

    // Calculate new cursor position (account for added commas and $)
    const oldLength = oldValue.length;
    const newLength = formattedValue.length;
    const diff = newLength - oldLength;
    const newCursorPosition = cursorPosition + diff;

    // Restore cursor position
    e.target.setSelectionRange(newCursorPosition, newCursorPosition);
}

function handleValueInput(e) {
    if (e.key === 'Enter' && valuesInput.value.trim()) {
        const value = valuesInput.value.trim();
        addValue(value);
        valuesInput.value = '';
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

    const centerX = 50;
    const centerY = 50;
    const maxRadius = 70; // Maximum radius for the wedges

    // Calculate angle for each wedge (equal distribution)
    const anglePerWedge = (Math.PI * 2) / values.length;

    values.forEach((value, index) => {
        const startAngle = index * anglePerWedge - Math.PI / 2; // Start from top (-90 degrees)
        const endAngle = (index + 1) * anglePerWedge - Math.PI / 2;

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');

        // Create organic wedge with varying radius for smooth boundaries
        const points = [];
        const numPoints = 20; // Number of points along the arc for smoothness

        for (let i = 0; i <= numPoints; i++) {
            const angle = startAngle + (endAngle - startAngle) * (i / numPoints);
            // Add organic variation to radius using sine waves
            const radiusVariation = Math.sin(angle * 3 + index) * 3;
            const radius = maxRadius + radiusVariation;

            const x = centerX + Math.cos(angle) * radius;
            const y = centerY + Math.sin(angle) * radius;
            points.push({ x, y });
        }

        // Build path with smooth curves
        let pathData = `M ${centerX},${centerY} `; // Start at center

        // Line to first point
        pathData += `L ${points[0].x},${points[0].y} `;

        // Create smooth curve through points using quadratic bezier curves
        for (let i = 1; i < points.length; i++) {
            const prevPoint = points[i - 1];
            const currPoint = points[i];
            const controlX = (prevPoint.x + currPoint.x) / 2;
            const controlY = (prevPoint.y + currPoint.y) / 2;
            pathData += `Q ${controlX},${controlY} ${currPoint.x},${currPoint.y} `;
        }

        // Close path back to center
        pathData += 'Z';

        path.setAttribute('d', pathData);
        path.setAttribute('fill', value.color);
        path.style.opacity = '0';
        path.style.transition = 'opacity 0.6s ease-in-out';

        colorSections.appendChild(path);

        // Trigger animation with stagger
        setTimeout(() => {
            path.style.opacity = '0.8';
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

    // Store allocations for donation animation
    currentAllocations = allocations;

    // Clear previous results
    resultsList.innerHTML = '';

    // Add results
    allocations.forEach((allocation, index) => {
        const resultItem = document.createElement('div');
        resultItem.className = 'result-item';
        resultItem.style.borderLeftColor = values[index % values.length].color;
        resultItem.style.animationDelay = `${index * 0.1}s`;

        // Format amount with commas
        const formattedAmount = parseFloat(allocation.amount).toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

        resultItem.innerHTML = `
            <div class="result-icon">${allocation.charity.icon}</div>
            <div class="result-content">
                <div class="result-name">
                    ${allocation.charity.name}
                    <span class="verified-badge" title="${allocation.charity.verification}">✓</span>
                </div>
                <div class="result-description">${allocation.charity.description}</div>
                <div class="result-verification">
                    <span class="verification-text">${allocation.charity.verification}</span>
                </div>
                <a href="${allocation.charity.website}" target="_blank" rel="noopener noreferrer" class="charity-link">
                    Visit Website →
                </a>
            </div>
            <div class="result-amount" style="color: ${values[index % values.length].color}">
                $${formattedAmount}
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

// Dramatic Donation Animation
async function handleDonate() {
    if (currentAllocations.length === 0) return;

    // Disable donate button
    donateButton.disabled = true;

    // Phase 1: Donation Amount Becomes Projectile (0-1.5 seconds)
    await phase1_DonationProjectile();

    // Phase 2: Heart Explosion (1.5-2 seconds)
    await phase2_HeartExplosion();

    // Phase 3: Charities Appear & Color Flow (2-3.5 seconds)
    await phase3_CharitiesAndVeins();

    // Phase 4: Completion (3.5-4 seconds)
    await phase4_Completion();

    // Save donation to backend (if user is logged in)
    await saveDonation();

    // Re-enable donate button
    donateButton.disabled = false;
}

async function phase1_DonationProjectile() {
    const donationAmount = donationInput.value;
    const inputRect = donationInput.getBoundingClientRect();
    const heartRect = heartSvg.getBoundingClientRect();

    // Create projectile element
    const projectile = document.createElement('div');
    projectile.className = 'donation-projectile';
    projectile.textContent = donationAmount;
    projectile.style.left = `${inputRect.left}px`;
    projectile.style.top = `${inputRect.top}px`;
    document.body.appendChild(projectile);

    // Animate erratic movement toward heart
    const duration = 1500;
    const startTime = Date.now();
    const startX = inputRect.left;
    const startY = inputRect.top;
    const endX = heartRect.left + heartRect.width / 2 - projectile.offsetWidth / 2;
    const endY = heartRect.top + heartRect.height / 2 - projectile.offsetHeight / 2;

    function animate() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);

        if (progress < 1) {
            // Erratic path with zigzag motion
            const baseX = startX + (endX - startX) * progress;
            const baseY = startY + (endY - startY) * progress;

            const zigzag = Math.sin(progress * Math.PI * 8) * 50 * (1 - progress);
            const bounce = Math.cos(progress * Math.PI * 6) * 30 * (1 - progress);

            projectile.style.left = `${baseX + zigzag}px`;
            projectile.style.top = `${baseY + bounce}px`;
            projectile.style.transform = `rotate(${progress * 720}deg) scale(${1 + progress * 0.5})`;

            requestAnimationFrame(animate);
        } else {
            projectile.style.left = `${endX}px`;
            projectile.style.top = `${endY}px`;
        }
    }

    animate();
    await sleep(duration);

    // Remove projectile
    projectile.remove();
}

async function phase2_HeartExplosion() {
    const heartRect = heartSvg.getBoundingClientRect();
    const centerX = heartRect.left + heartRect.width / 2;
    const centerY = heartRect.top + heartRect.height / 2;

    // Create explosion container
    const explosionContainer = document.createElement('div');
    explosionContainer.className = 'explosion-container';
    explosionContainer.style.left = `${centerX}px`;
    explosionContainer.style.top = `${centerY}px`;
    document.body.appendChild(explosionContainer);

    // Create particles
    const particleCount = 40;
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'explosion-particle';
        particle.style.backgroundColor = values[i % values.length].color;
        particle.style.left = '0px';
        particle.style.top = '0px';
        explosionContainer.appendChild(particle);
        particles.push(particle);
    }

    // Animate explosion
    const duration = 500;
    const startTime = Date.now();

    function animateExplosion() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);

        if (progress < 1) {
            particles.forEach((particle, i) => {
                const angle = (i / particleCount) * Math.PI * 2;
                const distance = progress * 200;
                const x = Math.cos(angle) * distance;
                const y = Math.sin(angle) * distance;

                particle.style.left = `${x}px`;
                particle.style.top = `${y}px`;
                particle.style.opacity = 1 - progress;
                particle.style.transform = `scale(${1 + progress * 2})`;
            });

            requestAnimationFrame(animateExplosion);
        }
    }

    animateExplosion();
    await sleep(duration);

    // Remove explosion
    explosionContainer.remove();
}

async function phase3_CharitiesAndVeins() {
    const heartRect = heartSvg.getBoundingClientRect();
    const centerX = heartRect.left + heartRect.width / 2;
    const centerY = heartRect.top + heartRect.height / 2;

    // Create charity cards at bottom in a row
    const charityCards = [];
    const cardWidth = 200;
    const cardHeight = 100;
    const spacing = 20;
    const totalWidth = (cardWidth + spacing) * currentAllocations.length - spacing;
    const startX = (window.innerWidth - totalWidth) / 2;
    const cardY = window.innerHeight - cardHeight - 50;

    currentAllocations.forEach((allocation, index) => {
        const card = document.createElement('div');
        card.className = 'charity-card-animation';
        card.style.left = `${startX + (cardWidth + spacing) * index}px`;
        card.style.top = `${cardY}px`;
        card.style.width = `${cardWidth}px`;
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';

        const formattedAmount = parseFloat(allocation.amount).toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

        card.innerHTML = `
            <div style="font-size: 32px;">${allocation.charity.icon}</div>
            <div style="flex: 1;">
                <div style="font-size: 14px; font-weight: 600; color: #333;">${allocation.charity.name}</div>
                <div style="font-size: 16px; font-weight: 700; color: #ff6b9d;">$${formattedAmount}</div>
            </div>
        `;

        document.body.appendChild(card);
        charityCards.push(card);

        // Fade in cards
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });

    await sleep(500);

    // Create color veins flowing from heart to cards
    const veins = [];

    currentAllocations.forEach((allocation, index) => {
        const card = charityCards[index];
        const cardRect = card.getBoundingClientRect();
        const cardCenterX = cardRect.left + cardRect.width / 2;
        const cardCenterY = cardRect.top + cardRect.height / 2;

        const vein = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        vein.style.position = 'fixed';
        vein.style.left = '0';
        vein.style.top = '0';
        vein.style.width = '100%';
        vein.style.height = '100%';
        vein.style.pointerEvents = 'none';
        vein.style.zIndex = '9998';
        document.body.appendChild(vein);

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        const controlX = (centerX + cardCenterX) / 2 + (Math.random() - 0.5) * 100;
        const controlY = (centerY + cardCenterY) / 2;

        const pathData = `M ${centerX},${centerY} Q ${controlX},${controlY} ${cardCenterX},${cardCenterY}`;
        path.setAttribute('d', pathData);
        path.setAttribute('stroke', values[index % values.length].color);
        path.setAttribute('stroke-width', '4');
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke-linecap', 'round');

        const length = path.getTotalLength();
        path.style.strokeDasharray = length;
        path.style.strokeDashoffset = length;
        path.style.transition = 'stroke-dashoffset 1s ease';

        vein.appendChild(path);
        veins.push({ svg: vein, path, card });

        // Animate vein flow
        setTimeout(() => {
            path.style.strokeDashoffset = '0';
        }, 50 + index * 100);
    });

    await sleep(1200);

    // Cleanup veins
    veins.forEach(v => v.svg.remove());

    // Glow cards
    charityCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('glow');
        }, index * 100);
    });

    await sleep(500);

    // Remove cards
    charityCards.forEach(card => card.remove());
}

async function phase4_Completion() {
    // Reset donation input
    donationInput.value = '$10';

    // Show success message
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.textContent = 'Thank you for your donation! 🎉';
    document.body.appendChild(successMessage);

    // Add confetti
    createConfetti();

    await sleep(3000);

    // Remove success message
    successMessage.remove();
}

function createConfetti() {
    const colors = ['#ff6b9d', '#ffc7e3', '#d4b5ff', '#a8d5ff', '#FFB6C1', '#B4E7CE'];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.style.left = `${Math.random() * window.innerWidth}px`;
        confetti.style.top = '-20px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        document.body.appendChild(confetti);

        const duration = 2000 + Math.random() * 1000;
        const endY = window.innerHeight + 50;
        const drift = (Math.random() - 0.5) * 200;

        confetti.animate([
            { top: '-20px', left: confetti.style.left, transform: 'rotate(0deg)' },
            { top: `${endY}px`, left: `${parseFloat(confetti.style.left) + drift}px`, transform: 'rotate(720deg)' }
        ], {
            duration: duration,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });

        setTimeout(() => confetti.remove(), duration);
    }
}

async function saveDonation() {
    const user = JSON.parse(localStorage.getItem('heartmix_user'));

    if (!user) {
        console.log('User not logged in, donation not saved');
        return;
    }

    try {
        const donationAmount = parseFloat(donationInput.value.replace(/[$,]/g, ''));

        const response = await fetch('/api/donations', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                amount: donationAmount,
                values: values,
                charities: currentAllocations
            })
        });

        if (response.ok) {
            console.log('Donation saved successfully');
        } else {
            console.error('Failed to save donation');
        }
    } catch (error) {
        console.error('Error saving donation:', error);
    }
}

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

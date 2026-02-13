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
        description: 'Fighting hunger worldwide'
    },
    {
        name: 'Ocean Cleanup',
        icon: '🌊',
        keywords: ['ocean', 'sea', 'marine', 'water', 'pollution', 'plastic', 'environment'],
        description: 'Cleaning our oceans'
    },
    {
        name: 'Global Education Fund',
        icon: '📚',
        keywords: ['education', 'school', 'learning', 'teaching', 'literacy', 'children', 'students'],
        description: 'Education for all children'
    },
    {
        name: 'Clean Water Initiative',
        icon: '💧',
        keywords: ['water', 'clean', 'drinking', 'wells', 'sanitation', 'hygiene'],
        description: 'Access to clean water'
    },
    {
        name: 'Climate Action Network',
        icon: '🌍',
        keywords: ['climate', 'environment', 'global warming', 'carbon', 'emissions', 'planet', 'earth'],
        description: 'Fighting climate change'
    },
    {
        name: 'Medical Relief Corps',
        icon: '🏥',
        keywords: ['health', 'medical', 'healthcare', 'medicine', 'disease', 'treatment', 'doctors'],
        description: 'Healthcare for those in need'
    },
    {
        name: 'Wildlife Conservation',
        icon: '🦁',
        keywords: ['animals', 'wildlife', 'endangered', 'species', 'conservation', 'nature', 'biodiversity'],
        description: 'Protecting endangered species'
    },
    {
        name: 'Shelter for All',
        icon: '🏠',
        keywords: ['homeless', 'housing', 'shelter', 'home', 'refugees', 'displacement'],
        description: 'Providing safe housing'
    },
    {
        name: 'Girls Empowerment Project',
        icon: '👧',
        keywords: ['women', 'girls', 'gender', 'equality', 'empowerment', 'rights'],
        description: 'Empowering women and girls'
    },
    {
        name: 'Mental Health Support',
        icon: '🧠',
        keywords: ['mental', 'health', 'depression', 'anxiety', 'wellbeing', 'therapy', 'support'],
        description: 'Mental health resources'
    },
    {
        name: 'Reforestation Alliance',
        icon: '🌲',
        keywords: ['trees', 'forest', 'deforestation', 'planting', 'woods', 'green'],
        description: 'Planting trees worldwide'
    },
    {
        name: 'Tech Education Access',
        icon: '💻',
        keywords: ['technology', 'coding', 'computer', 'digital', 'internet', 'STEM'],
        description: 'Digital literacy programs'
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

// Initialize
init();

function init() {
    // Event listeners
    valuesInput.addEventListener('keypress', handleValueInput);
    mixButton.addEventListener('click', handleMix);

    // Initialize rainbow canvas
    rainbowCanvas.width = 350;
    rainbowCanvas.height = 350;

    // Update mix button state
    updateMixButton();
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

    const sectionHeight = 100 / values.length;

    values.forEach((value, index) => {
        const yStart = index * sectionHeight;
        const yEnd = (index + 1) * sectionHeight;

        // Create organic, wavy boundaries using cubic bezier curves
        const waveOffset1 = Math.sin(index * 0.7) * 5;
        const waveOffset2 = Math.cos(index * 1.2) * 5;

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');

        // Create flowing, organic path
        const pathData = `
            M 0,${yStart}
            Q 25,${yStart + waveOffset1} 50,${yStart}
            Q 75,${yStart - waveOffset2} 100,${yStart}
            L 100,${yEnd}
            Q 75,${yEnd + waveOffset2} 50,${yEnd}
            Q 25,${yEnd - waveOffset1} 0,${yEnd}
            Z
        `;

        path.setAttribute('d', pathData);
        path.setAttribute('fill', value.color);
        path.style.opacity = '0';
        path.style.transition = 'opacity 0.6s ease-in-out';

        colorSections.appendChild(path);

        // Trigger animation
        setTimeout(() => {
            path.style.opacity = '0.8';
        }, 50);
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

    // Get donation amount
    const donationText = donationInput.value.replace('$', '').trim();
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
                <div class="result-name">${allocation.charity.name}</div>
                <div class="result-description">${allocation.charity.description}</div>
                <div class="result-buttons">
                    <button class="result-btn donate-btn" data-charity="${allocation.charity.name}" data-amount="${allocation.amount}">
                        Donate $${allocation.amount}
                    </button>
                    <button class="result-btn learn-more-btn" data-charity="${allocation.charity.name}">
                        Learn More
                    </button>
                </div>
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

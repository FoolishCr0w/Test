# Heartmix - Find Your Charity Mix

A beautiful, animated charity donation platform where users input their personal values, watch them flow into an animated heart, and discover their perfect charity mix.

## Features

### Visual Design
- **Soft Pastel Theme**: Mint green, lavender, peach, soft pink, baby blue, and light coral
- **Animated Heart**: Real-time visualization of your values filling a heart with organic, flowing color sections
- **Smooth Animations**: Spring physics for bubbles, ease-in-out transitions, and satisfying completion states

### User Experience
1. **Set Donation Amount**: Edit the donation amount (default $10)
2. **Enter Values**: Type what you care about (e.g., "less hunger, clean oceans, education")
3. **Watch Magic Happen**: Each value becomes an animated bubble that floats to the heart
4. **Mix**: Click the MIX button to trigger an exciting 2-second rainbow animation
5. **See Results**: View your personalized charity portfolio with allocation amounts

### Animations
- **Bubble Float**: Values transform into outlined bubble letters that drift toward the heart with gentle bobbing motion
- **Heart Fill**: Organic, wavy color sections fill the heart as each bubble arrives
- **Rainbow Spinner**: Vibrant rainbow gradient ring with sparkles spins during the "finding your mix" phase
- **Results Reveal**: Portfolio-style list slides in with staggered animations

## Technical Stack
- Pure HTML5, CSS3, and Vanilla JavaScript
- SVG for heart visualization with clip paths
- Canvas API for rainbow animation effects
- Responsive design for mobile and desktop

## How to Use
1. Open `index.html` in a modern web browser
2. Enter your values (press Enter after each one)
3. Watch them animate into the heart
4. Click MIX to see your charity recommendations
5. View your personalized donation portfolio

## Charity Matching Algorithm
The platform matches your values with charities based on keyword analysis:
- **Exact matches** get highest priority
- **Partial matches** are weighted appropriately
- **Top 5 charities** are selected and allocated proportionally
- **Fallback**: If no matches, shows diverse charity selection

## Supported Causes
- Hunger & Food Security
- Ocean Conservation
- Education Access
- Clean Water
- Climate Action
- Healthcare
- Wildlife Protection
- Housing & Shelter
- Women's Empowerment
- Mental Health
- Reforestation
- Technology Education

## Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Future Enhancements
- Integration with real charity APIs
- User accounts to save charity mixes
- Social sharing features
- Monthly donation subscriptions
- Impact tracking dashboard

---

Made with ❤️ for charitable giving

# Lexicon Casino Slots Project

A browser-based, responsive slot game developed as a test assignment for the Lexicon course. Built with React, Vite, and modern web technologies.

## Project Overview

This project is a submission for a Lexicon test assignment where the goal was to create a simple, browser-based slot game that demonstrates coding ability, code structure, prioritization, and technical decision-making skills.

### Assignment Requirements

**Mandatory Features Implemented:**
- 3 reels with 12 symbol positions each
- Spin button that spins all reels
- Reels stop at random positions
- Win detection (2+ matching symbols on the central horizontal payline)
- Visual win indication

**Optional Features Implemented:**
- Credits display system
- Betting system with adjustable bet amounts
- Smooth CSS animations and transitions
- Responsive design for mobile and tablet devices
- Modern UI with gradient backgrounds and glowing effects

## Project Structure

```
slot-game/
├── public/
│   └── vite.svg                 # Vite logo
├── src/
│   ├── components/
│   │   ├── Reel.jsx            # Individual reel component with spin animation
│   │   ├── SlotMachine.jsx     # Main game container and logic
│   │   ├── SpinButton.jsx      # Interactive spin button
│   │   └── WinBanner.jsx       # Win notification overlay
│   ├── data/
│   │   └── symbols.js          # Symbol definitions (fruits, bells, 7s, etc.)
│   ├── hooks/
│   │   └── useSpin.js          # Custom hook for spin logic and state management
│   ├── styles/
│   │   └── main.css            # Game-specific styles and animations
│   ├── App.css                 # Root component styles
│   ├── App.jsx                 # Root application component
│   ├── index.css               # Global styles
│   └── main.jsx                # Application entry point
├── index.html                  # HTML template
├── package.json                # Dependencies and scripts
└── vite.config.js              # Vite configuration
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/AgenticTony/Lexicon-Casino-Slots-Project.git
```

2. Navigate to the project directory:
```bash
cd Lexicon-Casino-Slots-Project
```

3. Install dependencies:
```bash
npm install
```

### Running the Project

**Development Mode:**
```bash
npm run dev
```
This starts the Vite development server with Hot Module Replacement (HMR). Open your browser to the URL shown in the terminal (typically `http://localhost:5173`).

**Build for Production:**
```bash
npm run build
```
This creates an optimized production build in the `dist/` directory.

**Preview Production Build:**
```bash
npm run preview
```

## How to Play

1. **Set Your Bet**: Use the bet controls to adjust your wager (optional feature)
2. **Press Spin**: Click the SPIN button to start the reels
3. **Watch the Reels**: All 3 reels will spin and stop at random positions
4. **Check for Wins**: If 2 or more matching symbols appear on the center horizontal payline, you win!
5. **Win Credits**: Winning spins award credits based on your bet

## Technical Decisions

### Why React?
- **Component Architecture**: Allows for clean separation of concerns (Reel, Button, Banner)
- **State Management**: Built-in hooks make game state tracking straightforward
- **Reusability**: Components can be easily extended or modified
- **Ecosystem**: Vast library of tools and community support

### Why Vite?
- **Fast Development**: Instant HMR for rapid iteration
- **Modern Build**: Optimized production builds with tree-shaking
- **Zero Config**: Works out of the box with sensible defaults
- **Future-Ready**: Uses ES modules natively

### Code Structure Approach
- **Custom Hooks**: `useSpin.js` encapsulates game logic, making it testable and reusable
- **Component Separation**: Each visual element has its own component
- **Data-Driven**: Symbols are defined in a separate data file for easy modification
- **CSS Modules**: Scoped styles prevent conflicts and improve maintainability

## Development Tools Used

- **React 18** - UI library with hooks for state management
- **Vite 5** - Build tool and dev server
- **CSS3** - Styling with animations and transitions
- **ESLint** - Code quality and consistency

## Key Challenges & Solutions

### Challenge 1: Random Position Selection
**Solution**: Used `Math.random()` with the reel height to ensure truly random and fair outcomes.

### Challenge 2: Synchronized Animation
**Solution**: CSS transitions with configurable delays create the cascading stop effect.

### Challenge 3: Responsive Design
**Solution**: Used flexbox/grid layouts with CSS media queries to ensure the game works on phones, tablets, and desktops.

### Challenge 4: Win Detection
**Solution**: After spin completion, compare symbols at the center index (position 6) across all reels to determine wins.

## What I Would Do With More Time

1. **Sound Effects**: Add spinning sounds, win jingles, and button clicks
2. **More Paylines**: Implement diagonal and zigzag winning combinations
3. **Progressive Jackpot**: Add a growing jackpot system
4. **Animation Polish**: Enhanced particle effects and 3D reel animations
5. **Persistence**: Save player credits and stats to localStorage
6. **Leaderboard**: Track high scores across sessions
7. **More Symbols**: Add themed symbol sets and special wild/scatter symbols
8. **Unit Tests**: Add comprehensive test coverage for game logic
9. **Accessibility**: Improve keyboard navigation and screen reader support
10. **Backend**: Connect to a real backend for multiplayer tournaments

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project was created as a submission for the Lexicon course assessment.

## Author

Developed as a test assignment for Lexicon.

---

**Note**: This is a demonstration project focused on showcasing development approach, code organization, and technical decision-making skills.

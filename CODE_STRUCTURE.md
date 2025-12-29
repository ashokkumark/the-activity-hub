# Kids Activity Hub - Code Structure

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── Hub.jsx          # Main hub/home screen with activity cards
│   ├── GameSession.jsx  # Game session manager (loads data, handles state)
│   ├── SpellingModule.jsx   # Dedicated spelling game component
│   ├── GenericGame.jsx      # Reusable game component for most activities
│   └── CompletionScreen.jsx # Success/completion screen
│
├── config/              # Configuration files
│   └── activities.js    # Activity definitions (id, title, icon, etc.)
│
├── data/               # Game data
│   ├── spellingData.js
│   ├── sightWordsData.js
│   └── ... (individual data files)
│
├── utils/              # Utility functions
│   ├── dataLoader.js   # Dynamic data loading
│   ├── gameUtils.js    # Random selection, math problem generation
│   └── answerChecker.js # Answer validation logic for all games
│
├── styles/             # Styling
│   └── animations.js   # CSS animations (bounce, wiggle, etc.)
│
├── App.jsx            # Main application component (Router)
├── index.js           # React entry point
└── index.css          # Global CSS styles
```

## 🎯 Component Overview

### App.jsx
**Purpose:** Application Router
- Sets up `react-router-dom`
- Defines routes for Hub (`/`) and Games (`/game/:id`)
- Injects global styles

### components/GameSession.jsx
**Purpose:** Game Logic Orchestrator
- Loads game data dynamically based on URL parameter
- Manages game state (score, current question, feedback)
- Handles answer checking logic
- Renders the appropriate game component (`SpellingModule` or `GenericGame`)

---

### components/Hub.jsx
**Purpose:** Landing page with all available activities
- Displays activity cards in a grid
- Shows activity icon, title, and description
- Handles activity selection

**Props:**
- `activities` - Array of activity objects
- `onActivitySelect(activityId)` - Callback when activity is clicked

---

### components/SpellingModule.jsx
**Purpose:** Specialized spelling game with letter selection
- Letter selection screen
- Word typing interface
- Progress tracking
- Completion screen

**Props:**
- `onBack()` - Navigate back to hub
- `wordBank` - Object with spelling words organized by letter

**Features:**
- Choose specific letter or random
- Type words with real-time validation
- Visual feedback for correct/incorrect answers

---

### components/GenericGame.jsx
**Purpose:** Reusable game component for most activities
- Renders different game types based on gameId
- Shows progress bar
- Provides visual feedback
- Handles all game logic except spelling

**Props:**
- `game` - Game state object (gameId, items, index, completed, feedback)
- `onAnswer(selected)` - Callback when answer is selected
- `onBack()` - Navigate back to hub
- `activity` - Activity configuration object

**Supported Games:**
- Math (addition/subtraction)
- Sight Words
- Pronouns
- Questions
- Colors
- Rhyming
- Numbers
- Days & Months
- Telling Time

---

### components/CompletionScreen.jsx
**Purpose:** Celebration screen when game is completed
- Trophy animation
- Activity title
- Star ratings
- Play again and back buttons

**Props:**
- `gameId` - ID of completed game
- `onPlayAgain()` - Restart the same game
- `onBackToHub()` - Return to main hub
- `activity` - Activity configuration object

---

## 📊 Data Structure

### config/activities.js
Defines all available activities with metadata:
```javascript
{
  id: 'spelling',          // Unique identifier
  title: 'Spell & Type',   // Display name
  icon: '✏️',              // Emoji icon
  color: 'yellow',         // Theme color
  description: '...'       // Short description
}
```

### data/gameData.js
Contains all learning content organized by game type:
- `spelling` - Words grouped by first letter
- `sightWords` - Fill-in-the-blank sentences
- `pronouns` - Pronoun practice with emojis
- `questions` - Question word practice
- `colors` - Color identification
- `rhyming` - Rhyming word matching
- `numbers` - Number recognition
- `daysMonths` - Days and months questions
- `telling_time` - Clock reading practice

---

## 🛠️ Utility Functions

### utils/gameUtils.js
**`selectRandom(array, count)`**
- Randomly selects items from an array
- Used for generating game questions

**`generateMathProblems(count)`**
- Creates random math problems
- Generates addition and subtraction questions
- Creates wrong answer options

### utils/answerChecker.js
**`checkGameAnswer(gameId, item, selected)`**
- Validates answers based on game type
- Returns boolean (correct/incorrect)
- Handles different answer formats per game

---

## 🎨 Styles

### styles/animations.js
CSS animations exported as string:
- `bounce` - Bouncing effect for icons
- `wiggle` - Wiggling animation for emojis
- `shake` - Shake effect for incorrect answers
- `popIn` - Pop-in animation for success messages
- `rotate` - Rotating trophy animation

---

## 🔄 Data Flow

1. **User selects activity** → Hub.jsx calls `onActivitySelect()`
2. **App.jsx routes to game** → Calls `startGame()` or navigates to SpellingModule
3. **Game generates content** → Uses `selectRandom()` or `generateMathProblems()`
4. **User answers** → GenericGame calls `onAnswer()` → App.jsx calls `checkAnswer()`
5. **Answer validated** → Uses `checkGameAnswer()`
6. **State updated** → Triggers re-render with feedback
7. **Game completes** → Navigate to CompletionScreen

---

## 🚀 Adding a New Game

1. **Add activity definition** in `config/activities.js`
2. **Add game data** in `data/gameData.js`
3. **Add case in GenericGame.jsx** `renderContent()` method
4. **Add case in answerChecker.js** `checkGameAnswer()` function
5. **Add case in App.jsx** `startGame()` method if custom logic needed

---

## 🔧 Development

**Running the app:**
```bash
npm start
```

**Building for production:**
```bash
npm build
```

**Project uses:**
- React 18
- Tailwind CSS (via CDN)
- Custom CSS animations
- No external state management library

---

## 📝 Notes

- The old monolithic App.jsx is backed up as `App_OLD.jsx`
- Each component is self-contained and reusable
- Game logic is centralized in utility functions
- All game data is separate from components
- Easy to add new games or modify existing ones

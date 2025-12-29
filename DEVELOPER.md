# Kids Activity Hub - Developer Guide

**For Developers, Contributors, and Technical Users**

## 📋 Table of Contents
- [Technical Overview](#technical-overview)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Architecture](#architecture)
- [Adding Content](#adding-content)
- [Customization](#customization)
- [Development Workflow](#development-workflow)
- [Best Practices](#best-practices)
- [Contributing](#contributing)

## Technical Overview

### Tech Stack

- **Frontend Framework**: React 18
- **Routing**: React Router DOM v6
- **Styling**: Tailwind CSS (via CDN)
- **Typography**: Google Fonts (Baloo 2, Bubblegum Sans)
- **Build Tool**: Create React App
- **Language**: JavaScript (ES6+)

### Key Features

- **Code Splitting**: Dynamic imports for optimal bundle size
- **Component-Based**: Modular, reusable React components
- **Data-Driven**: Centralized data files for easy content updates
- **Responsive**: Mobile-first design with Tailwind utilities
- **No Backend**: Static site, no server or database required

## Project Structure

```
kids-activity-hub/
├── public/
│   └── index.html              # HTML entry point, includes Tailwind CDN
│
├── src/
│   ├── App.jsx                 # Main app component with routing setup
│   ├── index.js                # React entry point
│   ├── index.css               # Global styles and Tailwind directives
│   │
│   ├── components/             # React components
│   │   ├── GradeSelector.jsx   # Landing page - displays all grade levels
│   │   ├── Hub.jsx             # Activity hub - shows activities for a grade
│   │   ├── GameSession.jsx     # Main session manager - orchestrates activities
│   │   ├── GenericGame.jsx     # Reusable component for most activities
│   │   ├── SpellingModule.jsx  # Custom component for spelling activity
│   │   └── CompletionScreen.jsx # Celebration screen after completion
│   │
│   ├── config/                 # Configuration files
│   │   ├── grades.js           # Grade level definitions and metadata
│   │   └── activities.js       # Activity configurations and grade mappings
│   │
│   ├── data/                   # Educational content
│   │   ├── spellingData.js     # Word banks organized by letter
│   │   ├── sightWordsData.js   # Fill-in-the-blank sentences
│   │   ├── pronounsData.js     # Pronoun exercises with emojis
│   │   ├── questionsData.js    # Question word prompts
│   │   ├── colorsData.js       # Color and shape data
│   │   ├── shapesData.js       # Shape identification data
│   │   ├── rhymingData.js      # Rhyming word sets
│   │   ├── numbersData.js      # Number recognition data
│   │   ├── daysMonthsData.js   # Calendar learning data
│   │   ├── timeData.js         # Clock reading data
│   │   ├── countriesData.js    # Country flag data
│   │   ├── capitalsData.js     # Country-capital pairs
│   │   ├── solarSystemData.js  # Space facts and questions
│   │   └── chemistryData.js    # Chemistry questions and facts
│   │
│   ├── utils/                  # Helper functions
│   │   ├── dataLoader.js       # Dynamic import functions for data files
│   │   ├── answerChecker.js    # Answer validation logic per activity
│   │   └── gameUtils.js        # Utility functions (randomization, etc.)
│   │
│   └── styles/
│       └── animations.js       # CSS keyframe animations
│
├── CODE_STRUCTURE.md           # Detailed code documentation
├── STYLING_GUIDE.md            # Design system and styling conventions
├── USER_GUIDE.md               # User-facing documentation
├── DEVELOPER.md                # This file
├── README.md                   # Project overview
└── package.json                # Dependencies and scripts
```

## Getting Started

### Prerequisites

- **Node.js**: v14 or higher
- **npm**: v6 or higher (comes with Node.js)
- **Git**: For version control
- **Code Editor**: VS Code recommended

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd kids-activity-hub
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm start
```

The app will open at `http://localhost:3000` and hot-reload on changes.

### Available Scripts

```bash
npm start          # Start development server (port 3000)
npm build          # Create production build
npm test           # Run test suite (if configured)
npm eject          # Eject from Create React App (irreversible)
```

## Architecture

### Routing Structure

Three-tier navigation using React Router:

```
/                                  → GradeSelector
/grade/:gradeId                    → Hub
/grade/:gradeId/activity/:gameId   → GameSession
```

**Example URLs:**
- `/` - Landing page with all grades
- `/grade/kindergarten` - Kindergarten activity hub
- `/grade/kindergarten/activity/spelling` - Spelling activity session

### Component Hierarchy

```
App (BrowserRouter)
├── GradeSelectorWrapper
│   └── GradeSelector
│       └── Grade Cards (navigate to Hub)
│
├── HubWrapper
│   └── Hub
│       ├── Header with Back Button
│       └── Activity Cards (navigate to GameSession)
│
└── GameSession
    ├── SpellingModule (for spelling activity)
    └── GenericGame (for all other activities)
        └── CompletionScreen (when finished)
```

### Data Flow

1. **Configuration** (`config/grades.js`, `config/activities.js`)
   - Defines available grades and activities
   - Maps activities to grades

2. **Dynamic Loading** (`utils/dataLoader.js`)
   - Imports data files on demand
   - Reduces initial bundle size

3. **State Management** (Component State)
   - GameSession manages activity state
   - No global state management (Redux/Context not needed)

4. **Rendering** (`GenericGame.jsx`)
   - Switch statement renders appropriate UI per activity
   - Consistent styling via STYLING_GUIDE.md

### Key Design Patterns

**Data-Driven Components**
```javascript
// Configuration defines behavior
const ACTIVITIES = [
  {id: 'spelling', title: 'Spell & Type', icon: '✏️', grades: ['kindergarten']}
];

// Component reads config
activities.map(activity => <Card {...activity} />)
```

**Dynamic Imports**
```javascript
// Load data only when needed
const data = await import('../data/spellingData.js');
```

**Composition Over Inheritance**
```javascript
// Reusable GenericGame for multiple activities
<GenericGame gameId="math" item={data} onAnswer={handleAnswer} />
```

## Adding Content

### Adding a New Grade Level

**Step 1**: Add to `src/config/grades.js`

```javascript
export const GRADES = [
  // ...existing grades
  {
    id: 'grade7',
    title: '7th Grade',
    icon: '🎯',
    color: 'from-red-400 to-pink-500',
    description: 'Perfect for ages 12-13',
    ageRange: '12-13 years'
  }
];
```

**Step 2**: Tag activities with new grade in `src/config/activities.js`

```javascript
{
  id: 'chemistry',
  grades: ['grade6', 'grade7']  // Add new grade
}
```

### Adding a New Activity

**Step 1**: Create data file `src/data/myActivityData.js`

```javascript
export const myActivityData = [
  {
    question: 'What is 2 + 2?',
    answer: '4',
    options: ['3', '4', '5', '6']
  },
  // More questions...
];
```

**Step 2**: Add to `src/config/activities.js`

```javascript
export const ACTIVITIES = [
  // ...existing activities
  {
    id: 'myactivity',
    title: 'My Activity',
    icon: '🎯',
    color: 'blue',
    description: 'Description here',
    grades: ['grade5', 'grade6']
  }
];
```

**Step 3**: Add to `src/utils/dataLoader.js`

```javascript
export const loadGameData = async (gameId) => {
  switch (gameId) {
    // ...existing cases
    case 'myactivity':
      const { myActivityData } = await import('../data/myActivityData');
      return myActivityData;
    // ...
  }
};
```

**Step 4**: Add to `src/utils/answerChecker.js`

```javascript
export const checkGameAnswer = (gameId, item, selected) => {
  switch(gameId) {
    // ...existing cases
    case 'myactivity':
      isCorrect = selected === item.answer;
      break;
    // ...
  }
};
```

**Step 5**: Add rendering in `src/components/GenericGame.jsx`

```javascript
const renderContent = () => {
  switch(gameId) {
    // ...existing cases
    case 'myactivity':
      return (
        <>
          <div className="text-6xl font-extrabold mb-6">{item.question}</div>
          <div className="grid grid-cols-2 gap-5 max-w-2xl mx-auto">
            {item.options.map((opt, idx) => (
              <button 
                key={idx} 
                onClick={() => onAnswer(opt)} 
                disabled={feedback !== ''}
                className="bg-gradient-to-br from-blue-100 to-blue-200 border-4 border-blue-500 p-6 rounded-3xl text-3xl font-bold hover:scale-105 transition-all shadow-md"
              >
                {opt}
              </button>
            ))}
          </div>
        </>
      );
    // ...
  }
};
```

**Step 6**: (Optional) Add option generation in `src/utils/gameUtils.js`

```javascript
export const generateMyActivityOptions = (allData, selectedData) => {
  return selectedData.map(item => {
    const options = [item.answer];
    // Add wrong answers...
    return {
      ...item,
      options: options.sort(() => Math.random() - 0.5)
    };
  });
};
```

**Step 7**: Update GameSession if needed

```javascript
// In initGame function
else if (gameId === 'myactivity') {
  const selectedItems = selectRandom(rawData, 10);
  data = { items: generateMyActivityOptions(rawData, selectedItems) };
}
```

### Data File Format Examples

**Simple Multiple Choice**
```javascript
export const data = [
  {
    question: 'Question text?',
    answer: 'Correct answer',
    options: ['Option 1', 'Option 2', 'Option 3', 'Option 4']
  }
];
```

**With Emojis/Icons**
```javascript
export const data = [
  {
    emoji: '🍎',
    question: 'What color is this?',
    answer: 'Red',
    options: ['Red', 'Blue', 'Green', 'Yellow']
  }
];
```

**With Educational Facts**
```javascript
export const data = [
  {
    question: 'What is H2O?',
    answer: 'Water',
    options: ['Water', 'Air', 'Fire', 'Earth'],
    fact: 'Water is made of 2 hydrogen atoms and 1 oxygen atom!'
  }
];
```

## Customization

### Styling Customization

See **[STYLING_GUIDE.md](STYLING_GUIDE.md)** for comprehensive styling documentation.

**Quick customization examples:**

**Change background gradient:**
```jsx
// In App.jsx
<div className="min-h-screen bg-gradient-to-br from-blue-200 via-purple-200 to-pink-300">
```

**Change button colors:**
```jsx
// In GenericGame.jsx
className="bg-gradient-to-br from-green-100 to-green-200 border-4 border-green-500"
```

**Adjust timing:**
```javascript
// In GameSession.jsx
const delay = gamesWithFacts.includes(gameId) && isCorrect ? 4500 : 2000;
```

### Adding Custom Animations

Add to `src/styles/animations.js`:

```javascript
export const globalStyles = `
  @keyframes my-animation {
    0% { transform: scale(1); }
    50% { transform: scale(1.2); }
    100% { transform: scale(1); }
  }
  .my-animation {
    animation: my-animation 1s ease-in-out;
  }
`;
```

## Development Workflow

### Branch Strategy

```bash
main          # Production-ready code
develop       # Integration branch
feature/*     # Feature branches
bugfix/*      # Bug fix branches
```

### Making Changes

1. **Create feature branch**
```bash
git checkout -b feature/add-new-activity
```

2. **Make changes**
   - Add/modify files
   - Test locally with `npm start`
   - Verify responsive design

3. **Test thoroughly**
   - Test in multiple browsers
   - Check all grade levels
   - Verify navigation works
   - Test on tablet size

4. **Commit changes**
```bash
git add .
git commit -m "Add new geography activity"
```

5. **Push and create PR**
```bash
git push origin feature/add-new-activity
```

### Testing Checklist

Before committing:

- [ ] Activity loads correctly
- [ ] Questions display properly
- [ ] Answer validation works
- [ ] Progress bar updates
- [ ] Completion screen appears
- [ ] Back navigation works
- [ ] No console errors
- [ ] Responsive on tablet
- [ ] Follows STYLING_GUIDE.md

## Best Practices

### Code Style

**Component Structure**
```jsx
// Imports
import React, { useState } from 'react';

// Component
const MyComponent = ({prop1, prop2}) => {
  // State
  const [state, setState] = useState();
  
  // Handlers
  const handleClick = () => {};
  
  // Render
  return <div>...</div>;
};

// Export
export default MyComponent;
```

**Naming Conventions**
- Components: PascalCase (`GradeSelector.jsx`)
- Functions: camelCase (`checkAnswer`)
- Constants: UPPER_SNAKE_CASE (`ACTIVITIES`)
- Files: camelCase (`dataLoader.js`)

**Data Files**
- Use descriptive names: `chemistryData.js` not `data1.js`
- Export named exports: `export const chemistryData = []`
- Keep data organized and commented

### Performance

**Dynamic Imports**
```javascript
// ✅ Good - lazy load data
const data = await import('../data/bigData.js');

// ❌ Bad - loads everything upfront
import { bigData } from '../data/bigData.js';
```

**Optimize Images/Emojis**
- Use emojis over images when possible
- Keep data files under 100KB
- Minimize dependencies

### Accessibility

- Use semantic HTML
- Ensure color contrast ratios
- Large click targets (touch-friendly)
- Keyboard navigation support
- Screen reader friendly text

### Documentation

When adding features:
- Update CODE_STRUCTURE.md if architecture changes
- Update STYLING_GUIDE.md for new patterns
- Update USER_GUIDE.md if user-facing
- Add inline comments for complex logic

## Contributing

### Contribution Guidelines

1. **Follow existing patterns**
   - Match coding style
   - Use established components
   - Follow naming conventions

2. **Update documentation**
   - README.md for major features
   - USER_GUIDE.md for user-facing changes
   - CODE_STRUCTURE.md for architectural changes
   - STYLING_GUIDE.md for new styles

3. **Test thoroughly**
   - Manual testing across browsers
   - Check responsive design
   - Verify all grade levels
   - Test navigation flows

4. **Write clear commits**
   - Descriptive commit messages
   - One logical change per commit
   - Reference issues if applicable

### Pull Request Process

1. Create feature branch from `develop`
2. Make changes and test locally
3. Update documentation
4. Create PR to `develop`
5. Address review feedback
6. Merge when approved

### Areas for Contribution

**High Priority**
- Additional activities for existing grades
- More questions/content for existing activities
- Accessibility improvements
- Performance optimizations

**Medium Priority**
- New grade levels (7th, 8th)
- Additional science activities
- Math difficulty levels
- Sound effects (optional)

**Low Priority**
- User accounts/progress tracking
- Achievement system
- Themes/customization
- Multiplayer features

## Resources

### Documentation
- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com)
- [Tailwind CSS](https://tailwindcss.com)

### Project Files
- **CODE_STRUCTURE.md** - Detailed code explanations
- **STYLING_GUIDE.md** - Design system and patterns
- **USER_GUIDE.md** - User-facing documentation

### Internal References
- Component architecture: See [Project Structure](#project-structure)
- Data format: See [Adding Content](#adding-content)
- Styling: See [STYLING_GUIDE.md](STYLING_GUIDE.md)

---

**Questions or suggestions?** Feel free to open an issue or contribute!

*Happy coding!* 👨‍💻✨

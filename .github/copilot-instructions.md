# Kids Activity Hub - Copilot Instructions

## Project Overview
A React 18 educational web app with 14 interactive learning games for grades K-6. Static site (no backend), uses React Router v6, Tailwind CSS via CDN, and dynamic imports for code splitting.

## Architecture Pattern
**Three-layer routing structure:**
1. `/` → `GradeSelector` (landing page with all grades)
2. `/grade/:gradeId` → `Hub` (activity grid for selected grade)
3. `/grade/:gradeId/activity/:gameId` → `GameSession` (game orchestrator)

`GameSession` dynamically loads data via `dataLoader.js`, then renders either:
- `SpellingModule` (specialized letter-selection UI for spelling)
- `GenericGame` (reusable component for all other 13 activities)

## Key Conventions

### Component Communication
- Navigation uses `useNavigate()` from react-router-dom, never `<Link>` components
- All state management is local (useState) - no Redux/Context
- Game logic flows: `GameSession` → loads data → passes to game components → validates via `answerChecker.js`

### Data Files (`src/data/`)
All data exports follow pattern: `export const {gameName}Data = {...}`
- Spelling uses nested object by letter: `{A: [{word, emoji}], B: [...]}`
- Math generates problems dynamically (no data file)
- Multiple-choice games use arrays of objects with `answer` property
- Activities with facts (chemistry, solarsystem) include `fact` property shown on correct answers

### Adding New Activities
1. Create data file in `src/data/` following naming pattern
2. Add entry to `ACTIVITIES` array in `src/config/activities.js` with: `{id, title, icon, color, description, grades: ['kindergarten', 'grade1']}`
3. Add case to `loadGameData()` switch in `src/utils/dataLoader.js`
4. Add validation case to `checkGameAnswer()` in `src/utils/answerChecker.js`
5. If game needs special option generation, add function to `src/utils/gameUtils.js` (see `generateCountryOptions`)

### Styling System
- **Always** use Tailwind classes, never custom CSS except animations
- Activity buttons use color from config: `from-{color}-100 to-{color}-200 border-{color}-500`
- Standard button pattern: `bg-gradient-to-r from-pink-500 to-orange-400 text-white px-8 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all`
- Progress bars: `bg-gray-200` wrapper with `bg-gradient-to-r from-green-400 to-yellow-300` fill
- Feedback states: green border for correct, red background for incorrect
- Font families: `font-['Bubblegum_Sans']` for titles, default for body

### Game Feedback Timing
- Standard games: 2-second delay after answer before next question
- Educational games (chemistry, solarsystem): 4.5 seconds to allow reading facts
- Implemented via `setTimeout()` in `GameSession.jsx` checkAnswer function

## Development Commands
```bash
npm start        # Starts dev server on localhost:3000
npm run build    # Production build to /build
npm test         # Runs tests (minimal usage in project)
```

## Critical Implementation Details
- **Dynamic imports** for all data files enable code splitting - use `await import()` pattern
- **Case-insensitive matching** for text-based answers: `.toLowerCase()` comparison
- **Spelling is unique**: doesn't use `selectRandom()` - preserves full letter-organized structure
- **Math is unique**: no data file - generates problems using `generateMathProblems()` utility
- **GenericGame handles 13 different game types** via conditional rendering based on `gameId`
- Activities assigned to grades in `grades` array property - one activity can appear in multiple grades

## File Organization Logic
- `/components` → React components only
- `/config` → Static configuration (activities, grades)
- `/data` → Educational content arrays/objects
- `/utils` → Pure functions (no React hooks)
- `/styles` → Only `animations.js` with CSS keyframe strings

## Documentation References
See `DEVELOPER.md` for adding content, `STYLING_GUIDE.md` for design patterns, `CODE_STRUCTURE.md` for component details.

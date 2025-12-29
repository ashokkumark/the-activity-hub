# Kids Activity Hub - Styling Guide

## Design System Overview
This document captures the consistent styling decisions across the application to ensure a cohesive, child-friendly user experience.

## Color Palette
- **Primary Pink**: `text-pink-500` - Used for main headings and branding
- **Gradient Buttons**: `from-pink-500 to-orange-400` - Primary action buttons
- **Back Buttons**: `from-purple-500 to-blue-500` - Navigation buttons
- **Success Green**: `bg-green-100`, `border-green-500` - Correct feedback
- **Error Red**: `bg-red-500`, `border-red-500` - Incorrect feedback

## Typography
- **Game Titles**: `text-4xl font-['Bubblegum_Sans'] text-pink-500`
- **Questions**: `text-6xl font-extrabold` (large, bold for readability)
- **Emojis**: `text-9xl` (extra large for visual appeal)
- **Options**: `text-3xl font-bold` (clear, readable buttons)

## Component Patterns

### Game Header
```jsx
<div className="bg-white rounded-2xl p-6 mb-6 shadow-lg flex justify-between items-center">
  <h2 className="text-4xl font-['Bubblegum_Sans'] text-pink-500">
    {icon} {title}
  </h2>
  <button className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-xl font-bold text-lg shadow-lg hover:scale-105 transition-all">
    ← Back
  </button>
</div>
```

### Progress Bar
```jsx
<div className="bg-gray-200 h-9 rounded-full overflow-hidden shadow-inner mb-6">
  <div className="bg-gradient-to-r from-green-400 to-yellow-300 h-full flex items-center justify-end pr-4 text-white font-bold transition-all duration-500" 
       style={{width: `${(completed / total) * 100}%`}}>
    {completed}/{total}
  </div>
</div>
```

### Content Card
```jsx
<div className="bg-white rounded-3xl p-10 shadow-lg text-center">
  {/* Game content here */}
</div>
```

### Multiple Choice Buttons
Each game has its own color scheme but follows this pattern:
```jsx
<button 
  onClick={() => onAnswer(option)}
  disabled={feedback !== ''}
  className="bg-gradient-to-br from-{color}-100 to-{color}-200 border-4 border-{color}-500 p-6 rounded-3xl text-3xl font-bold hover:scale-105 transition-all shadow-md"
>
  {option}
</button>
```

Game-specific button colors:
- **Math**: `blue` (from-blue-100 to-blue-200, border-blue-500)
- **Sight Words**: `blue`
- **Pronouns**: `purple`
- **Questions**: `orange`
- **Colors**: `pink`
- **Rhyming**: `cyan`
- **Numbers**: `indigo`
- **Days/Months**: `teal`
- **Time**: `rose`
- **Countries**: `emerald`
- **Capitals**: `violet`
- **Solar System**: `indigo`

### Completion Screen
```jsx
<div className="bg-white rounded-3xl p-16 shadow-lg text-center">
  <div className="text-10xl mb-6 rotate-trophy">🏆</div>
  <h2 className="text-5xl text-pink-500 font-extrabold mb-6">Amazing Work!</h2>
  <div className="text-6xl mb-8">⭐⭐⭐⭐⭐</div>
  <div className="flex gap-4 justify-center flex-wrap">
    <button className="bg-gradient-to-r from-pink-500 to-orange-400 text-white px-8 py-4 rounded-2xl text-2xl font-bold shadow-lg hover:scale-105 transition-all">
      Play Again
    </button>
  </div>
</div>
```

## Animation Classes
- **hover:scale-105**: Subtle grow on hover
- **hover:scale-110**: More prominent grow for special buttons
- **transition-all**: Smooth transitions for all properties
- **wiggle-emoji**: Animated emoji wiggle (defined in animations.js)
- **shake-anim**: Shake animation for incorrect answers
- **pop-in**: Pop-in animation for correct feedback
- **rotate-trophy**: Rotating trophy animation
- **animate-pulse**: Pulsing animation for special buttons

## Spacing & Layout
- **Container**: `container mx-auto px-4 py-8 max-w-4xl`
- **Card Padding**: `p-10` for content cards, `p-6` for headers
- **Button Grid**: `grid grid-cols-2 gap-5 max-w-2xl mx-auto` (2 columns for options)
- **Margins**: `mb-6` for sections, `mb-8` for major elements

## Accessibility
- Large text sizes (3xl-6xl) for easy reading
- High contrast colors
- Clear hover states (scale transformations)
- Disabled state for buttons during feedback
- Focus states for inputs

## Responsive Design
- Grid adapts with Tailwind responsive utilities
- `max-w-4xl` container prevents excessive width on large screens
- Flexible button grids with `gap-` utilities
- Text wrapping with `flex-wrap` for button groups

## Best Practices
1. Always use rounded corners (`rounded-2xl`, `rounded-3xl`)
2. Add shadows for depth (`shadow-lg`, `shadow-md`)
3. Use gradients for visual interest
4. Include hover effects for interactivity
5. Maintain consistent spacing between elements
6. Use emojis generously for child-friendly appeal
7. Keep feedback immediate and visual (colors + text)

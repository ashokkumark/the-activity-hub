// Activity configuration for all games
export const ACTIVITIES = [
  {id: 'spelling', title: 'Spell & Type', icon: '✏️', color: 'yellow', description: 'Learn to spell words with fun pictures!', grades: ['kindergarten']},
  {id: 'math', title: 'Simple Math', icon: '🔢', color: 'blue', description: 'Practice addition and subtraction!', grades: ['kindergarten', 'grade1']},
  {id: 'sightwords', title: 'Sight Words', icon: '📖', color: 'green', description: 'Fill in the blanks with common words!', grades: ['kindergarten', 'grade1']},
  {id: 'pronouns', title: 'Pronouns', icon: '👤', color: 'purple', description: 'Learn he, she, it, they and more!', grades: ['kindergarten', 'grade1']},
  {id: 'questions', title: 'Questions', icon: '❓', color: 'orange', description: 'Practice asking questions!', grades: ['kindergarten', 'grade1']},
  {id: 'colors', title: 'Colors & Shapes', icon: '🎨', color: 'pink', description: 'Identify colors and shapes!', grades: ['kindergarten']},
  {id: 'rhyming', title: 'Rhyming Words', icon: '🔤', color: 'cyan', description: 'Find words that rhyme!', grades: ['kindergarten', 'grade1']},
  {id: 'numbers', title: 'Number Recognition', icon: '🔢', color: 'indigo', description: 'Count and identify numbers 1-10!', grades: ['kindergarten']},
  {id: 'daysmonths', title: 'Days & Months', icon: '📅', color: 'teal', description: 'Learn days of the week and months!', grades: ['kindergarten', 'grade1']},
  {id: 'time', title: 'Telling Time', icon: '⏰', color: 'rose', description: 'Learn to read the clock!', grades: ['kindergarten', 'grade1', 'grade2']},
  {id: 'countries', title: 'Country Flags', icon: '🌍', color: 'emerald', description: 'Learn flags of different countries!', grades: ['kindergarten', 'grade1', 'grade2']},
  {id: 'capitals', title: 'World Capitals', icon: '🏛️', color: 'violet', description: 'Match countries with their capital cities!', grades: ['grade5']},
  {id: 'solarsystem', title: 'Solar System', icon: '🪐', color: 'indigo', description: 'Explore planets and space facts!', grades: ['grade4']},
  {id: 'chemistry', title: 'Chemistry Lab', icon: '🧪', color: 'purple', description: 'Discover elements, reactions, and scientific concepts!', grades: ['grade6']}
];

// Helper function to get activities by grade
export const getActivitiesByGrade = (gradeId) => {
  return ACTIVITIES.filter(activity => activity.grades.includes(gradeId));
};

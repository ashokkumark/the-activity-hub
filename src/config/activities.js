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
  {id: 'solarsystem', title: 'Solar System', icon: '🪐', color: 'indigo', description: 'Explore planets and space facts!', grades: ['grade4']},
  {id: 'chemistry', title: 'Chemistry Lab', icon: '🧪', color: 'purple', description: 'Discover elements, reactions, and scientific concepts!', grades: ['grade5']},
  {id: 'storysequencing', title: 'Story Sequencing', icon: '📖', color: 'amber', description: 'Put the pictures in order to tell a story!', grades: ['kindergarten', 'grade1']},
  {id: 'antonyms',        title: 'Opposites',        icon: '↔️',  color: 'rose',   description: 'Find the word that means the opposite!',       grades: ['grade1', 'grade2', 'grade3']},
  {id: 'synonyms',        title: 'Same Meaning',     icon: '🔁',  color: 'sky',    description: 'Find the word that means the same thing!',     grades: ['grade2', 'grade3']},
  {id: 'oddoneout',       title: 'Odd One Out',       icon: '🔍',  color: 'orange', description: 'Which one does NOT belong in the group?',      grades: ['grade1', 'grade2', 'grade3']},
  {id: 'comprehension1',  title: 'Reading – Level 1', icon: '📚',  color: 'lime',   description: 'Read a short passage and answer questions!',   grades: ['grade1', 'grade2']},
  {id: 'comprehension2',  title: 'Reading – Level 2', icon: '📘',  color: 'teal',   description: 'Read passages and think carefully to answer!',  grades: ['grade3', 'grade4']},
  {id: 'syllables',       title: 'Syllables',         icon: '🔣',  color: 'violet', description: 'Count the syllables in each word!',             grades: ['grade1', 'grade2', 'grade3']},
  {id: 'sentencefix',     title: 'Sentence Fix',      icon: '✍️',  color: 'fuchsia',description: 'Pick the correctly written sentence!',          grades: ['grade2', 'grade3', 'grade4']},
];

// Helper function to get activities by grade
export const getActivitiesByGrade = (gradeId) => {
  return ACTIVITIES.filter(activity => activity.grades.includes(gradeId));
};

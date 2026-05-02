// Check if the answer is correct based on game type
export const checkGameAnswer = (gameId, item, selected) => {
  let isCorrect = false;

  switch(gameId) {
    case 'math':
      isCorrect = selected === item.answer;
      break;
    case 'spelling':
      isCorrect = selected.toLowerCase() === item.word.toLowerCase();
      break;
    case 'sightwords':
    case 'pronouns':
    case 'questions':
    case 'daysmonths':
      isCorrect = selected.toLowerCase() === item.answer.toLowerCase();
      break;
    case 'time':
      isCorrect = selected === item.time;
      break;
    case 'rhyming':
      isCorrect = selected === item.answer;
      break;
    case 'colors':
      isCorrect = selected === item.name;
      break;
    case 'numbers':
      isCorrect = selected === item.number;
      break;
    case 'countries':
      isCorrect = selected === item.name;
      break;
    case 'capitals':
      isCorrect = selected.toLowerCase() === item.capital.toLowerCase();
      break;
    case 'solarsystem':
      isCorrect = selected.toLowerCase() === item.answer.toLowerCase();
      break;
    case 'chemistry':
      isCorrect = selected.toLowerCase() === item.answer.toLowerCase();
      break;
    case 'storysequencing':
      // Compare the user's sequence array against correct order
      isCorrect = JSON.stringify(selected) === JSON.stringify(item.correctOrder);
      break;
    case 'antonyms':
    case 'synonyms':
    case 'oddoneout':
    case 'comprehension1':
    case 'comprehension2':
    case 'syllables':
    case 'sentencefix':
      isCorrect = selected.toLowerCase() === item.answer.toLowerCase();
      break;
    default:
      isCorrect = false;
  }

  return isCorrect;
};

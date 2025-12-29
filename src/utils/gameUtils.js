// Utility function to select random items from an array
export const selectRandom = (array, count) => {
  const shuffled = [...array].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, array.length));
};

// Generate random math problems
export const generateMathProblems = (count = 5) => {
  const problems = [];
  for (let i = 0; i < count; i++) {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    const operation = Math.random() > 0.5 ? '+' : '-';
    const answer = operation === '+' ? num1 + num2 : Math.max(num1, num2) - Math.min(num1, num2);
    const question = operation === '+' ? `${num1} + ${num2} = ?` : `${Math.max(num1, num2)} - ${Math.min(num1, num2)} = ?`;
    const options = [answer];
    while (options.length < 4) {
      const wrong = answer + Math.floor(Math.random() * 10) - 5;
      if (wrong > 0 && !options.includes(wrong)) options.push(wrong);
    }
    problems.push({question, answer, options: options.sort(() => Math.random() - 0.5)});
  }
  return problems;
};

// Generate country options dynamically
export const generateCountryOptions = (countries, selectedCountries) => {
  return selectedCountries.map(country => {
    const options = [country.name];
    const otherCountries = countries.filter(c => c.name !== country.name);
    
    // Add 3 random wrong answers
    while (options.length < 4) {
      const randomCountry = otherCountries[Math.floor(Math.random() * otherCountries.length)];
      if (!options.includes(randomCountry.name)) {
        options.push(randomCountry.name);
      }
    }
    
    // Return country with shuffled options
    return {
      ...country,
      options: options.sort(() => Math.random() - 0.5)
    };
  });
};

// Generate capital options dynamically
export const generateCapitalOptions = (capitals, selectedCapitals) => {
  return selectedCapitals.map(item => {
    const options = [item.capital];
    const otherCapitals = capitals.filter(c => c.capital !== item.capital);
    
    // Add 3 random wrong answers
    while (options.length < 4) {
      const randomCapital = otherCapitals[Math.floor(Math.random() * otherCapitals.length)];
      if (!options.includes(randomCapital.capital)) {
        options.push(randomCapital.capital);
      }
    }
    
    // Return item with shuffled options
    return {
      ...item,
      options: options.sort(() => Math.random() - 0.5)
    };
  });
};

// Generate solar system question options dynamically
export const generateSolarSystemOptions = (allQuestions, selectedQuestions) => {
  return selectedQuestions.map(item => {
    const options = [item.answer];
    const otherQuestions = allQuestions.filter(q => q.answer !== item.answer);
    
    // Add 3 random wrong answers
    while (options.length < 4) {
      const randomQuestion = otherQuestions[Math.floor(Math.random() * otherQuestions.length)];
      if (!options.includes(randomQuestion.answer)) {
        options.push(randomQuestion.answer);
      }
    }
    
    // Return item with shuffled options
    return {
      ...item,
      options: options.sort(() => Math.random() - 0.5)
    };
  });
};

// Generate chemistry question options dynamically
export const generateChemistryOptions = (allQuestions, selectedQuestions) => {
  return selectedQuestions.map(item => {
    const options = [item.answer];
    const otherQuestions = allQuestions.filter(q => q.answer !== item.answer);
    
    // Add 3 random wrong answers
    while (options.length < 4) {
      const randomQuestion = otherQuestions[Math.floor(Math.random() * otherQuestions.length)];
      if (!options.includes(randomQuestion.answer)) {
        options.push(randomQuestion.answer);
      }
    }
    
    // Return item with shuffled options
    return {
      ...item,
      options: options.sort(() => Math.random() - 0.5)
    };
  });
};



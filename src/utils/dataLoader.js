export const loadGameData = async (gameId) => {
  switch (gameId) {
    case 'spelling':
      const { spellingData } = await import('../data/spellingData');
      return spellingData;
    case 'sightwords':
      const { sightWordsData } = await import('../data/sightWordsData');
      return sightWordsData;
    case 'pronouns':
      const { pronounsData } = await import('../data/pronounsData');
      return pronounsData;
    case 'questions':
      const { questionsData } = await import('../data/questionsData');
      return questionsData;
    case 'colors':
      const { colorsData } = await import('../data/colorsData');
      return colorsData;
    case 'rhyming':
      const { rhymingData } = await import('../data/rhymingData');
      return rhymingData;
    case 'numbers':
      const { numbersData } = await import('../data/numbersData');
      return numbersData;
    case 'daysmonths':
      const { daysMonthsData } = await import('../data/daysMonthsData');
      return daysMonthsData;
    case 'time':
      const { timeData } = await import('../data/timeData');
      return timeData;
    case 'countries':
      const { countriesData } = await import('../data/countriesData');
      return countriesData;
    case 'capitals':
      const { capitalsData } = await import('../data/capitalsData');
      return capitalsData;
    case 'solarsystem':
      const { solarSystemData } = await import('../data/solarSystemData');
      return solarSystemData;
    case 'chemistry':
      const { chemistryData } = await import('../data/chemistryData');
      return chemistryData;
    default:
      return null;
  }
};

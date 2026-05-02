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
    case 'storysequencing':
      const { storySequencingData } = await import('../data/storySequencingData');
      return storySequencingData;
    case 'antonyms':
      const { antonymsData } = await import('../data/antonymsData');
      return antonymsData;
    case 'synonyms':
      const { synonymsData } = await import('../data/synonymsData');
      return synonymsData;
    case 'oddoneout':
      const { oddOneOutData } = await import('../data/oddOneOutData');
      return oddOneOutData;
    case 'comprehension1':
      const { comprehension1Data } = await import('../data/comprehension1Data');
      return comprehension1Data;
    case 'comprehension2':
      const { comprehension2Data } = await import('../data/comprehension2Data');
      return comprehension2Data;
    case 'syllables':
      const { syllablesData } = await import('../data/syllablesData');
      return syllablesData;
    case 'sentencefix':
      const { sentenceFixData } = await import('../data/sentenceFixData');
      return sentenceFixData;
    default:
      return null;
  }
};

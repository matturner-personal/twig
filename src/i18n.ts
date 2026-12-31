import type { Language, LocalizedText } from './types/tree'

export const languageStorageKey = 'twig-language'

export const languages: Language[] = ['en', 'cz']

export const uiText = {
  en: {
    tagline: 'one tree at a time',
    allTrees: 'All trees',
    navigation: 'Main navigation',
    tabs: {
      picture: 'Picture',
      notes: 'Notes',
      shuffle: 'Shuffle',
      trees: 'Trees',
      quiz: 'Quiz',
    },
    quiz: {
      question: 'Which tree is this?',
      hint: 'Pick a name below.',
      right: 'Right!',
      wrong: 'Not this time.',
      score: (right: number, asked: number) => `${right} right out of ${asked}`,
      learnMore: 'About this tree',
      next: 'Next one',
      imageAlt: 'Illustration of the tree to name',
    },
    visits: {
      title: 'Privacy',
      note: 'Visits are counted, without cookies or names.',
      leaveOut: 'Leave me out',
      countAgain: 'You’re left out. Count me again',
    },
    treePage: 'This tree',
    onThePlate: 'On the plate',
    fieldNote: 'Field note',
    family: 'Family',
    habitat: 'Habitat',
    seasonalClue: 'Seasonal clue',
    recognitionTips: 'Recognition tips',
    noTree: 'No tree record could be found.',
    comingSoonTitle: 'Twig coming soon',
    comingSoonText:
      'The field note is ready. The branch illustration is still being pressed.',
    missingLabels: 'Annotations will appear once this twig illustration is added.',
    languageToggle: 'Language',
  },
  cz: {
    tagline: 'jeden strom po druhém',
    allTrees: 'Všechny stromy',
    navigation: 'Hlavní navigace',
    tabs: {
      picture: 'Obrázek',
      notes: 'Poznámky',
      shuffle: 'Další',
      trees: 'Stromy',
      quiz: 'Kvíz',
    },
    quiz: {
      question: 'Který strom to je?',
      hint: 'Vyberte název níže.',
      right: 'Správně!',
      wrong: 'Tentokrát ne.',
      score: (right: number, asked: number) => `Skóre ${right} z ${asked}`,
      learnMore: 'O tomto stromu',
      next: 'Další otázka',
      imageAlt: 'Ilustrace stromu k určení',
    },
    visits: {
      title: 'Soukromí',
      note: 'Počítáme návštěvy, bez cookies a bez jmen.',
      leaveOut: 'Mě nepočítat',
      countAgain: 'Vás nepočítáme. Zase počítat',
    },
    treePage: 'Tento strom',
    onThePlate: 'Na obrázku',
    fieldNote: 'Terénní poznámka',
    family: 'Čeleď',
    habitat: 'Stanoviště',
    seasonalClue: 'Sezónní vodítko',
    recognitionTips: 'Rozpoznávací znaky',
    noTree: 'Záznam stromu se nepodařilo najít.',
    comingSoonTitle: 'Větvička se připravuje',
    comingSoonText:
      'Terénní poznámka je hotová. Ilustrace větvičky se ještě lisuje.',
    missingLabels: 'Popisky se objeví, až bude ilustrace větvičky doplněna.',
    languageToggle: 'Jazyk',
  },
} as const

export const getText = (text: LocalizedText, language: Language) =>
  text[language] || text.en

export const isLanguage = (value: string | null): value is Language =>
  value === 'en' || value === 'cz'

export const UKMEC_METHODS = [
  {
    id: 'coc',
    short: 'COC',
    name: 'Combined oral contraception',
    badgeClasses: 'border-primary-200 dark:border-primary-900/40',
    activeClasses: 'border-primary-600 bg-primary-50 text-primary-700 dark:border-primary-900/60 dark:bg-primary-900/20 dark:text-primary-300'
  },
  {
    id: 'pop',
    short: 'POP',
    name: 'Progestogen-only pill',
    badgeClasses: 'border-primary-200 dark:border-primary-900/40',
    activeClasses: 'border-primary-600 bg-primary-50 text-primary-700 dark:border-primary-900/60 dark:bg-primary-900/20 dark:text-primary-300'
  },
  {
    id: 'imp',
    short: 'IMP',
    name: 'Etonogestrel implant',
    badgeClasses: 'border-primary-200 dark:border-primary-900/40',
    activeClasses: 'border-primary-600 bg-primary-50 text-primary-700 dark:border-primary-900/60 dark:bg-primary-900/20 dark:text-primary-300'
  },
  {
    id: 'dmpa',
    short: 'DMPA',
    name: 'Depot medroxyprogesterone (injection)',
    badgeClasses: 'border-primary-200 dark:border-primary-900/40',
    activeClasses: 'border-primary-600 bg-primary-50 text-primary-700 dark:border-primary-900/60 dark:bg-primary-900/20 dark:text-primary-300'
  },
  {
    id: 'cuiud',
    short: 'Cu-IUD',
    name: 'Copper intrauterine device',
    badgeClasses: 'border-primary-200 dark:border-primary-900/40',
    activeClasses: 'border-primary-600 bg-primary-50 text-primary-700 dark:border-primary-900/60 dark:bg-primary-900/20 dark:text-primary-300'
  },
  {
    id: 'lngius',
    short: 'LNG-IUS',
    name: 'Levonorgestrel intrauterine system',
    badgeClasses: 'border-primary-200 dark:border-primary-900/40',
    activeClasses: 'border-primary-600 bg-primary-50 text-primary-700 dark:border-primary-900/60 dark:bg-primary-900/20 dark:text-primary-300'
  }
]

// Sample dataset for demonstration purposes only. Verify categories against official guidance.
export const UKMEC_CONDITIONS = [
  {
    id: 'migraine-aura',
    name: 'Migraine with aura',
    synonyms: ['visual aura', 'neurological aura'],
    notes: 'History of migraine with aura at any age.',
    categories: {
      coc: { category: 4, summary: 'Unacceptable risk.' },
      pop: { category: 2, summary: 'Generally safe.' },
      imp: { category: 2, summary: 'Generally safe.' },
      dmpa: { category: 2, summary: 'Generally safe.' },
      cuiud: { category: 1, summary: 'No restriction.' },
      lngius: { category: 1, summary: 'No restriction.' }
    }
  },
  {
    id: 'smoking-over35',
    name: 'Smoking age ≥35 years',
    synonyms: ['tobacco use'],
    categories: {
      coc: { category: 3, summary: 'Risks usually outweigh advantages; category 4 if ≥15 cigarettes/day.', clarifications: 'If ≥15 cigarettes/day: treat as category 4.' },
      pop: { category: 1 },
      imp: { category: 1 },
      dmpa: { category: 1 },
      cuiud: { category: 1 },
      lngius: { category: 1 }
    }
  },
  {
    id: 'postpartum-breastfeeding-6w',
    name: 'Postpartum <6 weeks (breastfeeding)',
    categories: {
      coc: { category: 4, summary: 'Unacceptable risk in first 6 weeks postpartum when breastfeeding.' },
      pop: { category: 2 },
      imp: { category: 2 },
      dmpa: { category: 2 },
      cuiud: { category: 2, summary: 'Consider timing and expulsion risk.' },
      lngius: { category: 2, summary: 'Consider timing and expulsion risk.' }
    }
  },
  {
    id: 'hypertension-140-159-90-99',
    name: 'Hypertension (SBP 140–159 or DBP 90–99)',
    categories: {
      coc: { category: 3 },
      pop: { category: 1 },
      imp: { category: 1 },
      dmpa: { category: 2 },
      cuiud: { category: 1 },
      lngius: { category: 1 }
    }
  },
  {
    id: 'bmi-30-plus',
    name: 'BMI ≥30 kg/m²',
    categories: {
      coc: { category: 2 },
      pop: { category: 1 },
      imp: { category: 1 },
      dmpa: { category: 1 },
      cuiud: { category: 1 },
      lngius: { category: 1 }
    }
  },
  {
    id: 'breast-cancer-current',
    name: 'Current breast cancer',
    categories: {
      coc: { category: 4 },
      pop: { category: 4 },
      imp: { category: 4 },
      dmpa: { category: 4 },
      cuiud: { category: 1 },
      lngius: { category: 4 }
    }
  },
  {
    id: 'age-under-18',
    name: 'Adolescent (<18 years)',
    notes: 'Skeletal maturity considerations for DMPA.',
    categories: {
      coc: { category: 1 },
      pop: { category: 1 },
      imp: { category: 1 },
      dmpa: { category: 2, summary: 'Consider effect on bone mineral density.' },
      cuiud: { category: 1 },
      lngius: { category: 1 }
    }
  },
  {
    id: 'postpartum-nobreast-21-42d',
    name: 'Postpartum 21–42 days (not breastfeeding)',
    categories: {
      coc: { category: 2, summary: 'If additional VTE risk factors present: category 3.' },
      pop: { category: 1 },
      imp: { category: 1 },
      dmpa: { category: 1 },
      cuiud: { category: 1 },
      lngius: { category: 1 }
    }
  },
  {
    id: 'postpartum-6w-plus',
    name: 'Postpartum ≥6 weeks',
    categories: {
      coc: { category: 2 },
      pop: { category: 1 },
      imp: { category: 1 },
      dmpa: { category: 1 },
      cuiud: { category: 1 },
      lngius: { category: 1 }
    }
  }
]
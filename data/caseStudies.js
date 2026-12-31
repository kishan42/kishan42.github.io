import { papers } from '@/data/profile';

// One entry per page at /projects/<slug>/. The order is also the "next project" order.
export const caseStudies = [
  {
    slug: 'speech-translation-app',
    title: 'Offline Speech-to-Speech Translation App',
    summary:
      'An Android app that listens in one Indian language and speaks the translation in another, with no internet connection.',
    facts: [
      { label: 'Role', value: 'Technical Consultant, GreenAI Services' },
      { label: 'Period', value: '2026 – present' },
      { label: 'Built with', value: 'On-device speech recognition, translation and text-to-speech' },
      { label: 'Source', value: 'Company project, not public' },
    ],
    stats: [
      { value: '22', label: 'Indian languages' },
      { value: '462', label: 'language directions tested on a phone' },
      { value: '2.7 s', label: 'median wait, Gujarati to Hindi' },
    ],
    sections: [
      {
        title: 'The problem',
        body: [
          'Two people who speak different Indian languages often have no shared language to fall back on. Many translation apps need a good connection and send the speaker\u2019s voice to a server. That rules them out in places with weak coverage, and for conversations that should stay private.',
        ],
      },
      {
        title: 'My role',
        body: [
          'I designed the end-to-end pipeline that runs on the phone, and trained lightweight text-to-speech models for the Indian languages it speaks.',
        ],
      },
      {
        title: 'The approach',
        body: ['Everything happens on the phone, one step after another:'],
        steps: [
          'Recognise the speech and turn it into text',
          'Translate the text into the other language',
          'Speak the translation aloud',
        ],
        after:
          'Running offline sets the limits. Every model has to be small enough to ship with the app and fast enough on a phone to keep a conversation going.',
      },
      {
        title: 'The result',
        body: [
          'All 462 language directions ran on a real Android phone without a crash. In a live microphone test from Gujarati to Hindi, the translation finished playing a median 2.7 seconds after the speaker stopped.',
        ],
      },
      {
        title: 'Limitations',
        bullets: [
          'Accuracy is not equal across languages. It is weaker for some languages with less training data.',
          'The 2.7 second figure covers one language direction and 15 spoken sentences, so other directions may differ.',
        ],
      },
    ],
    links: [],
    note: 'This is a GreenAI Services project, so the page leaves out technical details.',
  },
  {
    slug: 'gujarati-marathi-translation',
    title: 'Gujarati–Marathi Translation: Small Model or Large?',
    summary:
      'With only 28,000 sentence pairs, is it better to train a small translation model from scratch or adapt one with three billion parameters? We tried both. The small one ranked first in its category.',
    facts: [
      { label: 'Role', value: 'First author, with Bhargav Dave and Prasenjit Majumder' },
      { label: 'Where', value: 'COILD-INDIC-MT shared task, ICON 2026' },
      { label: 'Built with', value: 'Transformers, LoRA, NLLB-200, IndicTrans2, MADLAD-400' },
      { label: 'Status', value: 'Paper accepted, #504' },
    ],
    stats: [
      { value: '1st', label: 'of 8 entries, both directions, trained from scratch' },
      { value: '18M', label: 'parameters in the winning model' },
      { value: '2nd', label: 'of 6 teams where large pretrained models were allowed' },
    ],
    sections: [
      {
        title: 'The problem',
        body: [
          'Translation between two Indian languages often goes through English or Hindi, which adds errors along the way. Translating directly avoids that, but most Indian language pairs have little parallel text to learn from. Here there were 28,000 sentence pairs.',
        ],
      },
      {
        title: 'The approach',
        body: [
          'We compared two routes on the same data and the same hidden test set, which the organizers scored.',
        ],
        bullets: [
          'From scratch: three Transformers with 12, 18 and 49 million parameters, trained only on the released data.',
          'Adapted: three pretrained translation models (IndicTrans2, MADLAD-400 and NLLB-200 3.3B), fine-tuned with LoRA so that under 1% of their weights change.',
        ],
      },
      {
        title: 'The result',
        body: [
          'The 18M model beat the best run from any other team in the from-scratch category by about 1.6 points in both directions. Adapting NLLB-200 added another 3.6 to 4.0 points, but it has about 180 times the parameters and takes 2.8 times as long to translate.',
        ],
        table: {
          caption: 'Official test scores (chrF++, higher is better)',
          head: ['System', 'Parameters', 'Gujarati to Marathi', 'Marathi to Gujarati'],
          rows: [
            ['Our model, from scratch', '18M', '53.1', '52.9'],
            ['Best other team, from scratch', 'not reported', '51.6', '51.3'],
            ['Our NLLB-200 with LoRA', '3.36B', '56.8', '57.0'],
            ['Best other team, any model', 'not reported', '68.3', '68.9'],
          ],
          highlight: 0,
        },
      },
      {
        title: 'What I learned',
        body: [
          'Bigger was not automatically better. Our 49M model scored below the 18M one, though it also received fewer training updates. For a device with little memory or a tight time limit, the small model is the better trade-off. Where accuracy matters most, the adapted large model is worth its cost.',
        ],
      },
      {
        title: 'Limitations',
        bullets: [
          'Each system was trained once, so we cannot say how much scores vary between runs.',
          'We used automatic metrics only, with no human evaluation. The metrics sometimes disagreed about which system was better.',
          'Every system scored 6 to 9 points lower on the hidden test set than in development. Sentence length explains only a small part of that.',
        ],
      },
    ],
    links: papers[0].links,
  },
  {
    slug: 'cross-lingual-math-retrieval',
    title: 'Finding Hindi Math Answers from English Questions',
    summary:
      'A two-step search system that takes a math question in English and finds matching content in Hindi. It ranked first at FIRE 2025 on all three official metrics.',
    facts: [
      { label: 'Role', value: 'First author, equal contribution with Parth Patel' },
      { label: 'Where', value: 'CLMIR shared task, FIRE 2025' },
      { label: 'Built with', value: 'BM25 (Pyserini), Gemma 3, GPT-4 for query translation' },
      { label: 'Status', value: 'Published, CEUR-WS Vol. 4173' },
    ],
    stats: [
      { value: '1st', label: 'on all three official metrics' },
      { value: '+47%', label: 'nDCG@50 over keyword search alone' },
      { value: '39,862', label: 'Hindi documents searched' },
    ],
    sections: [
      {
        title: 'The problem',
        body: [
          'Most math search tools work only in English, which leaves out many students who learn in Hindi. Math is also hard to search. The same idea can be written with different words and symbols, so matching keywords is not enough.',
        ],
      },
      {
        title: 'The approach',
        body: ['We kept the fast, simple method for the first pass and used a language model only where it helps:'],
        steps: [
          'Translate the English question into Hindi and leave the formulas unchanged',
          'Use BM25 keyword search to pull 100 candidates from 39,862 documents',
          'Ask Gemma 3 whether each candidate is relevant, and use its confidence as a score',
          'Return the 50 best results',
        ],
        after: 'The language model was used as it is, with no fine-tuning.',
      },
      {
        title: 'The result',
        body: [
          'Re-ranking improved every metric, and the larger Gemma model helped more than the smaller one.',
        ],
        table: {
          caption: 'Scores on 50 test questions (higher is better)',
          head: ['System', 'nDCG@50', 'P@10', 'MAP'],
          rows: [
            ['BM25 keyword search', '0.223', '0.072', '0.100'],
            ['BM25 + Gemma 3 4B', '0.303', '0.114', '0.176'],
            ['BM25 + Gemma 3 12B', '0.326', '0.128', '0.214'],
          ],
          highlight: 2,
        },
      },
      {
        title: 'What I learned',
        body: [
          'Keyword search struggled most with integrals and dot products, where matching words says little about meaning. That is where the language model helped. Using it only on 100 candidates per question kept the whole test set to about 45 minutes on one GPU.',
        ],
      },
      {
        title: 'Limitations',
        bullets: [
          'Translation sometimes made math terms ambiguous, which led to wrong matches.',
          'Questions that are mostly formulas, with little text, are still hard.',
          'The second step can only reorder what keyword search finds. A document missed in the first step is lost.',
        ],
      },
    ],
    links: papers[2].links,
  },
];

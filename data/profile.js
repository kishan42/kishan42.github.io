// Links and facts used in more than one section. Edit them here once.
export const links = {
  github: 'https://github.com/kishan42',
  linkedin: 'https://www.linkedin.com/in/kishan-kachhadiya-6677b9204/',
  medium: 'https://medium.com/@kishankachhadiya823',
  credly: 'https://www.credly.com/users/kishan-kachhadiya.ca75e697',
  cv: '/files/Kishan_Kachhadiya_CV.pdf',
  fire2026: 'https://fire.irsi.org.in/fire/2026/organization',
};

export const results = [
  {
    place: '1st',
    title: 'Gujarati–Marathi translation',
    detail: 'Main category, both directions, ICON 2026 conference',
  },
  {
    place: '1st',
    title: 'Math search across languages',
    detail: 'English and Hindi, FIRE 2025 conference',
  },
  {
    place: '1st',
    title: 'Illustrating stories with AI',
    detail: 'English and Hindi stories, FIRE 2025 conference',
  },
  {
    place: '3rd',
    title: 'Deepfake audio detection',
    detail: 'S4P 2025 challenge',
  },
];

export const papers = [
  {
    venue: 'ICON 2026',
    status: 'Accepted, paper #504',
    title:
      'DAU: What Do Three Billion Parameters Buy? From-Scratch Transformers versus LoRA-Adapted Pretrained Models for Gujarati–Marathi Translation',
    authors: 'Kishan Kachhadiya, Bhargav Dave, Prasenjit Majumder',
    summary:
      'An 18M-parameter Transformer trained from scratch on 28K sentence pairs ranked first in both directions of the Primary track (53.1 and 52.9 chrF++). Our LoRA-adapted NLLB-200 3.3B system placed second in the Open track.',
    links: [
      { label: 'Paper', href: '/files/icon2026-gujarati-marathi-translation.pdf' },
      { label: 'Accepted papers', href: 'https://coildsharedtask.github.io/home/#paper-504' },
      {
        label: 'Leaderboard',
        href: 'https://drive.google.com/file/d/1RB-rCOV3D9T5Nodl_jvvyxtC6hoNPB8F/view?usp=sharing',
      },
      { label: 'Conference', href: 'https://www.icon2026.org/' },
    ],
  },
  {
    venue: 'FIRE 2026',
    status: 'Accepted, MAST track',
    title:
      'Think Before You Search: Query Planning for Cross-Lingual Agentic Search in Indian Languages',
    authors: 'Kishan Kachhadiya, Bhargav Dave, Prasenjit Majumder',
    summary:
      'A study of 450 search trajectories from an open 30B deep-research agent answering Hindi, Bengali and Gujarati questions. Given a written research plan first, the agent retrieved 25% more distinct documents per question.',
    links: [
      { label: 'Paper', href: '/files/fire2026-think-before-you-search.pdf' },
      { label: 'MAST benchmark', href: 'https://mast-benchmark.github.io/' },
    ],
  },
  {
    venue: 'FIRE 2025',
    status: 'Published, CEUR-WS Vol. 4173, pp. 535–542',
    title:
      'Cross-Lingual Mathematical Information Retrieval with BM25 and LLM-based Pointwise Re-ranking',
    authors: 'Kishan Kachhadiya, Parth Patel',
    summary:
      'First place in the CLMIR track. Re-ranking BM25 results with an LLM raised nDCG@50 from 0.22 to 0.33 on English–Hindi math retrieval.',
    links: [
      { label: 'Paper', href: 'https://ceur-ws.org/Vol-4173/T8-5.pdf' },
      {
        label: 'Code',
        href: 'https://github.com/kishan42/crosslingual-mathematical-Information-retrieval',
      },
      { label: 'Results', href: 'https://clmir2025.github.io/results.html' },
    ],
  },
  {
    venue: 'FIRE 2025',
    status: 'Published, CEUR-WS Vol. 4173, pp. 113–120',
    title:
      'Leveraging Large Language Model (LLM) and V-LLM for Zero-Shot Multilingual Story Illustration',
    authors: 'Kishan Kachhadiya, Parth Patel',
    summary:
      'First place in the MUSIA track for English and Hindi. Prompts written per story segment keep characters consistent from one image to the next.',
    links: [
      { label: 'Paper', href: 'https://ceur-ws.org/Vol-4173/T2-2.pdf' },
      {
        label: 'Code',
        href: 'https://github.com/kishan42/Leveraging-Large-Language-Model-LLM-and-V-LLM-for-Zero-Shot-Multilingual-Story-Illustration',
      },
      { label: 'Results', href: 'https://cse-iitbhu.github.io/MUSIA/results.html' },
    ],
  },
];

export const projects = [
  {
    tags: ['Speech', 'On-device AI'],
    title: 'Offline Speech-to-Speech Translation App',
    caseStudy: 'speech-translation-app',
    text: 'Speak in one Indian language and hear the translation in another, entirely on an Android phone with no internet. Tested on a phone in all 462 language directions with no crashes.',
    languages: true,
    stats: [
      { value: '22', label: 'Indian languages' },
      { value: '462', label: 'directions' },
      { value: '2.7 s', label: 'median, Gujarati to Hindi*' },
    ],
    note: '*Live microphone test, 15 utterances, from end of speech to end of playback.',
    links: [],
    privateNote: 'GreenAI Services project, source not public',
  },
  {
    tags: ['Translation', 'LoRA'],
    title: 'Gujarati–Marathi Translation',
    caseStudy: 'gujarati-marathi-translation',
    text: 'Compared a small model trained from scratch with adapted models of up to 3.3 billion parameters. The small one ranked first in its category at ICON 2026, in both directions.',
    steps: ['28,000 sentence pairs', '18M model trained from scratch', 'Three large models adapted with LoRA', 'Scored on a hidden test set'],
    stats: [
      { value: '53.1', label: 'chrF++, to Marathi' },
      { value: '52.9', label: 'chrF++, to Gujarati' },
    ],
    links: [{ label: 'Paper', href: papers[0].links[0].href }],
  },
  {
    tags: ['Retrieval', 'LLMs'],
    title: 'Cross-Lingual Math Retrieval',
    caseStudy: 'cross-lingual-math-retrieval',
    text: 'Finds Hindi math content for English queries. First place at FIRE 2025, ahead on all three official metrics.',
    steps: ['English math query', 'BM25 finds candidates', 'LLM scores each one', 'Ranked Hindi results'],
    stats: [
      { value: '0.326', label: 'nDCG' },
      { value: '0.214', label: 'MAP' },
      { value: '0.128', label: 'P@10' },
    ],
    links: [
      { label: 'Code', href: papers[2].links[1].href },
      { label: 'Paper', href: papers[2].links[0].href },
    ],
  },
  {
    tags: ['GenAI', 'Text-to-Image'],
    title: 'Multilingual Story Illustration',
    text: 'Turns English and Hindi stories into a consistent set of illustrations without any training. First place in both language tracks at FIRE 2025.',
    steps: ['English or Hindi story', 'Gemini 2.5 Pro writes prompts', 'Imagen 4 Ultra draws scenes', 'Illustrated story'],
    links: [
      { label: 'Code', href: papers[3].links[1].href },
      { label: 'Paper', href: papers[3].links[0].href },
    ],
  },
  {
    tags: ['Audio AI', 'Deep Learning'],
    title: 'Multilingual Deepfake Audio Detection',
    text: 'Fine-tuned the Whisper-large encoder to tell real speech from generated speech. Third place at the S4P 2025 challenge with team Fake Finders.',
    steps: ['Multilingual audio', 'Fine-tuned Whisper-large encoder', 'Real or fake'],
    stats: [
      { value: '0.67', label: 'F1 score' },
      { value: '0.64', label: 'baseline F1' },
    ],
    links: [],
  },
  {
    tags: ['NLP', 'RAG'],
    title: 'Multilingual Legal Q&A',
    text: 'Answers questions over long legal documents, including ones that refer to other clauses, by indexing them at clause, section and summary level.',
    steps: ['Legal question', 'Search clauses, sections, summaries', 'LLM writes a grounded answer'],
    links: [],
  },
  {
    tags: ['Agents', 'LangChain'],
    title: 'News Article Extractor Agent',
    text: 'Reads a news article from its URL, extracts structured details, saves them to Airtable and emails an alert when the story is about trade.',
    steps: ['Article URL', 'Gemini extracts metadata', 'Saved to Airtable', 'Zapier email alert'],
    links: [
      {
        label: 'Code',
        href: 'https://github.com/kishan42/Intelligent-News-Article-Extractor-AI-Agent',
      },
    ],
  },
];

export const moreProjects = [
  {
    title: 'Diamond Price Prediction',
    text: 'MLflow pipeline with a Flask app for live predictions',
    href: 'https://github.com/kishan42/DiamondPricePrediction',
  },
  {
    title: 'Flipkart Review Scraper',
    text: 'Flask app that collects product reviews and images',
    href: 'https://github.com/kishan42/flipcard_product_review_web_srapping_flask_app',
  },
  {
    title: 'Fire Safety Device',
    text: 'Arduino and NodeMCU prototype that detects fire or gas and sends phone alerts',
    href: 'https://github.com/kishan42/IOT_FIRE_SEFTY_PROJECT',
  },
];

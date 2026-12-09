import type { ProfileContent } from '../../types'

export const PROFILE_EN: ProfileContent = {
  name: 'Jungmin Park',
  role: 'AX & AI Planning candidate',
  school: 'Management Information Systems, Kyonggi University',
  headline: ['I find problems in data', 'and design solutions with AI'],
  intro: 'I analyze user data to define problems, plan AI features, and build screens people can actually try.',
  email: 'jungxmin21@gmail.com',
  github: 'https://github.com/wjdalss21',
  githubLabel: 'github.com/wjdalss21',
  whyQuestions: [
    { question: 'Why do brands pick influencers by follower count alone?', project: 'IN-Fit', href: '/projects/infit' },
    { question: 'Why should every visitor hear the same museum guide?', project: 'Docent AI', href: '/projects/docent' },
    { question: 'Why don’t views turn into follows?', project: 'SNS experiment', href: '/projects/sns-experiment' },
  ],
  highlights: [
    { label: 'Experience', value: 'AI Content Intern, Stellar&' },
    { label: 'Awards', value: 'Grand Prize, Excellence Award, Hackathon Award' },
    { label: 'Certified', value: 'SQLD, ADsP' },
  ],
  aboutTitle: ['I start by understanding', '“why build this?”'],
  aboutParagraphs: [
    'Whatever project or task I take on, I first try to understand why it needs to be done and how the whole flow fits together. Then I think through where I can contribute within that flow before I start moving.',
    'At Stellar&, working on a platform that adapts web novels into AI video, I started by understanding the purpose of the service and how production works. Then I considered whether users could easily tell what to do at each step, and whether complex choices or explanations might get in their way. Within my role, I looked at the flow from the user’s side and searched for ways to make the production process easier and more intuitive.',
  ],
  metrics: [
    { value: '4', label: 'Projects planned' },
    { value: '1', label: 'Conference grand prize' },
    { value: '2', label: 'Journal papers' },
  ],
  competencies: {
    title: 'Core strengths',
    intro: 'I understand the problem, then make the solution concrete with data and AI.',
    items: [
      {
        title: 'Finding user needs and improvements through data',
        body: 'I analyze user reviews and business data to learn what people value and where they struggle. In a collaboration with Stellar&, I analyzed reader reactions to web novel adaptations, and in the docent UX study I used BERTopic to derive key attributes from user reviews. I have turned these findings into directions for improving services and content.',
        links: [
          { label: 'OSMU insights', href: '/projects/osmu' },
          { label: 'Docent UX study', href: '/projects/docent' },
        ],
      },
      {
        title: 'Planning AI services from the user’s side',
        body: 'I understand a service’s purpose and flow, then turn user needs into features and evaluation criteria. For IN-Fit, I planned the evaluation framework for brand and influencer fit and the AI agent flow. As an intern at Stellar&, I looked at the complex choices and explanations in the adaptation and video process from the user’s side and worked on conveying them through more intuitive UX/UI.',
        links: [
          { label: 'IN-Fit', href: '/projects/infit' },
          { label: 'MITHRIL', href: '/projects/mithril' },
        ],
      },
      {
        title: 'Turning plans into working products',
        body: 'I move ideas into real screens and features while weighing implementation constraints. In my personal project MUSE, I handled planning, design, and development, and designed a cache to cut the cost of regenerating AI explanations. In Talky Owl, I built the home, case record, and AI verdict screens and improved how data is fetched and state is handled.',
        links: [
          { label: 'MUSE', href: '/projects/muse' },
          { label: 'Talky Owl', href: '/projects/talky-owl' },
        ],
      },
    ],
  },
  publications: [
    {
      year: '2026',
      title: 'Deriving Key Attributes of Docent User Experience and UX Improvements Using BERTopic Modeling',
      venue: 'Journal of Information Technology Services',
      date: '2026.08',
      note: 'First author',
      href: '/projects/docent',
    },
    {
      year: '2026',
      title: 'IN-Fit: A Multimodal AI Agent Platform for Brand and Influencer Fit Analysis',
      venue: 'Korea Digital Industry Society & Korea Smart Media Society',
      date: '2026.04',
      note: 'Grand Prize',
      href: '/projects/infit',
    },
    {
      year: '2025',
      title: 'Personalized Docent Generation AI Using LangChain and RAG',
      venue: 'Korea Society of IT Services, Fall Conference',
      date: '2025.11',
      href: '/projects/docent',
    },
    {
      year: '2025',
      title: 'Associated Factors Influencing Accident Severity Across Personal Mobility (PM) Accident Types',
      venue: 'Knowledge Management Research',
      date: '2025.09',
      note: 'KCI journal',
      href: '/research/pm-accident',
      url: 'https://doi.org/10.15813/kmr.2025.26.3.013',
    },
    {
      year: '2025',
      title: 'Learning Models and Teaching Strategies Based on AI Humans',
      venue: 'Dongguk University & Kyonggi University joint research (AI human lecture videos, report)',
      date: '2025.05 - 2025.12',
    },
    {
      year: '2025',
      title: 'Multidimensional Characteristics and Causes of Personal Mobility (PM) Accidents',
      venue: 'Korea Society of IT Services, Spring Conference',
      date: '2025.05',
      href: '/research/pm-accident',
    },
  ],
  skillGroups: [
    {
      name: 'Data analysis',
      items: [
        {
          name: 'Review crawling, preprocessing',
          reason: 'I set collection and cleaning rules first to turn scattered user reactions into analyzable data',
          usage: '~10k Melon reviews, 7,658 docent reviews, OSMU reviews',
        },
        {
          name: 'BERTopic, topic modeling',
          reason: 'To structure large volumes of written feedback with consistent criteria',
          usage: 'Docent UX study, OSMU, Melon',
        },
        {
          name: 'Sentiment analysis (BERT, KoELECTRA)',
          reason: 'To measure where reactions turn positive or negative',
          usage: 'OSMU episode-level sentiment, Melon',
        },
        {
          name: 'CCA, network analysis',
          reason: 'To see how factors and keywords connect as a structure',
          usage: 'PM accident study, OSMU keyword network',
        },
      ],
    },
    {
      name: 'AI service design',
      items: [
        {
          name: 'LangChain, RAG',
          reason: 'Accuracy-critical domains need generation grounded in retrieved sources',
          usage: 'Personalized docent AI, AI learning agent for middle-aged adults',
        },
        {
          name: 'LangGraph',
          reason: 'To manage the flow and state of several agents in one place',
          usage: 'IN-Fit multi-agent design',
        },
      ],
    },
    {
      name: 'AI content',
      items: [
        {
          name: 'Seedance 2.5, Higgsfield, Gemini',
          reason: 'To test many video formats and planning drafts quickly with a small team',
          usage: 'AI content SNS experiment, MITHRIL',
        },
      ],
    },
  ],
  awards: [
    { title: 'IN-Fit, Grand Prize', issuer: 'Korea Digital Industry Society & Korea Smart Media Society', date: '2026.04' },
    { title: 'AI learning agent for middle-aged adults, Excellence Award', issuer: 'Yonsei University Community Experiential Learning Contest', date: '2025.12', highlight: true },
    { title: 'Hotel recommendation AI chatbot, Service Track Award', issuer: 'Kensington College of Business Hackathon', date: '2025.08' },
  ],
  certificates: [
    { title: 'SQLD', issuer: 'Korea Data Agency', date: '2026.03' },
    { title: 'OPIc IM1', issuer: 'ACTFL', date: '2025.12', note: 'Valid until 2027.12' },
    { title: 'ADsP', issuer: 'Korea Data Agency', date: '2025.09' },
  ],
  activities: [
    {
      title: 'AI Content Planning Intern',
      issuer:
        'At Stellar&, I took part in feature planning for MITHRIL, an AI platform that adapts web novels into video, and handled generative video model experiments and original IP channels.',
      date: '2026.07 - 2026.10',
      details: [
        {
          label: 'Proposed IP character video',
          body: 'Video could only be made from a web novel source. I proposed a path from setting up an IP character to generating video with no source needed. It was added to the product, expanding the ways to start from one to two.',
        },
        {
          label: 'Production pipeline planning',
          body: 'Refined the four-step pipeline (story adaptation, characters and items, image generation, video generation) so people without video skills could use it. Also took part in redesigning the trailer adaptation pipeline to a top-down structure.',
        },
        {
          label: 'Prompt and video model experiments',
          body: 'Tested trailer conversion quality with Gemini and ran prompt-level experiments with video models such as Higgsfield and Seedance 2.5. Compared five competing tools to set situational criteria with the team.',
        },
        {
          label: 'Original IP channels',
          body: 'Uploaded three formats (Byeolsu, Arin, and AI live-action drama) and analyzed views and follower conversion separately. Byeolsu reached 160K total views with no paid ads.',
        },
      ],
    },
    {
      title: 'Undergraduate Researcher, SoDAlab',
      issuer:
        'At the E-Business Lab (SoDAlab), I collected and preprocessed business data such as e-commerce data, ran statistical and text analyses, and wrote and presented research papers.',
      date: '2025.02 - 2026.05',
      details: [
        {
          label: 'Personal mobility (PM) accident analysis',
          body: 'Analyzed National Police Agency public data to identify factors affecting severity by accident type. I handled data analysis and paper writing, leading to a Korea Society of IT Services presentation and a KCI journal publication.',
        },
        {
          label: 'Personalized docent AI research',
          body: 'Planned a LangChain and RAG service that explains artworks based on each visitor’s interests and background. In the follow-up study, I analyzed user reviews to derive UX attributes and improvements, published as first author.',
        },
        {
          label: 'Industry and university joint research',
          body: 'Analyzed user reactions to web novel adaptations in collaboration with Stellar&, and produced AI human lecture videos and a report with Dongguk University.',
        },
        { label: 'Lab operations', body: 'Built the lab website and ran its Instagram channel.' },
      ],
    },
  ],
  contactTitle: 'I plan by closing the gap between the people who make things and the people who see them.',
  contactBody: 'Web novels or short-form video, I’d love to talk.',
}

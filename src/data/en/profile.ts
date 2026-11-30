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
    'Whatever project or task I take on, I first try to understand why it needs to be done and how the whole flow fits together. Within that, I aim to find where I can contribute and turn it into concrete action.',
    'I brought the same attitude to my internship at Stellar&, on a platform that adapts web novels into AI video. I walked through the service flow from the user’s side so people could easily understand and follow the adaptation and video creation process. I looked for points where users might get confused about what to choose or how to proceed at each step, or drop off, and worked toward UX/UI that makes a complex process more intuitive.',
    'Work that started this way led to a conference Grand Prize (IN-Fit), a contest Excellence Award (AI learning agent for middle-aged adults), and a first-author journal paper (docent UX study).',
  ],
  metrics: [
    { value: '4', label: 'Projects planned' },
    { value: '1', label: 'Conference grand prize' },
    { value: '1', label: 'Journal paper (first author)' },
  ],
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
      name: 'Generative AI content',
      items: [
        {
          name: 'Seedance 2.5, Higgsfield',
          reason: 'To test many video formats quickly with a small team',
          usage: 'AI content SNS experiment, MITHRIL',
        },
        {
          name: 'Gemini',
          reason: 'To iterate fast on planning drafts and research summaries',
          usage: 'Trend research, content planning',
        },
      ],
    },
    {
      name: 'AI service design',
      items: [
        {
          name: 'LangChain, RAG',
          reason: 'Accuracy-critical domains need generation grounded in retrieved sources',
          usage: 'Personalized docent AI',
        },
        {
          name: 'LangGraph',
          reason: 'To manage the flow and state of several agents in one place',
          usage: 'IN-Fit multi-agent design',
        },
      ],
    },
    {
      name: 'Data analysis',
      items: [
        {
          name: 'BERTopic, sentiment analysis',
          reason: 'To structure large volumes of written feedback with consistent criteria',
          usage: 'Docent UX study, Melon, OSMU',
        },
        {
          name: 'CCA, network analysis',
          reason: 'To see how categorical factors connect to each other',
          usage: 'PM accident study',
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
    { title: 'AI Content Planning Intern', issuer: 'Stellar&', date: '2026.07 - 2026.10' },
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

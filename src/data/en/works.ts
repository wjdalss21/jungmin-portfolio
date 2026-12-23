import type { Work } from '../../types'
import { img } from '../assets'
import { MUSE_EN, TALKY_OWL_EN } from './works-dev'

export const WORKS_EN: Work[] = [
  {
    slug: 'mithril',
    kind: 'project',
    title: 'MITHRIL',
    summary: 'An AI video platform that turns web novels and webtoons into short-form animation drafts. It has not launched yet, so this covers my contribution within what can be shared.',
    period: '2026.07 - 2026.10',
    team: 'Stellar&',
    role: 'AI Content Planning Intern',
    tags: ['Process improvement', 'User path planning', 'AI content'],
    cover: { tone: 'navy', image: img('mithril-home.webp'), imageAlt: 'MITHRIL creation mode selection screen', imagePosition: 'left top' },
    featured: true,
    detail: {
      overview: [
        'MITHRIL is a Stellar& AI video platform that turns web novels, webtoons, and comics into short-form animation drafts such as trailers or series.',
        'As an AI content planning intern, I took part in feature planning during development and proposed a path to create video from your own IP characters without a source work, which was added to the product. I also ran prompt experiments with video models, compared competing tools, and tested trailer conversion quality. Since it has not launched, this covers only what can be shared.',
      ],
      problem: [
        'The existing process required a web novel source to make a video, so users without one could not use the tool.',
        'The quality of compressing a web novel into a short trailer varied widely with how the prompt was built.',
      ],
      approachTitle: 'My role',
      approach: [
        { title: 'Proposed the IP character video path', body: 'Proposed a path from setting up your own IP character to generating video, with no source work needed. I helped refine the four-step pipeline on the principle that people without video production skills should be able to use it right away.' },
        { title: 'Trailer conversion quality tests', body: 'Tested trailer conversion quality with Gemini, researched and compared shared prompt examples, and documented how to get the intended tone.' },
        { title: 'Video model and competitor comparison', body: 'Ran prompt-level experiments with video models such as Higgsfield and Seedance 2.5 as a team, and compared five competing tools (Higgsfield, LTX Studio, Toonkit, and others) to set situational criteria together.' },
        { title: 'Pipeline redesign', body: 'Took part in redesigning the trailer adaptation pipeline from a bottom-up to a top-down structure.' },
      ],
      planning: [
        {
          title: 'As-is and to-be',
          table: {
            head: ['', 'As-is', 'To-be'],
            rows: [
              ['Needed to start', 'A web novel source', 'A source work or your own IP character'],
              ['Production flow', 'Source → story adaptation → video', 'Existing flow + character setup → prompt → video'],
              ['Users without a source', 'Could not start', 'Start from character setup'],
              ['Ways to start', '1', '2 (added to the product)'],
            ],
          },
        },
      ],
      flow: ['Story adaptation', 'Characters and items', 'Image generation', 'Video generation'],
      tools: ['Gemini', 'Higgsfield', 'Seedance 2.5'],
      gallery: [
        { src: img('mithril-landing.webp'), caption: 'Start screen. Choose how to create from a source work: a trailer or a series.' },
        { src: img('mithril-video.webp'), caption: 'Video step of trailer production. Generate a clip for each shot from the approved storyboard, with an editable prompt per shot.' },
        { src: img('mithril-create.webp'), caption: 'IP character video. Set up a character without a source work, then call it with @ in the prompt to generate video.' },
      ],
      results: [
        'The IP character video feature I proposed was added to the product, expanding the ways to start from one (story adaptation) to two',
        'Set situational criteria by comparing five competing tools (team)',
      ],
      retrospective: [
        'During quality tests, I over-corrected many errors at once and made the results worse. Since then, I split improvements into small units and verify them one at a time.',
      ],
    },
  },
  {
    slug: 'infit',
    kind: 'project',
    title: 'IN-Fit',
    summary:
      'A multimodal AI agent that reads the content itself, not just follower counts, to score brand and influencer fit.',
    period: '2026.04',
    team: 'Jungmin Park, Jinseo Park, Chaeyeon Kang',
    role: 'Planning and direction',
    venue: 'Korea Digital Industry Society & Korea Smart Media Society Spring Conference',
    award: 'Grand Prize',
    tags: ['Problem definition', 'Evaluation design', 'AI agent planning'],
    cover: { tone: 'accent', image: img('infit-home.png'), imageAlt: 'IN-Fit home screen' },
    featured: true,
    liveUrl: 'https://infit-ten.vercel.app/',
    links: [{ label: 'Presentation slides (PDF, 25 pages, Korean)', url: `${import.meta.env.BASE_URL}files/infit-presentation.pdf` }],
      detail: {
      overview: [
        'Brands choosing influencers tend to rely on narrow metrics like follower counts and views. Numbers alone cannot tell whether a creator’s tone actually fits the brand, so we planned a multimodal AI agent that reads images and video as well as text.',
        'The evaluation framework is built on the three factors of Source Credibility Theory (Ohanian, 1990): expertise, trustworthiness, and attractiveness. Seven specialized agents run in sequence, from candidate discovery to the final score.',
      ],
      problem: [
        'Comparing public materials from major platforms such as HypeAuditor, Upfluence, and Mafia-X, most features centered on quantitative metrics like followers, views, and engagement rate.',
        'I could not find, in public materials, a feature that analyzes video, text, and images together to judge brand fit.',
        'As a result, the final call often depends on a marketer reviewing content by hand.',
      ],
      approach: [
        {
          title: 'Problem definition',
          body: 'Compared the public features of four platforms in Korea and abroad and defined qualitative content evaluation as the open gap.',
        },
        {
          title: 'Evaluation design',
          body: 'Split expertise, trustworthiness, and attractiveness into voice, text, and video-frame cues, each with its own weight.',
        },
        {
          title: 'Steering direction',
          body: 'When discussion drifted toward text-only methods, I raised the question “is this still a multimodal design?” and the team realigned with the original goal.',
        },
        {
          title: 'Agent structure',
          body: 'Designed a flow where seven agents divide the work under a LangGraph orchestrator.',
        },
      ],
      planning: [
        {
          title: 'Data needed for each criterion',
          table: {
            head: ['Criterion', 'Data', 'What it checks'],
            rows: [
              ['Expertise', 'Voice, text, video frames, hashtags', 'Concrete evidence such as ingredients and figures, demos and comparisons'],
              ['Trustworthiness', 'Voice, text, ad disclosure', 'Exaggeration, mention of drawbacks, sponsorship labels'],
              ['Attractiveness', 'Video, cover image, likes and comments', 'Quality of color, lighting, and composition, public reactions'],
              ['Risk', 'External news', 'Negative issues. Three or more excludes the channel'],
            ],
          },
        },
        {
          title: 'Why the agents are split',
          body: 'Each criterion needs different data and scoring. Instead of asking for one overall judgment, we split the roles by step so scores and rejection reasons can be checked per criterion.',
        },
        {
          title: 'Next validation step',
          planned: true,
          body: 'The plan is to compare brand managers’ ratings with IN-Fit results to check recommendation accuracy.',
          table: {
            head: ['Comparison', 'Question to check'],
            rows: [
              ['Top recommendation overlap', 'Do the channels managers pick appear among the top results?'],
              ['Score correlation', 'Do expertise, trust, and attractiveness scores move together?'],
              ['Quality of rejection reasons', 'Would a manager accept the reason?'],
            ],
          },
        },
      ],
      flow: [
        'Brand input',
        'Candidate search',
        'Fake-signal index',
        'Expertise, trust, appeal scoring',
        'Risk screening',
        'Final score report',
      ],
      stack: [
        {
          name: 'LangGraph',
          reason: 'The order and state of seven agents had to be managed in a single graph',
          usage: 'Orchestrator and agent analysis flow',
        },
        {
          name: 'GPT-4V, Whisper',
          reason: 'Text alone cannot capture video tone or how credible a speaker sounds',
          usage: 'Frame aesthetics, vocal tone, and exaggeration analysis',
        },
        {
          name: 'YouTube Data API',
          reason: 'To build candidate pools from real channel data',
          usage: 'Collecting 50 keyword-based candidates and metadata',
        },
      ],
      gallery: [
        { src: img('infit-input.png'), caption: 'Entering brand requirements' },
        { src: img('infit-analysis.png'), caption: 'Agents running the analysis' },
        { src: img('infit-result.png'), caption: 'Recommended channels with scores' },
        { src: img('infit-reject.png'), caption: 'Rejected channels and reasons' },
      ],
      slides: {
        overview: [{ src: img('infit-slide-08.webp'), caption: 'Why IN-Fit: limits of existing tools + multi-agent AI' }],
        problem: [{ src: img('infit-slide-07.webp'), caption: 'Platform comparison and shared limitations' }],
        approach: [{ src: img('infit-slide-10.webp'), caption: 'Evaluation framework: expertise, trustworthiness, attractiveness' }, { src: img('infit-slide-12.webp'), caption: 'Agent 3 expertise scoring: weights by data type and prior research' }],
        flow: [{ src: img('infit-slide-09.webp'), caption: 'Overall IN-Fit multi-agent architecture' }, { src: img('infit-slide-18.webp'), caption: 'Agents 6–7: risk screening and final scoring' }],
        results: [{ src: img('infit-slide-23.webp'), caption: 'Expected impact' }, { src: img('infit-slide-24.webp'), caption: 'Target users and expansion roadmap' }],
      },
      results: [
        'Grand Prize, Korea Digital Industry Society & Korea Smart Media Society joint conference (2026.04)',
        'Proposed an evaluation model that shifts influencer selection from raw metrics to content quality (validating recommendation accuracy is future work)',
      ],
      retrospective: [
        'I hesitated, wondering if I was the only one who saw the problem. I learned that speaking up when a project drifts from its purpose is part of a planner’s job.',
        'A good evaluation framework needs theoretical grounding to be convincing, even inside the team.',
      ],
    },
  },
  TALKY_OWL_EN,
  MUSE_EN,
  {
    slug: 'docent',
    kind: 'project',
    title: 'Personalized Docent AI and a UX follow-up study',
    summary:
      'Built a RAG docent that adapts explanations to each visitor, then ran a follow-up study on how the experience actually felt.',
    period: '2025.11 - 2026.08',
    team: 'Jungmin Park, Jinseo Park, Minho Song, Sohyun Lee',
    role: 'Planning, first author of follow-up study',
    venue: 'Korea Society of IT Services',
    award: 'Journal paper',
    tags: ['LangChain', 'RAG', 'BERTopic'],
    cover: { tone: 'navy', image: img('docent-cover.webp'), imageAlt: 'Title slide of the docent research presentation', imagePosition: 'center' },
    featured: true,
    links: [{ label: 'Research presentation (PDF, 24 pages, Korean)', url: `${import.meta.env.BASE_URL}files/docent-presentation.pdf` }],
    related: [{ slug: 'muse', note: 'My solo project that turns the tone selection and attribute-based narration from this research into a Next.js + Claude web service' }],
      detail: {
      overview: [
        'Unlike a traditional audio guide that reads the same script for every artwork, we planned a LangChain and RAG docent AI that adjusts its explanation to each visitor’s interests and background.',
        'After the presentation, I judged that “the technology works” and “users feel it is a good experience” had to be checked separately, so I analyzed the user experience in a follow-up study.',
      ],
      problem: [
        'Existing audio guides give every visitor the same explanation.',
        'There was no user-side evidence of what kind of experience a generative docent provides.',
      ],
      approach: [
        {
          title: 'Docent AI design',
          body: 'Built a vector knowledge base of exhibits and a RAG pipeline that adjusts depth and vocabulary to the visitor profile.',
        },
        {
          title: 'Docent review collection',
          body: 'Collected 7,658 docent tour reviews (2019.10 to 2025.09) for six major museums from Myrealtrip, then refined them to 3,071 using predefined inclusion and exclusion criteria and cross-checks by two researchers.',
        },
        {
          title: 'Topic modeling',
          body: 'Derived topics with BERTopic on Ko-SRoBERTa embeddings and chose four topics by combining coherence and diversity scores with qualitative review. An LLM named each topic using a TCREI-structured prompt, and researchers confirmed the names.',
        },
        {
          title: 'UX improvements',
          body: 'Mapped the four experience attributes (artwork background, delivery style, meaning and symbolism, difficulty and perspective) to the UX Honeycomb model and proposed a three-stage design direction for digital docents: setup, content, and expansion.',
        },
      ],
      flow: ['Knowledge base', 'RAG explanations', 'Docent reviews', 'BERTopic analysis', 'UX improvements'],
      stack: [
        {
          name: 'LangChain, RAG',
          reason: 'Exhibit information must be accurate, so sources are retrieved before generating',
          usage: 'Artwork knowledge retrieval and multi-turn explanations',
        },
        {
          name: 'BERTopic',
          reason: 'Written reviews are long and varied, so manual coding would be inconsistent',
          usage: 'Topic modeling of reviews and UX attribute extraction',
        },
      ],
      publications: [
        {
          title: 'Personalized Docent Generation AI Using LangChain and RAG',
          authors: 'Jungmin Park, Jinseo Park, Minho Song, Sohyun Lee',
          venue: 'Korea Society of IT Services, Fall Conference',
          date: '2025.11.12',
        },
        {
          title: 'Deriving Key Attributes of Docent User Experience and UX Improvements Using BERTopic Modeling',
          authors: 'Jungmin Park et al.',
          venue: 'Journal of Information Technology Services',
          date: '2026.08',
        },
      ],
      slides: {
        overview: [
          { src: img('docent-slide-07.webp'), caption: 'Research goal and questions' }
        ],
        problem: [
          { src: img('docent-slide-05.webp'), caption: 'Limits of current digital docent services' },
          { src: img('docent-slide-06.webp'), caption: 'Prior work and the research gap' }
        ],
        approach: [
          { src: img('docent-slide-08.webp'), caption: 'Method: BERTopic, LLM labeling, Honeycomb mapping' },
          { src: img('docent-slide-15.webp'), caption: 'Choosing K: NPMI, topic diversity, and qualitative review' },
          { src: img('docent-slide-17.webp'), caption: 'LLM topic-labeling process' }
        ],
        flow: [
          { src: img('docent-slide-16.webp'), caption: 'Four docent experience attributes' },
          { src: img('docent-slide-18.webp'), caption: 'Content (What) vs. delivery (How) attributes' },
          { src: img('docent-slide-19.webp'), caption: 'Mapping attributes to UX Honeycomb elements' }
        ],
        results: [
          { src: img('docent-slide-21.webp'), caption: 'Prototype: choosing among four narration tones' },
          { src: img('docent-slide-22.webp'), caption: 'Prototype: narration screens by attribute' },
          { src: img('docent-slide-23.webp'), caption: 'Academic and practical implications' }
        ],
      },
      results: [
        'Presented at the Korea Society of IT Services Fall Conference (2025.11)',
        'Published in the Journal of Information Technology Services as first author (2026.08)',
        'Derived four experience attributes from 3,071 docent reviews and proposed a design direction for digital docents',
      ],
      retrospective: [
        'I learned that validating the technology and validating the experience are separate steps.',
        'Taking my own question all the way to a published study made “why” the first thing I ask in every project.',
        'The research prototype was a team build on LangChain and RAG; I later extended the problem it raised into MUSE, a separate Claude-based web service built as a personal project.',
      ],
    },
  },
  {
    slug: 'sns-experiment',
    kind: 'project',
    title: 'AI content SNS experiment: Byeolsu and Arin',
    summary:
      'Ran three AI content formats myself and observed that high views did not turn into follows.',
    period: '2025 - 2026',
    team: 'Stellar&',
    role: 'Content planning, trend research',
    award: 'Byeolsu 160K views',
    tags: ['Prompt trend research', 'AI content & short-form trend research'],
    cover: { tone: 'paper', image: img('sns-byeolsu.webp'), imageAlt: 'Byeolsu reel screen', imagePosition: 'center 35%' },
    featured: true,
      links: [
      { label: 'Byeolsu reel (Instagram)', url: 'https://www.instagram.com/reel/DdGe27uiqEh/' },
      { label: 'Arin account (Instagram)', url: 'https://www.instagram.com/stelland_arin/' },
    ],
    detail: {
      overview: [
        'I ran three content lines and compared reactions: “Byeolsu” for office workers in their 20s and 30s, “Arin,” an IP character for a global audience, and the emerging live-action AI drama format.',
      ],
      problem: ['We needed real channel data on how audiences receive content made with AI.'],
      approach: [
        { title: 'Audience split', body: 'Designed each line for a different audience: Korean office workers, global viewers, and drama fans.' },
        { title: 'Production and operation', body: 'Produced videos with generative tools such as Seedance 2.5 and handled uploads and channel operation.' },
        { title: 'Reaction comparison', body: 'Compared views and follower conversion to see how each format performed.' },
      ],
      stack: [
        {
          name: 'Seedance 2.5, Higgsfield',
          reason: 'A small team needed to test several formats quickly',
          usage: 'Character short-form and live-action drama videos',
        },
      ],
      gallery: [
        { src: img('sns-byeolsu.webp'), caption: 'Byeolsu reel. Posts from an anonymous office-worker community, shown alongside cute character video.', portrait: true },
      ],
      results: [
        '160K total views from Byeolsu content alone, with no paid ads (top single video 143K)',
        'Follower conversion was low relative to views. Target, topic, and format differed across content, so the effect of AI itself could not be isolated.',
      ],
      retrospective: [
        'Views measure curiosity, follows measure expectation. In the next experiment I want to design for conversion from the start.',
      ],
    },
  },
  {
    slug: 'osmu',
    kind: 'project',
    category: 'data',
    title: 'Webtoon and web novel adaptation (OSMU) insights',
    summary: 'An industry project that used UGC sentiment analysis to find what engages viewers when web novels become animation.',
    period: '2025.11 - 2026.01',
    team: 'Jungmin Park, Jinseo Park',
    role: 'Data analysis, insights',
    venue: 'Industry project with Stellar&',
    tags: ['UGC', 'Sentiment analysis', 'OSMU'],
    cover: { tone: 'navy', image: img('osmu-cover.webp'), imageAlt: 'Title slide of the web novel-to-anime OSMU presentation', imagePosition: 'center' },
      featured: true,
    links: [{ label: 'Presentation slides (PDF, 18 pages, Korean)', url: `${import.meta.env.BASE_URL}files/osmu-presentation.pdf` }],
    detail: {
      overview: [
        'We analyzed reviews and community posts to learn where audiences feel satisfied or let down when web novels and webtoons are adapted into animation or drama. Only publicly shareable parts are included here.',
      ],
      problem: [
        'There was little data on which source elements drive an adaptation’s success.',
        'Fan reactions scattered across communities needed to become structured insight.',
      ],
      approach: [
        { title: 'UGC collection', body: 'Collected about 10,000 reviews and community posts about originals and their adaptations, and analyzed about 3,000 after preprocessing.' },
        { title: 'Sentiment analysis', body: 'Compared sentiment before and after adaptation and extracted keywords.' },
        { title: 'Engagement points', body: 'Grouped reactions by element: characters, story, art, and music.' },
      ],
      flow: ['UGC collection', 'Sentiment analysis', 'Element grouping', 'Competitor comparison', 'Recommendations'],
      slides: {
        overview: [
          { src: img('osmu-slide-05.webp'), caption: 'Direction: analyzing viewer reactions to anime adaptations' }
        ],
        problem: [
          { src: img('osmu-slide-04.webp'), caption: "Stelland's adaptation strategy and the data it needs" }
        ],
        approach: [
          { src: img('osmu-slide-06.webp'), caption: 'Analysis plan' },
          { src: img('osmu-slide-07.webp'), caption: 'Method: 4,200 reviews of three fantasy titles' },
          { src: img('osmu-slide-14.webp'), caption: 'Episode-level sentiment analysis of Solo Leveling (706 reviews)' }
        ],
        results: [
          { src: img('osmu-slide-09.webp'), caption: 'Topic modeling: six viewing-experience factors' },
          { src: img('osmu-slide-10.webp'), caption: 'Key positive reactions' },
          { src: img('osmu-slide-12.webp'), caption: 'Key negative reactions' },
          { src: img('osmu-slide-17.webp'), caption: 'Drop-off points and VoC-based risks' },
          { src: img('osmu-slide-18.webp'), caption: 'Next steps' }
        ],
      },
      results: [
        'Early reactions frequently mentioned character visuals and voice casting alongside positive or negative sentiment (an observed pattern, not a tested cause)',
        'Existing fans tended to react to story faithfulness, while newcomers responded more to world-building and growth arcs',
      ],
      retrospective: [
        'In industry work, results feed directly into decisions, so clarity of delivery matters as much as accuracy.',
      ],
    },
  },
  {
    slug: 'hotel-chatbot',
    kind: 'project',
    category: 'ai',
    title: 'Review-based hotel recommendation AI chatbot',
    summary: 'A chatbot that breaks guest reviews into attributes and recommends hotels with evidence, from natural-language questions.',
    period: '2025.08',
    team: 'Jungmin Park, Subin Ju, and a teammate from Brunei',
    role: 'Service planning, data design',
    venue: 'Kensington College of Business Global AI & SW Hackathon',
    award: 'Service Track Award',
    tags: ['Chatbot', 'Personalization', 'Hackathon'],
    cover: { tone: 'mint' },
      detail: {
      overview: [
        'Instead of star ratings, this chatbot analyzes what guests actually wrote to recommend hotels for specific needs like “quiet and close to downtown.”',
      ],
      problem: [
        'Existing recommendations focus on price and ratings and miss personal preferences.',
        'There was no way to get the key points without reading hundreds of reviews.',
      ],
      approach: [
        { title: 'Review preprocessing', body: 'Classified reviews by attribute: cleanliness, location, service, and facilities.' },
        { title: 'Attribute indexing', body: 'Embedded reviews per attribute and stored them as vectors.' },
        { title: 'Conversational recommendations', body: 'Interpreted natural-language questions and explained each recommendation with review evidence.' },
      ],
      flow: ['Review collection', 'Attribute tagging', 'Embedding', 'Chat recommendation', 'Evidence'],
      results: ['Service Track Award at a global hackathon (2025.08)', 'Demoed a working chatbot prototype'],
      retrospective: ['At a hackathon, a clear problem and quickly proven user value matter more than perfect technology.'],
    },
  },
  {
    slug: 'edu-agent',
    kind: 'project',
    category: 'ai',
    title: 'Personalized AI learning agent for middle-aged adults',
    summary:
      'An agent that learns a middle-aged job seeker’s work history through step-by-step questions, then matches scattered public and private AI courses with a reason for each recommendation.',
    period: '2025.12',
    team: 'Jungmin Park, Seonghoe Jung, Jinseo Park, Chaeyeon Kang',
    role: 'Data collection, idea planning, presentation deck',
    venue: 'Yonsei University Community Experiential Learning Contest',
    award: 'Excellence Award',
    tags: ['AI agent', 'RAG', 'Re-employment'],
    cover: { tone: 'accent', image: img('dasibom-cover.webp'), imageAlt: 'Title slide of the Dasi,Bom AI learning agent presentation', imagePosition: 'center' },
    featured: true,
    links: [{ label: 'Presentation slides (PDF, 15 pages, Korean)', url: `${import.meta.env.BASE_URL}files/dasibom-presentation.pdf` }],
    detail: {
      overview: [
        'An AI course recommendation agent that narrows the gap between the AI skills employers want and middle-aged adults facing a digital divide. This summary is based on the contest proposal.',
        'Considering low digital literacy and the burden of writing prompts, our team designed a flow that collects information through step-by-step dialogue instead of free-form questions, ending in course recommendations. I handled course data collection, idea planning, and the presentation deck.',
      ],
      problem: [
        'Middle-aged adults who want to keep working number 11.42 million (69.4%), a core of the labor supply (Statistics Korea, 2025), while workplaces increasingly evaluate AI skills.',
        'AI courses exist, but they are scattered across provider-centered platforms such as Work24 and private services, with little curation matched to a person’s career.',
        'Adults less used to searching online find it hard to pick courses connected to their own work from so much information.',
      ],
      approachTitle: 'Recommendation Flow',
      approach: [
        {
          title: 'Course data',
          body: 'Crawled AI course listings from the Ministry of Employment and Labor, Seoul 50 Plus, and private platforms, cleaned them into documents of title and description, embedded them with Ko-SRoBERTa, and stored them in a FAISS vector DB.',
        },
        {
          title: 'Step-by-step intake',
          body: 'Asks in order about previous field, main tasks, and AI experience, so users do not have to write their own questions.',
        },
        {
          title: 'Profile and search',
          body: 'An LLM summarizes the answers into a natural-language profile of background and skill level (no inference beyond what was given), which becomes the search query.',
        },
        {
          title: 'Fit check and recommendation',
          body: 'Each candidate course is checked separately against two criteria stated in the prompt; only passing courses are recommended, with title, reason, and sign-up link.',
        },
      ],
      flow: ['Guided dialogue', 'Profile summary', 'Course search', 'Fit check', 'Recommendation with reasons'],
      stack: [
        {
          name: 'Ko-SRoBERTa, FAISS',
          reason: 'Needed embeddings that understand Korean course descriptions and fast similarity search',
          usage: 'Course document embedding and candidate search',
        },
        {
          name: 'LLM',
          reason: 'To turn step-by-step answers into a searchable profile and judge course fit against set criteria',
          usage: 'Profile summary, fit check, recommendation reasons',
        },
      ],
      slides: {
        overview: [
          { src: img('dasibom-slide-06.webp'), caption: 'Goal: an AI career-bridge course recommendation agent' }
        ],
        problem: [
          { src: img('dasibom-slide-03.webp'), caption: 'Middle-aged workers and the changing labor market' },
          { src: img('dasibom-slide-05.webp'), caption: 'Fragmented information and cognitive constraints' }
        ],
        approach: [
          { src: img('dasibom-slide-08.webp'), caption: 'Course data collection and vector DB' },
          { src: img('dasibom-slide-09.webp'), caption: 'Step-by-step dialogue and profile-based query generation' },
          { src: img('dasibom-slide-10.webp'), caption: 'LLM-based course relevance check' }
        ],
        flow: [
          { src: img('dasibom-slide-07.webp'), caption: 'Pipeline: collection, embedding, vector DB, RAG chatbot, web' },
          { src: img('dasibom-slide-11.webp'), caption: 'Web interface from user input to recommendations' }
        ],
        results: [
          { src: img('dasibom-slide-12.webp'), caption: 'Implemented system' },
          { src: img('dasibom-slide-13.webp'), caption: 'Expected impact: individual, company, society' },
          { src: img('dasibom-slide-14.webp'), caption: 'Use cases' }
        ],
      },
      results: [
        'Excellence Award, Yonsei University Community Experiential Learning Contest (2025.12)',
        'Designed an agent flow from guided dialogue to evidence-based course recommendation (team)',
      ],
      retrospective: [
        'I formed the hypothesis that a dialogue structure that gathers the needed information fits middle-aged users better than asking them to write good questions. We did not test it with real users; that is the next step.',
      ],
    },
  },
  {
    slug: 'kyobo',
    kind: 'project',
    category: 'ux',
    title: 'Kyobo E-book review UX/UI improvements',
    summary: 'Diagnosed friction in writing and browsing reviews and proposed improvements through competitor benchmarking.',
    period: '2024.12',
    team: 'Jungmin Park, Seunga Jung, Eunji Nam',
    role: 'UX research, improvement design',
    tags: ['UX research', 'Benchmarking', 'Redesign'],
    cover: { tone: 'paper' },
      detail: {
      overview: [
        'Reviews strongly influence purchases on digital reading platforms, yet the Kyobo E-book app’s review experience had several points of friction.',
      ],
      problem: [
        'A complicated path to writing reviews makes people give up.',
        'There are few ways to filter and sort reviews by purpose.',
        'Unverified reviews lower trust.',
      ],
      approach: [
        { title: 'Current-state audit', body: 'Walked through the existing review flow and listed problems.' },
        { title: 'Benchmarking', body: 'Compared review UX with Millie’s Library and RIDIBOOKS.' },
        { title: 'Journey mapping', body: 'Visualized the journey from browsing and reading reviews to purchase and writing a review.' },
      ],
      flow: ['Browse', 'Read reviews', 'Purchase', 'Finish reading', 'Write review'],
      results: [
        'Proposed prompting reviews right after a book is finished',
        'Designed tag-based review filters and verified-purchase badges for easier browsing and more trust',
      ],
      retrospective: ['I formed the hypothesis that raising review participation needs designed motivation as well as UI changes. This was not tested with users.'],
    },
  },
  {
    slug: 'melon',
    kind: 'project',
    category: 'data',
    title: 'Melon UGC sentiment analysis and marketing strategy',
    summary: 'Analyzed app review data for satisfaction and pain points, then proposed a positioning strategy against competitors.',
    period: '2025.12',
    team: 'Jungmin Park, Giung Nam, Jin Eo',
    role: 'Data analysis, strategy',
    venue: 'E-Marketing course',
    tags: ['Sentiment analysis', 'Topic modeling', 'Marketing strategy'],
    cover: { tone: 'navy' },
      detail: {
      overview: [
        'We collected Melon app reviews, analyzed what users like and dislike, and proposed a strategy against Spotify and YouTube Music.',
      ],
      problem: [
        'Spotify’s entry into Korea and the growth of YouTube Music threatened Melon’s market share.',
        'User feedback in reviews had not been analyzed systematically, so priorities were unclear.',
      ],
      approach: [
        { title: 'Data collection', body: 'Crawled and cleaned about 10,000 app store reviews.' },
        { title: 'Sentiment classification', body: 'Labeled reviews as positive, negative, or neutral and extracted keywords.' },
        { title: 'Topic modeling', body: 'Grouped satisfaction and pain points by theme.' },
        { title: 'Strategy', body: 'Turned findings into an action plan using STP and the 4Ps.' },
      ],
      flow: ['Review crawling', 'Sentiment labeling', 'Topic modeling', 'Competitor comparison', 'STP · 4P strategy'],
      results: [
        'Strengths: Korean artist catalog, lyrics, chart credibility',
        'Pain points: ads, UI friction, complex pricing',
        'Proposed K-content differentiation and a simpler subscription UX',
      ],
      retrospective: ['Sentiment labels are not enough; you need topic-level context to see why reactions turn positive or negative.'],
    },
  },
  {
    slug: 'pm-accident',
    kind: 'research',
    title: 'Personal mobility (PM) accident factor analysis',
    summary: 'Research using CCA and network analysis to derive factors associated with severity by PM accident type.',
    period: '2025.05 - 2025.09',
    team: 'Jungmin Park, Jinseo Park, Minho Song, Sohyun Lee, et al.',
    role: 'Data analysis, paper writing',
    venue: 'Knowledge Management Research',
    award: 'KCI journal',
    tags: ['CCA', 'Network analysis', 'Public data'],
    cover: { tone: 'accent' },
      detail: {
      overview: [
        'We analyzed Korean National Police Agency accident data on e-scooters and e-bikes with CCA and network analysis to derive factors associated with severity for each accident type.',
      ],
      problem: [
        'It was unclear how PM accident factors relate to each other.',
        'There was little evidence on how severity factors differ by accident type.',
      ],
      approach: [
        { title: 'Data collection', body: 'Collected and preprocessed public PM traffic accident data.' },
        { title: 'CCA clustering', body: 'Clustered accidents into crosswalk, intersection, and sidewalk types.' },
        { title: 'Network analysis', body: 'Identified key interaction factors by severity level within each type.' },
      ],
      flow: ['Public data', 'Preprocessing', 'CCA', 'Network analysis', 'Severity factors'],
      publications: [
        {
          title: 'Multidimensional Characteristics and Causes of Personal Mobility (PM) Accidents: A CCA and Network Analysis Approach',
          authors: 'Jungmin Park, Jinseo Park, Minho Song, Sohyun Lee',
          venue: 'Korea Society of IT Services, Spring Conference',
          date: '2025.05.14',
        },
        {
          title: 'Associated Factors Influencing Accident Severity Across Personal Mobility (PM) Accident Types: CCA and Network Analysis Approach',
          authors: 'Jinseo Park, Jungmin Park, Minho Song, Junghwa Kim, So-Hyun Lee',
          venue: 'Knowledge Management Research 26(3), pp.261-284',
          date: '2025.09',
          url: 'https://doi.org/10.15813/kmr.2025.26.3.013',
        },
      ],
      results: [
        'Presented at the Korea Society of IT Services Spring Conference (2025.05)',
        'Published in Knowledge Management Research, a KCI journal (2025.09)',
        'Found that the interaction factors raising severity differ by accident type',
      ],
      retrospective: ['The same data can reveal an entirely different structure when you change the method.'],
    },
  },
]

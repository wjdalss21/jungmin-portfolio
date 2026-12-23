import type { Work } from '../../types'
import { img } from '../assets'

// Front-end build projects (from the portfolio PDF)
export const TALKY_OWL_EN: Work = {
  slug: 'talky-owl',
  kind: 'project',
  title: 'Talky Owl',
  summary: 'An AI conflict-mediation service that hears both sides and suggests a verdict and a way to apologize. I built the home, case history, and AI verdict screens.',
  period: '2026.06.03 - 2026.06.30',
  team: 'Team project',
  role: 'Front-end development',
  venue: 'AI Vibe Coding Front-end Bootcamp X Mainbiz Association',
  tags: ['Next.js', 'TanStack Query', 'Gemini API'],
  cover: { tone: 'mint', image: img('talkyowl-cover.webp'), imageAlt: 'Talky Owl landing screen', imagePosition: 'center' },
  featured: true,
  liveUrl: 'https://talky-owl-iota.vercel.app',
  repoUrl: 'https://github.com/wjdalss21/TALKY-OWL',
  detail: {
    overview: [
      'Describe a conflict with a partner, friend, coworker, or family member, and the AI returns a verdict along with a suggestion like “How about apologizing this way?”',
      'On the team, I owned the front end for the home, case history, and AI verdict pages.',
    ],
    problem: [
      'The closer the relationship, the harder it is to step back and see who was at fault.',
      'Verdicts and statistics had to stay reliable across refreshes and repeated renders.',
    ],
    approachTitle: 'My Role',
    approach: [
      {
        title: 'Home page',
        body: 'Visualized conflict ratios by category and placed cards for ongoing cases and for starting an emotion diary.',
      },
      {
        title: 'Case history page',
        body: 'Filtered completed cases by category and loaded the history with infinite scroll, linking into each case.',
      },
      {
        title: 'AI verdict page',
        body: 'Branched between solo and 1:1 modes, and for 1:1 cases visualized each side’s share of fault in a comparison graph.',
      },
      {
        title: 'Conflict type cards',
        body: 'Split the verdict and type tabs, designed 16 conflict-type cards, and added sharing.',
      },
    ],
    tools: [
      'Next.js 15',
      'TypeScript',
      'Zustand',
      'TanStack Query',
      'SCSS',
      'Prisma',
      'Supabase',
      'Next.js API Routes',
      'Gemini API',
      'NextAuth(Kakao)',
      'Vercel',
    ],
    stack: [
      {
        name: 'TanStack Query',
        reason: 'To re-fetch saved results from the server by the case ID in the URL, and share requests for the same case across screens',
        usage: 'AI verdicts, case history',
      },
      {
        name: 'Next.js API Routes',
        reason: 'To keep aggregation on the server and presentation on the front end',
        usage: 'Home page conflict statistics',
      },
      {
        name: 'Gemini API',
        reason: 'To analyze each side’s account and generate a verdict and apology suggestion',
        usage: 'AI verdict generation',
      },
    ],
    gallery: [
      { src: img('talkyowl-screens.webp'), caption: 'Home, case history, AI verdict' },
      { src: img('talkyowl-verdict.webp'), caption: 'Solo verdict, 1:1 fault comparison, conflict type' },
      { src: img('talkyowl-types.webp'), caption: 'Some of the 16 conflict-type cards' },
    ],
    troubleshooting: [
      {
        title: 'Verdicts disappeared on refresh',
        problem: 'The verdict was fetched in a parent component and passed down as props, so a refresh showed an empty screen.',
        approach: 'Had each screen re-fetch the saved verdict from the server using the case ID in the URL, sharing requests for the same case through TanStack Query. While a verdict is being generated, it re-checks up to a set number of times.',
        result: 'After a refresh, the verdict is loaded again from the server, and components no longer request the same data twice.',
      },
      {
        title: 'Moving statistics out of the render path',
        problem: 'Category percentages were calculated in front-end hooks, repeating the math on every render and duplicating logic.',
        approach: 'Moved the percentage calculation into the API and returned only the results.',
        result: 'Removed repeated calculations and duplicated logic, and split responsibilities: aggregation on the server, presentation on the front end.',
      },
    ],
    results: [
      'Built and shipped three pages: home, case history, and AI verdict',
      'Fixed empty screens on refresh with a shared TanStack Query cache',
      'Moved statistics that were recalculated on the front end into the API',
    ],
    retrospective: ['Deciding where data is calculated and where it is fetched shapes how stable a screen feels.'],
  },
}

export const MUSE_EN: Work = {
  slug: 'muse',
  kind: 'project',
  title: 'MUSE, an AI docent platform',
  summary: 'An AI docent that explains artworks in the perspective and tone you choose. I am turning the docent from my research into a real service.',
  period: '2026.06.20 - ongoing',
  team: 'Personal project',
  role: 'Planning, design, development',
  tags: ['AI service planning', 'Personalization', 'Policy design'],
  cover: { tone: 'mint', image: img('muse-hero.webp'), imageAlt: 'MUSE AI docent start screen', imagePosition: 'center' },
  featured: true,
  liveUrl: 'https://muse-nu-lemon.vercel.app/',
  repoUrl: 'https://github.com/wjdalss21/Docent',
  related: [{ slug: 'docent', note: 'The research MUSE grew out of: docent reviews analyzed to derive narration tones and experience attributes' }],
  detail: {
    overview: [
      'Instead of a guide that reads the same script for every artwork, MUSE writes explanations that match the tone and depth each visitor picks.',
      'It is a separate system from the research prototype (a team build on LangChain and RAG): I am building it alone as a Next.js and Claude web service to extend the personalization problem raised in the research.',
    ],
    problem: [
      'Every visitor has different interests and background, but there is only one explanation.',
      'AI explanations cost money per request, so repeated identical requests waste budget.',
    ],
    approachTitle: 'Key Features',
    approach: [
      { title: 'Artwork list', body: 'Artwork cards, search by title or artist, and QR scanning that jumps straight to a piece.' },
      {
        title: 'Tone selection',
        body: 'Four tone cards (formal, humorous, child-friendly, reflective) plus a slider for depth of explanation.',
      },
      { title: 'Artwork detail', body: 'Streams explanations by tab: background, meaning and symbolism, and relationships.' },
      { title: 'Q&A chatbot', body: 'Visitors can keep asking questions based on the explanation.' },
    ],
    planning: [
      {
        title: 'Evidence from the research',
        body: 'I collected 7,658 docent tour reviews and analyzed 3,071. Visitors cared about delivery and difficulty as well as an artwork’s background and meaning, so MUSE lets them choose the tone, depth, and attribute themselves.',
      },
      {
        title: 'Product hypothesis',
        body: 'If visitors can choose the perspective, tone, and depth, they will get an explanation that suits them better than one script for everyone.',
      },
      {
        title: 'Key requirement: tone selection',
        table: {
          head: ['Item', 'Definition'],
          rows: [
            ['User action', 'Pick formal, humorous, child-friendly, or reflective before the explanation starts.'],
            ['When to generate', 'Request an explanation once artwork, attribute, tone, and depth are all set.'],
            ['Scope', 'Apply the chosen tone and depth to both the explanation and the chatbot.'],
          ],
        },
      },
      {
        title: 'Policies and edge cases',
        table: {
          head: ['Situation', 'Handling', 'Status'],
          rows: [
            ['Same combination already stored', 'Show the stored explanation right away', 'Live'],
            ['Combination not stored', 'Generate with Claude, stream it, and store it when complete', 'Live'],
            ['Opened without choosing a tone', 'Send the visitor to tone selection', 'Live'],
            ['No artwork data', 'Do not generate an explanation', 'Live'],
            ['Another attribute chosen mid-generation', 'Cancel the earlier request and show the new one', 'Live'],
            ['Explanation request fails', 'Show an error message', 'Live'],
            ['Recovering from a failed request', 'Automatic retry and a retry button', 'Planned'],
            ['QR code unrelated to an artwork', 'Tell the visitor the code is not valid', 'Planned'],
          ],
        },
      },
      {
        title: 'Validation metrics',
        planned: true,
        body: 'I defined these as the metrics to validate at the MVP stage. None has been measured yet.',
        table: {
          head: ['Area', 'Metrics'],
          rows: [
            ['Usability', 'Share of QR scans that reach an explanation, generation completion rate'],
            ['User value', 'Satisfaction, match with the chosen tone, follow-up question rate'],
            ['Operations', 'Cache hit rate, cost per explanation, generation failure rate'],
          ],
        },
      },
      {
        title: 'AI explanation quality criteria',
        planned: true,
        body: 'I plan to build a test set from artwork, tone, and attribute combinations and score it on these criteria.',
        table: {
          head: ['Criterion', 'Question to check'],
          rows: [
            ['Tone match', 'Does the chosen tone come through?'],
            ['Accuracy', 'Does anything conflict with the artwork data?'],
            ['Relevance', 'Does it stay on the chosen attribute?'],
            ['Difficulty', 'Does the vocabulary fit the chosen depth?'],
          ],
        },
      },
    ],
    flow: ['QR scan', 'Tone & depth', 'Cache lookup', 'Claude explanation', 'Chat Q&A'],
    tools: [
      'Next.js 15',
      'TypeScript',
      'Zustand',
      'TanStack Query',
      'SCSS',
      'Supabase',
      'Next.js API Routes',
      'Claude API',
      'Vercel',
    ],
    stack: [
      {
        name: 'Claude API',
        reason: 'To generate explanations matched to the chosen tone and depth',
        usage: 'Streaming explanations by attribute, chatbot Q&A',
      },
      {
        name: 'Supabase',
        reason: 'To cache explanations and remove the cost of repeated requests',
        usage: 'docent_cache table',
      },
    ],
    gallery: [{ src: img('docent-screens.webp'), caption: 'Artwork list, tone selection, artwork explanation, QR scan' }],
    troubleshooting: [
      {
        title: 'An operating decision: stop paying twice for the same explanation',
        problem: 'The Claude API bills per request, so the more popular an artwork is, the more often the same explanation is paid for.',
        approach:
          'I judged that when the conditions are identical, regenerating costs more than it is worth. I designed a docent_cache table with a composite unique key of four values (artwork_id, attribute, tone, level). The Route Handler checks the cache first: if found it returns immediately, otherwise it generates the explanation with Claude and stores it.',
        result: 'Repeating the same combination returns the stored explanation, so cache hits do not call the generation API again. (Hit rate and response time were not measured separately.)',
      },
    ],
    slides: {
      overview: [{ src: img('docent-slide-21.webp'), caption: 'Starting point: the four-tone prototype from the docent research' }],
    },
    results: ['Built and deployed four key features on the web', 'Prevented repeat generation API calls for identical requests that hit the cache'],
    nextSteps: [
      { title: 'Audio guide (planned)', body: 'Convert generated explanations to speech with TTS. This also needs voice generation cost, audio storage, and playback.' },
      {
        title: 'Multilingual support (planned)',
        body: 'Let international visitors choose a language. The cache key needs a language value so each language is stored separately.',
      },
    ],
    retrospective: ['An AI feature only lasts as a service if its cost structure is designed alongside its quality.'],
  },
}

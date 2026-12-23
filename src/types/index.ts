export type WorkKind = 'project' | 'research'

export type WorkCategory = 'ai' | 'data' | 'ux'

export type CoverTone = 'navy' | 'accent' | 'mint' | 'paper'

export interface WorkCover {
  tone: CoverTone
  image?: string
  imageAlt?: string
  // object-position 값, 기본 top
  imagePosition?: string
}

export interface ApproachStep {
  title: string
  body: string
}

export interface StackItem {
  name: string
  reason: string
  usage: string
}

export interface GalleryImage {
  src: string
  caption: string
  // 세로 이미지는 폭을 좁혀 가운데 정렬
  portrait?: boolean
}

export interface Publication {
  title: string
  authors: string
  venue: string
  date: string
  url?: string
}

export interface TroubleShooting {
  title: string
  problem: string
  approach: string
  result: string
}

// 기획 근거 (가설, 지표, 정책, AS-IS/TO-BE 등). planned는 아직 측정·적용 전인 항목
export interface PlanningItem {
  title: string
  planned?: boolean
  body?: string
  table?: { head: string[]; rows: string[][] }
}

export type SlideSection = 'overview' | 'problem' | 'approach' | 'flow' | 'results'

export interface WorkDetail {
  overview: string[]
  problem: string[]
  approach: ApproachStep[]
  // 접근 방법 대신 쓸 섹션 제목 (예: 내 역할, 주요 기능)
  approachTitle?: string
  planning?: PlanningItem[]
  flow?: string[]
  // 사용한 전체 기술 목록 (배지로 표시)
  tools?: string[]
  stack?: StackItem[]
  gallery?: GalleryImage[]
  // 섹션별로 함께 보여줄 발표 자료 슬라이드
  slides?: Partial<Record<SlideSection, GalleryImage[]>>
  troubleshooting?: TroubleShooting[]
  publications?: Publication[]
  results: string[]
  nextSteps?: ApproachStep[]
  retrospective: string[]
}

export interface Work {
  slug: string
  kind: WorkKind
  category?: WorkCategory
  title: string
  summary: string
  period: string
  team: string
  role: string
  venue?: string
  award?: string
  tags: string[]
  cover: WorkCover
  isPrivate?: boolean
  featured?: boolean
  // 외부에서 직접 써볼 수 있는 서비스 링크
  liveUrl?: string
  repoUrl?: string
  // 확인 가능한 자료 (게시물, 계정, 논문 등 외부 링크)
  links?: { label: string; url: string }[]
  // 서로 이어지는 프로젝트 (상세 하단에 카드로 표시)
  related?: { slug: string; note: string }[]
  detail?: WorkDetail
}

export interface PublicationEntry {
  year: string
  title: string
  venue: string
  date: string
  note?: string
  href?: string
  url?: string
}

export interface CredentialDetail {
  label: string
  body: string
}

export interface Credential {
  title: string
  issuer: string
  date: string
  note?: string
  // 경력 항목에서 실제로 맡은 일을 소제목 + 설명으로 나열
  details?: CredentialDetail[]
  // 수상 목록에서 강조 표시
  highlight?: boolean
}

export interface SkillGroup {
  name: string
  items: StackItem[]
}

export type Lang = 'ko' | 'en'

export interface WhyQuestion {
  question: string
  project: string
  href: string
}

export interface LabeledValue {
  label: string
  value: string
}

export interface Competency {
  title: string
  body: string
  // 근거 프로젝트 링크
  links: { label: string; href: string }[]
}

export interface Competencies {
  title: string
  intro: string
  items: Competency[]
}

export interface ProfileContent {
  name: string
  role: string
  school: string
  headline: string[]
  intro: string
  email: string
  github: string
  githubLabel: string
  whyQuestions: WhyQuestion[]
  highlights: LabeledValue[]
  aboutTitle: string[]
  aboutParagraphs: string[]
  metrics: LabeledValue[]
  competencies: Competencies
  publications: PublicationEntry[]
  skillGroups: SkillGroup[]
  awards: Credential[]
  certificates: Credential[]
  activities: Credential[]
  contactTitle: string
  contactBody: string
}

export interface SiteContent {
  profile: ProfileContent
  works: Work[]
}

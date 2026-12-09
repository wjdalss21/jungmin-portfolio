import type { ProfileContent } from '../../types'

export const PROFILE_KO: ProfileContent = {
  name: '박정민',
  role: 'AX & AI 기획 지원자',
  school: '경기대학교 경영정보학과',
  headline: ['데이터로 문제를 찾고,', 'AI로 해결을 설계합니다'],
  intro: '사용자 데이터를 분석해 문제를 정의하고, AI 기능을 기획해 실제로 써 볼 수 있는 화면까지 만듭니다.',
  email: 'jungxmin21@gmail.com',
  github: 'https://github.com/wjdalss21',
  githubLabel: 'github.com/wjdalss21',
  whyQuestions: [
    { question: '왜 팔로워 수만 보고 인플루언서를 고를까?', project: 'IN-Fit', href: '/projects/infit' },
    { question: '왜 모든 관람객이 같은 설명을 들어야 할까?', project: '도슨트 AI', href: '/projects/docent' },
    { question: '왜 조회수가 팔로우로 이어지지 않을까?', project: 'SNS 실험', href: '/projects/sns-experiment' },
  ],
  highlights: [
    { label: '경력', value: '스텔라앤 AI 콘텐츠 기획 인턴' },
    { label: '수상', value: '학회 대상, 공모전 우수상, 해커톤 수상' },
    { label: '자격', value: 'SQLD, ADSP' },
  ],
  aboutTitle: ['“왜 만들어야 하는가”부터', '이해하고 시작합니다'],
  aboutParagraphs: [
    '어떤 프로젝트나 일을 맡든, 먼저 이 일을 왜 해야 하는지와 전체 흐름을 파악하려고 노력해왔습니다. 그 흐름 안에서 내가 어떤 기여를 할 수 있는지를 먼저 고민한 뒤 움직이는 사람이 되고자 합니다.',
    '스텔라앤 인턴으로 웹소설을 AI 영상으로 각색하는 플랫폼에 참여하면서도, 서비스의 목적과 제작 과정을 이해하는 데서 출발했습니다. 이후 사용자가 각 단계에서 무엇을 해야 하는지 쉽게 이해할 수 있을지, 복잡한 선택이나 설명이 이용에 어려움을 주지는 않을지 고민했습니다. 제가 맡은 업무 안에서 사용자의 입장으로 흐름을 살피며, 제작 과정을 더 쉽고 직관적으로 전달할 방법을 찾고자 노력했습니다.',
  ],
  metrics: [
    { value: '4', label: '기획 참여 프로젝트' },
    { value: '1', label: '학회 대상 수상' },
    { value: '2', label: '학술지 논문' },
  ],
  competencies: {
    title: '핵심 역량',
    intro: '문제를 이해하고, 데이터와 AI로 해결 방법을 구체화합니다.',
    items: [
      {
        title: '데이터 분석으로 사용자 요구와 개선 방향 도출',
        body: '사용자 리뷰와 비즈니스 데이터를 분석해 사람들이 무엇을 중요하게 여기고, 어디에서 어려움을 느끼는지 파악합니다. 스텔라앤 협업에서는 웹소설 영상화에 대한 독자 반응을 분석했고, 도슨트 UX 연구에서는 BERTopic으로 사용자 후기의 주요 속성을 도출했습니다. 분석 결과를 서비스와 콘텐츠의 개선 방향으로 연결해 왔습니다.',
        links: [
          { label: 'OSMU 인사이트', href: '/projects/osmu' },
          { label: '도슨트 UX 연구', href: '/projects/docent' },
        ],
      },
      {
        title: '사용자 관점의 AI 서비스 기획',
        body: '서비스의 목적과 이용 흐름을 이해하고, 사용자 요구를 기능과 평가 기준으로 구체화합니다. IN-Fit에서는 브랜드와 인플루언서의 적합도를 판단하는 평가 체계와 AI 에이전트 흐름을 기획했습니다. 스텔라앤 인턴에서는 각색·영상 제작 과정의 복잡한 선택과 설명을 사용자 입장에서 살피며, 더 직관적인 UX/UI로 전달할 방법을 고민했습니다.',
        links: [
          { label: 'IN-Fit', href: '/projects/infit' },
          { label: 'MITHRIL', href: '/projects/mithril' },
        ],
      },
      {
        title: '기획을 구현으로 연결하는 개발 역량',
        body: '기획한 아이디어를 실제 화면과 기능으로 옮기며 구현 과정의 제약을 함께 고려합니다. 개인 프로젝트 MUSE에서는 기획·디자인·개발을 수행하고, AI 해설의 반복 생성 비용을 줄이기 위한 캐시를 설계했습니다. 말해부엉에서는 홈·사건 기록·AI 판결 결과 화면을 구현하며 데이터 조회와 상태 처리 구조를 개선했습니다.',
        links: [
          { label: 'MUSE', href: '/projects/muse' },
          { label: '말해부엉', href: '/projects/talky-owl' },
        ],
      },
    ],
  },
  contactTitle: '만드는 사람과 보는 사람 사이의 간극을 직접 확인하며 기획합니다.',
  contactBody: '웹소설이든 숏폼이든, 함께 이야기 나눌 기회를 기다리고 있습니다.',
  publications: [
    {
      year: '2026',
      title: 'BERTopic 모델링 기반 도슨트 사용자 경험의 주요 속성 도출 및 UX 개선방안',
      venue: '한국IT서비스학회지',
      date: '2026.08',
      note: '주저자',
      href: '/projects/docent',
    },
    {
      year: '2026',
      title: 'IN-Fit: 멀티모달 AI 에이전트 기반 브랜드-인플루언서 적합도 분석 플랫폼',
      venue: '한국디지털산업학회 & 한국스마트미디어학회',
      date: '2026.04',
      note: '대상',
      href: '/projects/infit',
    },
    {
      year: '2025',
      title: '맞춤형 도슨트 생성 AI: LangChain과 RAG 활용 연구',
      venue: '한국IT서비스학회 추계학술대회',
      date: '2025.11',
      href: '/projects/docent',
    },
    {
      year: '2025',
      title: '개인형 이동장치(PM) 사고 유형별 심각도에 영향을 미치는 연관 요인 분석',
      venue: '한국지식경영학회 지식경영연구',
      date: '2025.09',
      note: 'KCI 게재',
      href: '/research/pm-accident',
      url: 'https://doi.org/10.15813/kmr.2025.26.3.013',
    },
    {
      year: '2025',
      title: 'AI 휴먼 기반 학습 모델 및 교육전략 연구',
      venue: '동국대학교, 경기대학교 공동 연구 (AI 휴먼 강의영상 제작, 보고서 작성)',
      date: '2025.05 - 2025.12',
    },
    {
      year: '2025',
      title: '개인형 이동장치(PM) 사고의 다차원적 특성 및 발생 요인 분석',
      venue: '한국IT서비스학회 춘계학술대회',
      date: '2025.05',
      href: '/research/pm-accident',
    },
  ],

  skillGroups: [
    {
      name: '데이터 분석',
      items: [
        {
          name: '리뷰 크롤링, 전처리',
          reason: '흩어진 사용자 반응을 분석 가능한 데이터로 만들기 위해 수집·정제 기준부터 정했습니다',
          usage: '멜론 리뷰 약 1만 건, 도슨트 리뷰 7,658건, OSMU 리뷰',
        },
        {
          name: 'BERTopic, 토픽 모델링',
          reason: '대량의 서술형 사용자 반응을 일관된 기준으로 구조화하기 위해',
          usage: '도슨트 UX 연구, OSMU, 멜론',
        },
        {
          name: '감성분석 (BERT, KoELECTRA)',
          reason: '긍정·부정 반응이 어디서 갈리는지 수치로 확인하기 위해',
          usage: 'OSMU 회차별 감성 추이, 멜론',
        },
        {
          name: 'CCA, 네트워크 분석',
          reason: '요인과 키워드가 서로 어떻게 연결되는지 구조로 보기 위해',
          usage: 'PM 사고 요인 연구, OSMU 키워드 네트워크',
        },
      ],
    },
    {
      name: 'AI 서비스 설계',
      items: [
        {
          name: 'LangChain, RAG',
          reason: '정확성이 필요한 도메인에서 근거 기반 생성 구조가 필요해서',
          usage: '맞춤형 도슨트 AI, 중·장년 AI 교육 추천',
        },
        {
          name: 'LangGraph',
          reason: '여러 에이전트의 실행 흐름과 상태를 하나로 관리하기 위해',
          usage: 'IN-Fit 멀티 에이전트 설계',
        },
      ],
    },
    {
      name: 'AI 콘텐츠',
      items: [
        {
          name: 'Seedance 2.5, Higgsfield, Gemini',
          reason: '적은 인원으로 여러 영상 형식과 기획 초안을 빠르게 실험하기 위해',
          usage: 'AI 콘텐츠 SNS 실험, MITHRIL',
        },
      ],
    },
  ],

  awards: [
    { title: 'IN-Fit, 대상', issuer: '한국디지털산업학회 & 한국스마트미디어학회', date: '2026.04' },
    { title: '중·장년 AI 교육 추천 에이전트, 우수상', issuer: '연세대학교 지역사회 경험학습 공모전', date: '2025.12', highlight: true },
    {
      title: '호텔 추천 AI 챗봇, Service 분야 수상',
      issuer: 'Kensington College of Business Hackathon',
      date: '2025.08',
    },
  ],

  certificates: [
    { title: 'SQLD', issuer: '한국데이터산업진흥원', date: '2026.03' },
    { title: 'OPIc IM1', issuer: 'ACTFL', date: '2025.12', note: '2027.12까지 유효' },
    { title: 'ADSP', issuer: '한국데이터산업진흥원', date: '2025.09' },
  ],

  activities: [
    {
      title: 'AI 콘텐츠 기획 인턴',
      issuer:
        '스텔라앤에서 AI 웹소설 각색·영상화 플랫폼 MITHRIL의 기능 기획에 참여하고, 생성형 영상 모델 실험과 오리지널 IP 채널 운영을 맡았습니다.',
      date: '2026.07 - 2026.10',
      details: [
        {
          label: 'IP 캐릭터 비디오 생성 기능 건의',
          body: '원작이 있어야만 영상을 만들 수 있던 구조에서, 원작 없이 IP 캐릭터 설정부터 비디오 생성까지 이어지는 경로를 건의했습니다. 제품에 반영되어 이용 경로가 1개에서 2개로 늘었습니다.',
        },
        {
          label: '제작 파이프라인 기획 참여',
          body: '스토리 각색, 캐릭터·아이템 설정, 이미지 생성, 비디오 생성으로 이어지는 4단계 파이프라인을 영상 제작 지식이 없는 사용자도 쓸 수 있다는 기준으로 구체화했습니다. 트레일러 각색 파이프라인을 탑다운 구조로 재설계하는 작업에도 참여했습니다.',
        },
        {
          label: '프롬프트·영상 모델 실험',
          body: 'Gemini로 트레일러 변환 품질을 테스트하고, Higgsfield·Seedance 2.5 등 영상 모델을 프롬프트 단위로 실험했습니다. 경쟁 툴 5종을 비교해 상황별 판단 기준을 팀과 함께 정리했습니다.',
        },
        {
          label: '오리지널 IP 채널 운영',
          body: '별수, 아린, AI 실사 드라마 3종을 업로드하며 조회수와 팔로워 전환을 나눠 분석했습니다. 별수는 광고 없이 누적 16만 조회를 기록했습니다.',
        },
      ],
    },
    {
      title: 'SoDAlab 연구실 학부생',
      issuer:
        'E비즈니스 연구실(SoDAlab)에서 E커머스 등 비즈니스 데이터를 활용한 데이터 수집·전처리, 통계·텍스트 분석, 논문 작성 및 학술 발표를 수행했습니다.',
      date: '2025.02 - 2026.05',
      details: [
        {
          label: '개인형 이동장치(PM) 사고 분석',
          body: '경찰청 공공데이터를 분석해 사고 유형별 심각도 영향 요인을 도출했습니다. 데이터 분석과 논문 작성을 담당했으며, 한국IT서비스학회 발표 및 KCI 학술지 게재로 이어졌습니다.',
        },
        {
          label: '맞춤형 도슨트 AI 연구',
          body: '관람객의 관심사와 배경지식에 맞춰 설명하는 LangChain·RAG 기반 서비스를 기획했습니다. 후속 연구에서는 사용자 후기를 분석해 UX 속성과 개선안을 도출하고, 주저자로 학술지에 게재했습니다.',
        },
        {
          label: '기업·대학 공동연구',
          body: '스텔라앤 협업으로 웹소설 영상화 관련 사용자 반응을 분석했으며, 동국대와 AI 휴먼 강의영상 제작 및 보고서 작성을 수행했습니다.',
        },
        { label: '연구실 운영', body: '홈페이지 제작과 인스타그램 운영을 담당했습니다.' },
      ],
    },
  ],
}

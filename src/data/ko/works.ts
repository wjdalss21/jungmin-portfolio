import type { Work } from '../../types'
import { img } from '../assets'
import { MUSE_KO, TALKY_OWL_KO } from './works-dev'


export const WORKS_KO: Work[] = [
  {
    slug: 'mithril',
    kind: 'project',
    title: 'MITHRIL',
    summary: '웹소설·웹툰 원작을 숏폼 애니메이션 초안으로 바꾸는 AI 비디오 제작 플랫폼. 출시 전 서비스라 공개 가능한 범위에서 제 기여를 정리했습니다.',
    period: '2026.07 - 2026.10',
    team: '스텔라앤',
    role: 'AI 콘텐츠 기획 인턴',
    tags: ['프로세스 개선', '이용 경로 기획', 'AI 콘텐츠'],
    cover: { tone: 'navy', image: img('mithril-home.webp'), imageAlt: 'MITHRIL 제작 방식 선택 화면', imagePosition: 'left top' },
    featured: true,
    detail: {
      overview: [
        'MITHRIL은 웹소설, 웹툰, 만화 원작을 예고편이나 시리즈 형태의 숏폼 애니메이션 초안으로 바꾸는 스텔라앤의 AI 비디오 제작 플랫폼입니다.',
        '저는 AI 콘텐츠 기획 인턴으로 기능 개발 단계 기획에 참여해, 원작 없이도 영상을 만들 수 있는 IP 캐릭터 비디오 생성 경로를 건의했고 제품에 반영됐습니다. 생성형 영상 모델 프롬프트 실험, 경쟁 툴 비교, 트레일러 변환 품질 테스트도 맡았습니다. 출시 전이라 공개 가능한 범위로만 적었습니다.',
      ],
      problem: [
        '기존 프로세스는 웹소설 원작이 있어야만 비디오를 만들 수 있어, 원작이 없는 사용자는 도구를 쓸 수 없었습니다.',
        '웹소설 원작을 트레일러 형식의 짧은 영상으로 압축하는 품질이 프롬프트 구성에 따라 크게 달라졌습니다.',
      ],
      approachTitle: '내 역할',
      approach: [
        { title: 'IP 캐릭터 비디오 생성 경로 건의', body: '원작 없이 자신만의 IP 캐릭터를 설정하는 것부터 비디오 생성까지 이어지는 경로를 직접 건의했습니다. 영상 제작 지식이 없는 사용자도 바로 쓸 수 있어야 한다는 기준으로 4단계 파이프라인 기능을 구체화·수정하는 작업에 참여했습니다.' },
        { title: '트레일러 변환 품질 테스트', body: 'Gemini로 원작의 트레일러 변환 품질을 테스트하며, 공유된 프롬프트 사례를 조사·비교해 원하는 톤을 얻는 방법을 정리했습니다.' },
        { title: '영상 모델·경쟁 툴 비교', body: '팀에서 Higgsfield, Seedance 2.5 등 영상 모델을 프롬프트 단위로 실험했고, 경쟁 툴 5종(Higgsfield, LTX Studio, Toonkit 등)을 비교해 상황별 판단 기준을 팀과 함께 정리했습니다.' },
        { title: '각색 파이프라인 재설계 참여', body: '트레일러 각색 파이프라인을 바텀업에서 탑다운 구조로 재설계하는 작업에 참여했습니다.' },
      ],
      planning: [
        {
          title: 'AS-IS와 TO-BE',
          table: {
            head: ['구분', 'AS-IS', 'TO-BE'],
            rows: [
              ['시작 조건', '웹소설 원작이 있어야 함', '원작 또는 내 IP 캐릭터'],
              ['제작 흐름', '원작 → 스토리 각색 → 영상', '기존 흐름 + 캐릭터 설정 → 프롬프트 → 영상'],
              ['원작이 없는 사용자', '시작할 수 없음', '캐릭터 설정부터 시작'],
              ['이용 경로', '1개', '2개 (제품 반영)'],
            ],
          },
        },
      ],
      flow: ['스토리 각색', '캐릭터·아이템 설정', '이미지 생성', '비디오 생성'],
      tools: ['Gemini', 'Higgsfield', 'Seedance 2.5'],
      gallery: [
        { src: img('mithril-landing.webp'), caption: '시작 화면. 원작으로 예고편이나 시리즈를 만드는 제작 방식을 고릅니다.' },
        { src: img('mithril-video.webp'), caption: '트레일러 제작의 영상 단계. 승인된 스토리보드로 샷별 영상 클립을 만들고, 샷마다 프롬프트를 고칠 수 있습니다.' },
        { src: img('mithril-create.webp'), caption: 'IP 캐릭터 비디오 생성. 원작 없이 캐릭터를 설정한 뒤, 프롬프트에 @로 캐릭터를 불러와 영상을 만듭니다.' },
      ],
      results: [
        '건의한 IP 캐릭터 비디오 생성 기능이 제품에 반영되어, 스토리 각색 한 가지뿐이던 이용 경로가 2개로 늘었습니다',
        '경쟁 툴 5종 비교로 상황별 판단 기준 정리 (팀)',
      ],
      retrospective: [
        '품질 테스트에서 오류를 한꺼번에 과하게 교정하다 오히려 결과가 나빠지는 실수를 겪었습니다. 이후에는 개선 단위를 작게 나눠 하나씩 검증했습니다.',
      ],
    },
  },
  {
    slug: 'infit',
    kind: 'project',
    title: 'IN-Fit',
    summary:
      '팔로워 수가 아니라 콘텐츠 자체를 읽는 브랜드와 인플루언서 적합도 분석 멀티모달 AI 에이전트.',
    period: '2026.04',
    team: '박정민, 박진서, 강채연',
    role: '기획 및 방향 조율',
    venue: '한국디지털산업학회 & 한국스마트미디어학회 춘계학술대회',
    award: '대상',
    tags: ['문제 정의', '평가 체계 설계', 'AI 에이전트 기획'],
    cover: { tone: 'accent', image: img('infit-home.png'), imageAlt: 'IN-Fit 홈 화면' },
    featured: true,
    liveUrl: 'https://infit-ten.vercel.app/',
    links: [{ label: '발표 자료 (PDF, 25쪽)', url: `${import.meta.env.BASE_URL}files/infit-presentation.pdf` }],
      detail: {
      overview: [
        '브랜드가 협업할 인플루언서를 고를 때 팔로워 수, 조회수 같은 단편 지표에만 의존한다는 한계에서 출발했습니다. 숫자만으로는 콘텐츠 톤이 브랜드와 실제로 맞는지 알 수 없다고 판단해, 텍스트뿐 아니라 이미지와 영상까지 함께 읽는 멀티모달 AI 에이전트를 기획했습니다.',
        'Source Credibility Theory(Ohanian, 1990)의 전문성, 신뢰성, 매력성 3요소를 평가 체계의 뼈대로 삼았고, 7개의 전문 에이전트가 후보 탐색부터 최종 점수 산출까지 순차적으로 수행합니다.',
      ],
      problem: [
        'HypeAuditor, Upfluence, 마피아엑스 등 주요 플랫폼의 공개 자료를 비교한 결과, 팔로워·조회수·ER 같은 정량 지표 중심의 기능이 주를 이뤘습니다.',
        '영상·텍스트·이미지를 함께 분석해 브랜드 적합성을 판단하는 기능은 공개 자료에서 확인하지 못했습니다.',
        '그래서 최종 판단은 담당자의 수작업 검토에 의존하는 경우가 많습니다.',
      ],
      approach: [
        {
          title: '문제 정의',
          body: '국내외 플랫폼 4곳의 공개 기능을 비교해 “콘텐츠 질적 평가”를 빈 영역으로 정의했습니다.',
        },
        {
          title: '평가 체계 설계',
          body: '전문성, 신뢰성, 매력성을 음성, 텍스트, 영상 프레임 단서로 나눠 각각 가중치를 둔 채점 기준을 만들었습니다.',
        },
        {
          title: '방향 조율',
          body: '논의가 텍스트 분석 방법론 위주로만 쏠리는 흐름을 발견하고 “지금 이게 멀티모달 설계가 맞나”라는 의견을 다시 냈습니다. 팀은 원래 방향으로 논의를 재정립했습니다.',
        },
        {
          title: '에이전트 구조화',
          body: 'LangGraph 오케스트레이터 아래 7개 에이전트가 역할을 나눠 수행하도록 흐름을 설계했습니다.',
        },
      ],
      planning: [
        {
          title: '판단 기준별로 필요한 데이터',
          table: {
            head: ['판단 기준', '데이터', '확인하는 내용'],
            rows: [
              ['전문성', '음성, 텍스트, 영상 프레임, 해시태그', '성분·수치 같은 구체적 근거, 시연과 비교 장면'],
              ['신뢰성', '음성, 텍스트, 광고 표기', '과장 표현, 단점 언급, 협찬 표기 여부'],
              ['매력성', '영상, 커버 이미지, 좋아요·댓글', '색감·조명·구도의 완성도, 공개된 반응'],
              ['리스크', '외부 뉴스', '부정 이슈. 3개 이상이면 추천에서 제외'],
            ],
          },
        },
        {
          title: '에이전트를 나눈 이유',
          body: '기준마다 봐야 할 데이터와 채점 방식이 다릅니다. 그래서 적합도 판단을 한 번에 맡기지 않고 단계별로 역할을 나눠, 점수와 비추천 이유를 기준별로 확인할 수 있게 했습니다.',
        },
        {
          title: '다음 검증 단계',
          planned: true,
          body: '브랜드 담당자의 평가와 IN-Fit 결과를 비교해 추천 정확도를 확인할 계획입니다.',
          table: {
            head: ['비교 항목', '확인할 질문'],
            rows: [
              ['추천 상위 채널 일치율', '담당자가 고른 채널이 상위 추천에 들어 있는가'],
              ['항목별 점수 상관', '전문성, 신뢰성, 매력성 점수의 경향이 비슷한가'],
              ['비추천 이유의 적절성', '담당자가 납득할 수 있는 이유인가'],
            ],
          },
        },
      ],
      flow: [
        '브랜드 조건 입력',
        '후보 탐색',
        '허수 의심 지수',
        '전문성, 신뢰성, 매력성 평가',
        '리스크 스크리닝',
        '최종 점수 리포트',
      ],
      stack: [
        {
          name: 'LangGraph',
          reason: '7개 에이전트의 실행 순서와 상태를 한 그래프로 관리해야 했기 때문',
          usage: '오케스트레이터와 에이전트 간 분석 흐름 설계',
        },
        {
          name: 'GPT-4V, Whisper',
          reason: '텍스트만으로는 영상 톤과 화자의 신뢰도를 읽을 수 없어서',
          usage: '영상 프레임 심미성, 음성 어조와 과장 표현 분석',
        },
        {
          name: 'YouTube Data API',
          reason: '실제 채널 데이터로 후보군을 확보하기 위해',
          usage: '키워드 기반 후보 50개 수집과 메타데이터 확보',
        },
      ],
      gallery: [
        { src: img('infit-input.png'), caption: '사용자 요구사항 입력' },
        { src: img('infit-analysis.png'), caption: '에이전트 분석 진행' },
        { src: img('infit-result.png'), caption: '평가 기반 추천 채널' },
        { src: img('infit-reject.png'), caption: '비추천 채널과 판단 이유' },
      ],
      slides: {
        overview: [{ src: img('infit-slide-08.webp'), caption: '제안 배경: 기존 툴의 한계와 멀티 에이전트의 결합' }],
        problem: [{ src: img('infit-slide-07.webp'), caption: '국내외 플랫폼 비교와 공통 한계점' }],
        approach: [{ src: img('infit-slide-10.webp'), caption: '전문성·신뢰성·매력성 평가 체계' }, { src: img('infit-slide-12.webp'), caption: 'Agent 3 전문성 평가: 데이터별 가중치와 선행연구' }],
        flow: [{ src: img('infit-slide-09.webp'), caption: 'IN-Fit 멀티 에이전트 전체 구조' }, { src: img('infit-slide-18.webp'), caption: 'Agent 6·7 리스크 스크리닝과 최종 점수 산출' }],
        results: [{ src: img('infit-slide-23.webp'), caption: '기대효과' }, { src: img('infit-slide-24.webp'), caption: '활용 대상과 서비스 확장 로드맵' }],
      },
      results: [
        '한국디지털산업학회 & 한국스마트미디어학회 공동 학술대회 대상 (2026.04)',
        '정량 지표 중심 선정에서 콘텐츠 품질 기반 선정으로 옮겨가는 평가 모델 제안 (추천 결과의 정확도 검증은 향후 과제)',
      ],
      retrospective: [
        '혼자만 느끼는 문제인지 몇 번을 망설였지만, 처음 목적에서 멀어지고 있다는 확신이 들 때 말하는 것이 기획자의 역할이라는 걸 배웠습니다.',
        '좋은 평가 체계는 이론적 근거가 있어야 팀 안에서도 설득력이 생깁니다.',
      ],
    },
  },
  TALKY_OWL_KO,
  MUSE_KO,
  {
    slug: 'docent',
    kind: 'project',
    title: '맞춤형 도슨트 AI와 UX 후속 연구',
    summary:
      '관람객 관심사에 맞춰 설명을 바꾸는 RAG 도슨트를 만들고, 사용자 경험은 어땠는지 후속 연구로 직접 확인했습니다.',
    period: '2025.11 - 2026.08',
    team: '박정민, 박진서, 송민호, 이소현',
    role: '기획, 후속 연구 주저자',
    venue: '한국IT서비스학회',
    award: '학술지 게재',
    tags: ['LangChain', 'RAG', 'BERTopic'],
    cover: { tone: 'navy', image: img('docent-cover.webp'), imageAlt: 'BERTopic 모델링 기반 도슨트 설명 경험 요소 도출 발표 표지', imagePosition: 'center' },
    featured: true,
    links: [{ label: '연구 발표 자료 (PDF, 24쪽)', url: `${import.meta.env.BASE_URL}files/docent-presentation.pdf` }],
    related: [{ slug: 'muse', note: '이 연구에서 설계한 톤 선택·속성별 해설을 Next.js와 Claude 기반 웹서비스로 직접 구현하고 있는 개인 프로젝트' }],
      detail: {
      overview: [
        '전시물마다 고정된 설명을 읽어주는 기존 도슨트와 달리, 관람객의 관심사와 배경지식에 맞춰 설명을 다르게 구성해주는 LangChain, RAG 기반 도슨트 AI를 기획했습니다.',
        '발표 이후 “기술이 잘 작동하는 것”과 “사용자가 좋은 경험으로 느끼는 것”을 따로 확인해야 한다고 판단해, 후속 연구로 사용자 경험을 분석했습니다.',
      ],
      problem: [
        '기존 오디오 가이드는 관람객이 누구든 같은 설명을 제공합니다.',
        '생성형 도슨트가 실제로 어떤 경험을 주는지에 대한 사용자 관점의 근거가 없었습니다.',
      ],
      approach: [
        {
          title: '도슨트 AI 설계',
          body: '전시 지식베이스를 벡터 DB로 구축하고, 관람객 프로파일에 따라 설명 수준과 어휘를 조절하는 RAG 파이프라인을 설계했습니다.',
        },
        {
          title: '도슨트 경험 리뷰 수집',
          body: '마이리얼트립에서 세계 주요 박물관·미술관 6곳의 도슨트 투어 리뷰 7,658건(2019.10~2025.09)을 수집하고, 사전에 정한 포함·제외 기준과 연구자 2인 교차 검토로 3,071건을 정제했습니다.',
        },
        {
          title: '토픽 모델링',
          body: 'Ko-SRoBERTa 임베딩 기반 BERTopic으로 토픽을 도출하고, 토픽 일관성·다양성 지표와 정성 검토를 함께 보고 토픽 수를 4개로 정했습니다. 토픽명은 TCREI 구조의 프롬프트로 LLM이 생성하고 연구자 검토로 확정했습니다.',
        },
        {
          title: 'UX 개선안 도출',
          body: '도출한 4가지 경험 속성(작품 배경, 전달 방식, 작품 의미·상징, 난이도 조절 및 관점 전환)을 UX Honeycomb 모델과 연결해, 설정·콘텐츠·확장 3단계의 디지털 도슨트 설계 방향을 제안했습니다.',
        },
      ],
      flow: ['지식베이스 구축', 'RAG 해설 생성', '도슨트 리뷰 수집', 'BERTopic 분석', 'UX 개선안'],
      stack: [
        {
          name: 'LangChain, RAG',
          reason: '전시 정보는 정확해야 하므로 생성 전에 근거 문서를 검색하는 구조가 필요했기 때문',
          usage: '작품 지식 검색과 멀티턴 해설 생성',
        },
        {
          name: 'BERTopic',
          reason: '서술형 후기는 분량이 많고 표현이 다양해 사람이 분류하면 기준이 흔들리기 때문',
          usage: '리뷰 3,071건 토픽 모델링과 UX 속성 도출',
        },
      ],
      publications: [
        {
          title: '맞춤형 도슨트 생성 AI: LangChain과 RAG 활용 연구',
          authors: '박정민, 박진서, 송민호, 이소현',
          venue: '한국IT서비스학회 추계학술대회',
          date: '2025.11.12',
        },
        {
          title: 'BERTopic 모델링 기반 도슨트 사용자 경험의 주요 속성 도출 및 UX 개선방안',
          authors: '박정민 외',
          venue: '한국IT서비스학회지',
          date: '2026.08',
        },
      ],
      slides: {
        overview: [
          { src: img('docent-slide-07.webp'), caption: '연구 목적과 연구 질문(RQ)' }
        ],
        problem: [
          { src: img('docent-slide-05.webp'), caption: '현재 디지털 도슨트 서비스의 한계' },
          { src: img('docent-slide-06.webp'), caption: '선행 연구와 연구 공백' }
        ],
        approach: [
          { src: img('docent-slide-08.webp'), caption: '연구 방법: BERTopic, LLM 라벨링, Honeycomb 대응' },
          { src: img('docent-slide-15.webp'), caption: '토픽 수 결정: NPMI·Topic Diversity와 정성 검토' },
          { src: img('docent-slide-17.webp'), caption: 'LLM 토픽 라벨링 과정' }
        ],
        flow: [
          { src: img('docent-slide-16.webp'), caption: '도출된 4가지 도슨트 경험 속성' },
          { src: img('docent-slide-18.webp'), caption: '내용적 속성(What)과 방식적 속성(How)' },
          { src: img('docent-slide-19.webp'), caption: '속성과 UX Honeycomb 요소의 대응' }
        ],
        results: [
          { src: img('docent-slide-21.webp'), caption: '프로토타입: 4가지 해설 톤 선택' },
          { src: img('docent-slide-22.webp'), caption: '프로토타입: 속성별 해설 화면' },
          { src: img('docent-slide-23.webp'), caption: '학술적·실무적 시사점' }
        ],
      },
      results: [
        '한국IT서비스학회 추계학술대회 발표 (2025.11)',
        '한국IT서비스학회지 게재, 주저자 (2026.08)',
        '도슨트 경험 리뷰 3,071건에서 4가지 경험 속성을 도출하고 디지털 도슨트 설계 방향 제안',
      ],
      retrospective: [
        '기술 검증과 사용자 검증은 별개의 단계라는 걸 체감했습니다.',
        '스스로 던진 질문을 끝까지 연구로 가져간 경험이 이후 기획에서 “왜”를 먼저 묻는 습관이 되었습니다.',
        '이 연구의 프로토타입은 LangChain·RAG 기반 팀 작업이고, 이후 연구에서 제기한 문제를 개인 프로젝트 MUSE(Claude 기반 별도 웹서비스)로 확장해 구현하고 있습니다.',
      ],
    },
  },
  {
    slug: 'sns-experiment',
    kind: 'project',
    title: 'AI 콘텐츠 SNS 실험, 별수와 아린',
    summary:
      '세 갈래 AI 콘텐츠를 직접 운영하며, 높은 조회수가 팔로우 전환으로 이어지지 않는다는 점을 관찰했습니다.',
    period: '2025 - 2026',
    team: '스텔라앤',
    role: '콘텐츠 기획, 트렌드 리서치',
    award: '별수 16만 조회',
    tags: ['프롬프트 트렌드 리서치', 'AI 콘텐츠·숏폼 트렌드 리서치'],
    cover: { tone: 'paper', image: img('sns-byeolsu.webp'), imageAlt: '별수 릴스 화면', imagePosition: 'center 35%' },
    featured: true,
      links: [
      { label: '별수 릴스 (Instagram)', url: 'https://www.instagram.com/reel/DdGe27uiqEh/' },
      { label: '아린 계정 (Instagram)', url: 'https://www.instagram.com/stelland_arin/' },
    ],
    detail: {
      overview: [
        '2030 직장인 타겟 “별수”, 글로벌 타겟 IP 캐릭터 “아린”, 떠오르는 AI 실사 드라마 형식까지 세 갈래 콘텐츠를 직접 운영하며 반응을 비교했습니다.',
      ],
      problem: [
        'AI로 만든 콘텐츠가 사람들에게 어떻게 받아들여지는지, 실제 채널 데이터로 확인할 필요가 있었습니다.',
      ],
      approach: [
        { title: '타겟 분리', body: '국내 2030 직장인, 글로벌 시청자, 드라마 시청자로 타겟을 나눠 콘텐츠 방향을 설계했습니다.' },
        { title: '제작과 운영', body: 'Seedance 2.5 등 생성형 영상 도구로 콘텐츠를 만들고 직접 업로드와 운영을 맡았습니다.' },
        { title: '반응 비교', body: '조회수와 팔로워 전환을 함께 보며 형식별 반응 차이를 비교했습니다.' },
      ],
      stack: [
        {
          name: 'Seedance 2.5, Higgsfield',
          reason: '적은 인원으로 여러 형식을 빠르게 실험해야 했기 때문',
          usage: '캐릭터 숏폼과 실사 드라마형 영상 제작',
        },
      ],
      gallery: [
        { src: img('sns-byeolsu.webp'), caption: '별수 릴스. 직장인 익명 커뮤니티 글을 귀여운 캐릭터 영상과 함께 보여 주는 형식입니다.', portrait: true },
      ],
      results: [
        '광고 집행 없이 별수 콘텐츠만으로 누적 16만 조회 (단일 영상 최고 14.3만)',
        '조회수에 비해 팔로워 전환이 낮았습니다. 콘텐츠마다 타깃·주제·형식이 달라 AI 여부의 영향을 따로 분리하지는 못했습니다.',
      ],
      retrospective: [
        '조회수는 관심이고 팔로우는 기대라는 걸 배웠습니다. 다음 실험에서는 전환까지 설계에 포함하려 합니다.',
      ],
    },
  },
  {
    slug: 'osmu',
    kind: 'project',
    category: 'data',
    title: '웹툰·웹소설 영상화 OSMU 인사이트',
    summary: 'UGC 감성분석으로 웹소설이 애니메이션으로 전환될 때 사용자의 흥미 포인트를 도출한 기업 협업 프로젝트.',
    period: '2025.11 - 2026.01',
    team: '박정민, 박진서',
    role: '데이터 분석, 인사이트 도출',
    venue: '스텔라앤 기업 협업',
    tags: ['UGC', '감성분석', 'OSMU'],
    cover: { tone: 'navy', image: img('osmu-cover.webp'), imageAlt: '웹소설-애니메이션 매체 전환(OSMU)의 사용자 주요 흥미 포인트 도출 발표 표지', imagePosition: 'center' },
      featured: true,
    links: [{ label: '발표 자료 (PDF, 18쪽)', url: `${import.meta.env.BASE_URL}files/osmu-presentation.pdf` }],
    detail: {
      overview: [
        '웹소설, 웹툰이 애니메이션이나 드라마로 전환될 때 소비자가 어디에서 만족하고 실망하는지를 리뷰와 커뮤니티 데이터로 분석했습니다. 기업 협업 특성상 공개 가능한 범위만 정리했습니다.',
      ],
      problem: [
        '원작의 어떤 요소가 영상화 흥행을 좌우하는지 데이터 근거가 부족했습니다.',
        '팬 커뮤니티에 흩어진 반응을 구조화된 인사이트로 바꿀 필요가 있었습니다.',
      ],
      approach: [
        { title: 'UGC 수집', body: '원작과 영상화 작품의 리뷰, 커뮤니티 게시글 약 1만 건을 수집하고, 전처리 후 약 3,000건을 분석에 활용했습니다.' },
        { title: '감성분석', body: '매체 전환 전후 감성 변화를 비교하고 키워드를 추출했습니다.' },
        { title: '흥미 포인트 분류', body: '캐릭터, 스토리, 작화, 음악 등 요소별로 반응을 나눴습니다.' },
      ],
      flow: ['UGC 수집', '감성분석', '요소별 분류', '경쟁작 비교', '전략 제언'],
      slides: {
        overview: [
          { src: img('osmu-slide-05.webp'), caption: '프로젝트 방향: 2차 창작물(애니메이션) 시청자 반응 분석' }
        ],
        problem: [
          { src: img('osmu-slide-04.webp'), caption: '스텔라앤의 영상화 전략과 필요한 데이터' }
        ],
        approach: [
          { src: img('osmu-slide-06.webp'), caption: '데이터 분석 진행 방법' },
          { src: img('osmu-slide-07.webp'), caption: '판타지 3개 작품 리뷰 4,200건 분석 방법' },
          { src: img('osmu-slide-14.webp'), caption: '나 혼자만 레벨업 회차별 감성 분석 (706건)' }
        ],
        results: [
          { src: img('osmu-slide-09.webp'), caption: '토픽 모델링 결과: 6개 시청 경험 요인' },
          { src: img('osmu-slide-10.webp'), caption: '긍정 반응 핵심' },
          { src: img('osmu-slide-12.webp'), caption: '부정 반응 핵심' },
          { src: img('osmu-slide-17.webp'), caption: '흥미 하락 포인트와 VoC 기반 리스크' },
          { src: img('osmu-slide-18.webp'), caption: '추후 진행 방향' }
        ],
      },
      results: [
        '초기 반응에서는 캐릭터 비주얼과 성우 캐스팅에 대한 언급이 긍정·부정 감성과 함께 자주 나타났습니다 (관찰된 반응이며 인과관계는 검증하지 않음)',
        '원작 팬은 스토리 충실도에, 신규 유입층은 세계관과 성장 서사에 더 많이 반응하는 경향을 보였습니다',
      ],
      retrospective: [
        '기업 프로젝트에서는 분석 결과가 바로 의사결정에 쓰이므로, 정확도만큼 전달의 명확성이 중요하다는 걸 배웠습니다.',
      ],
    },
  },
  {
    slug: 'hotel-chatbot',
    kind: 'project',
    category: 'ai',
    title: '리뷰 기반 호텔 추천 AI 챗봇',
    summary: '투숙객 리뷰를 속성별로 분해해, 자연어 질문에 근거와 함께 호텔을 추천하는 챗봇.',
    period: '2025.08',
    team: '박정민, 주수빈, 브루나이 현지 팀원 1명',
    role: '서비스 기획, 데이터 설계',
    venue: 'Kensington College of Business Global AI & SW Hackathon',
    award: 'Service 분야 수상',
    tags: ['챗봇', '개인화 추천', '해커톤'],
    cover: { tone: 'mint' },
      detail: {
      overview: [
        '별점이 아닌 실제 리뷰 내용을 분석해 “조용하고 시내에서 가까운 곳”처럼 구체적인 니즈에 맞는 호텔을 추천하는 AI 챗봇입니다.',
      ],
      problem: [
        '기존 추천은 가격과 별점 위주라 개인 취향을 반영하지 못합니다.',
        '수백 개의 리뷰를 직접 읽지 않고 핵심만 얻을 방법이 없습니다.',
      ],
      approach: [
        { title: '리뷰 전처리', body: '리뷰를 청결도, 위치, 서비스, 시설 등 속성별로 분류했습니다.' },
        { title: '속성 인덱싱', body: '속성별 리뷰를 임베딩해 벡터로 저장했습니다.' },
        { title: '대화형 추천', body: '자연어 질문을 해석해 추천하고, 그 근거를 리뷰로 설명하도록 설계했습니다.' },
      ],
      flow: ['리뷰 수집', '속성 분류', '임베딩', '대화형 추천', '근거 제시'],
      results: ['글로벌 해커톤 Service 분야 수상 (2025.08)', '대화형 추천 챗봇 프로토타입 시연'],
      retrospective: ['해커톤에서는 완벽한 기술보다 명확한 문제 정의와 사용자 가치를 빠르게 증명하는 게 핵심이었습니다.'],
    },
  },
  {
    slug: 'edu-agent',
    kind: 'project',
    category: 'ai',
    title: '중·장년 맞춤형 AI 교육 추천 에이전트',
    summary:
      '재취업을 준비하는 중장년의 직무 경험을 단계형 대화로 파악해, 흩어진 공공·민간 AI 강의 중 맞는 강의를 추천 이유와 함께 연결하는 에이전트.',
    period: '2025.12',
    team: '박정민, 정성회, 박진서, 강채연',
    role: '데이터 수집, 아이디어 기획, 발표 자료 제작',
    venue: '연세대학교 산업·사회 문제 해결을 위한 지역사회 경험학습 공모전',
    award: '우수상',
    tags: ['AI 에이전트', 'RAG', '재취업 지원'],
    cover: { tone: 'accent', image: img('dasibom-cover.webp'), imageAlt: '다시,봄 중·장년 맞춤형 AI 교육 추천 에이전트 발표 표지', imagePosition: 'center' },
    featured: true,
    links: [{ label: '발표 자료 (PDF, 15쪽)', url: `${import.meta.env.BASE_URL}files/dasibom-presentation.pdf` }],
    detail: {
      overview: [
        '기업이 원하는 AI 활용 역량과 디지털 격차를 겪는 중장년층 사이의 불일치를 줄이기 위한 AI 교육 추천 에이전트입니다. 공모 제안서 내용을 바탕으로 정리했습니다.',
        '중장년층의 낮은 디지털 리터러시와 프롬프트 작성 부담을 고려해, 자유 질문 대신 단계형 대화로 정보를 모으고 강의 추천까지 이어지도록 팀에서 설계했습니다. 저는 강의 데이터 수집, 아이디어 기획, 발표 자료(PPT) 제작을 맡았습니다.',
      ],
      problem: [
        '장래 근로를 희망하는 중장년이 1,142만 명(69.4%)에 이를 만큼 노동 공급의 주축이 되었지만(통계청, 2025), 현장의 평가 기준은 AI 활용 역량 중심으로 바뀌고 있습니다.',
        'AI 교육 콘텐츠는 있지만 고용24, 민간 플랫폼 등 공급자 중심으로 흩어져 있어, 경력에 맞는 강의를 골라 주는 맞춤형 큐레이션이 부족합니다.',
        '디지털 정보 탐색에 익숙하지 않은 중장년층은 방대한 정보 속에서 자신의 직무와 연결되는 강의를 고르는 데 진입 장벽을 느낍니다.',
      ],
      approachTitle: '추천 절차',
      approach: [
        {
          title: '강의 데이터 구축',
          body: '고용노동부, 서울50플러스, 민간 교육 플랫폼의 AI 교육 강의 정보를 크롤링해 강의명과 내용 단위 문서로 정제하고, Ko-SRoBERTa로 임베딩해 FAISS 벡터 DB에 저장했습니다.',
        },
        {
          title: '단계형 정보 수집',
          body: '이전 직무 분야, 주요 수행 업무, AI 활용 수준과 경험을 차례로 묻는 대화로 정보를 모읍니다. 질문을 직접 써야 하는 부담을 줄이기 위해서입니다.',
        },
        {
          title: '프로필 요약과 강의 검색',
          body: 'LLM이 답변을 직무 배경과 기술 수준을 담은 자연어 프로필로 요약하고(제공한 정보를 넘어서는 추론은 배제), 이 프로필을 검색 쿼리로 써서 맞는 강의를 찾습니다.',
        },
        {
          title: '적합성 검증과 추천',
          body: '후보 강의마다 프롬프트에 명시한 두 가지 기준으로 적합성을 따로 검증하고, 통과한 강의만 강의명, 추천 이유, 신청 링크와 함께 추천합니다.',
        },
      ],
      flow: ['단계형 대화', '프로필 요약', '강의 검색', '적합성 검증', '근거와 함께 추천'],
      stack: [
        {
          name: 'Ko-SRoBERTa, FAISS',
          reason: '한국어 강의 설명의 문맥을 이해하는 임베딩과 빠른 유사도 검색이 필요해서',
          usage: '강의 문서 벡터화와 후보 강의 검색',
        },
        {
          name: 'LLM',
          reason: '단계형 답변을 검색에 쓸 수 있는 프로필로 정리하고, 강의 적합성을 기준에 따라 판단하기 위해',
          usage: '프로필 요약, 적합성 검증, 추천 이유 생성',
        },
      ],
      slides: {
        overview: [
          { src: img('dasibom-slide-06.webp'), caption: '프로젝트 목표: AI 커리어 브릿지 교육 추천 에이전트' }
        ],
        problem: [
          { src: img('dasibom-slide-03.webp'), caption: '중장년층과 노동시장의 변화' },
          { src: img('dasibom-slide-05.webp'), caption: '정보의 파편화와 인지적 제약' }
        ],
        approach: [
          { src: img('dasibom-slide-08.webp'), caption: '강의 데이터 수집과 벡터 DB 구축' },
          { src: img('dasibom-slide-09.webp'), caption: '단계형 대화와 프로필 요약 기반 쿼리 생성' },
          { src: img('dasibom-slide-10.webp'), caption: 'LLM 기반 강의 적합성 검증 모듈' }
        ],
        flow: [
          { src: img('dasibom-slide-07.webp'), caption: '프로젝트 절차: 수집, 임베딩, 벡터 DB, RAG 챗봇, 웹' },
          { src: img('dasibom-slide-11.webp'), caption: '사용자 입력부터 추천 결과까지의 웹 인터페이스' }
        ],
        results: [
          { src: img('dasibom-slide-12.webp'), caption: '시스템 구현 화면' },
          { src: img('dasibom-slide-13.webp'), caption: '기대효과: 개인·기업·사회' },
          { src: img('dasibom-slide-14.webp'), caption: '활용방안' }
        ],
      },
      results: [
        '연세대학교 지역사회 경험학습 공모전 우수상 (2025.12)',
        '단계형 대화부터 근거 있는 강의 추천까지 이어지는 에이전트 절차 설계 (팀)',
      ],
      retrospective: [
        '사용자에게 질문을 잘 쓰도록 요구하기보다, 대화 구조로 필요한 정보를 대신 모아 주는 설계가 중장년 사용자에게 더 맞을 것이라는 가설을 세웠습니다. 실제 사용자 테스트는 진행하지 않았고, 다음 단계에서 확인할 부분입니다.',
      ],
    },
  },
  {
    slug: 'kyobo',
    kind: 'project',
    category: 'ux',
    title: '교보문고 E-book 리뷰 UX/UI 개선',
    summary: '리뷰 작성과 탐색 과정의 마찰을 진단하고, 경쟁 플랫폼 비교로 리뷰 경험 개선안을 제안했습니다.',
    period: '2024.12',
    team: '박정민, 정승아, 남은지',
    role: 'UX 리서치, 개선안 설계',
    tags: ['UX 리서치', '벤치마킹', '리디자인'],
    cover: { tone: 'paper' },
      detail: {
      overview: [
        '디지털 독서 플랫폼에서 리뷰는 구매 결정에 큰 영향을 미치지만, 교보문고 E-book 앱의 리뷰 경험에는 여러 마찰이 있었습니다.',
      ],
      problem: [
        '리뷰 작성 경로가 복잡해 작성을 포기하는 경우가 생깁니다.',
        '목적에 맞게 리뷰를 필터링하고 정렬하는 기능이 부족합니다.',
        '검증되지 않은 리뷰가 섞여 신뢰도가 떨어집니다.',
      ],
      approach: [
        { title: '현황 분석', body: '리뷰 기능의 현재 UI 흐름을 따라가며 문제를 도출했습니다.' },
        { title: '벤치마킹', body: '밀리의 서재, 리디북스의 리뷰 UX를 비교했습니다.' },
        { title: '여정 매핑', body: '탐색, 리뷰 확인, 구매, 리뷰 작성 단계의 사용자 여정을 시각화했습니다.' },
      ],
      flow: ['도서 탐색', '리뷰 확인', '구매', '독서 완료', '리뷰 작성'],
      results: [
        '독서 완료 직후 리뷰 작성을 유도하는 진입점 제안',
        '태그 기반 리뷰 필터와 구매 인증 배지로 탐색 효율과 신뢰도 개선안 도출',
      ],
      retrospective: ['리뷰 참여를 늘리려면 UI 개선과 함께 참여 동기도 설계해야 한다는 가설을 세웠습니다. 사용성 테스트로 확인하지는 않았습니다.'],
    },
  },
  {
    slug: 'melon',
    kind: 'project',
    category: 'data',
    title: '멜론 UGC 감성분석과 마케팅 전략',
    summary: '앱 리뷰 데이터로 만족과 불만 요인을 분석하고 경쟁사 대비 포지셔닝 전략을 제안했습니다.',
    period: '2025.12',
    team: '박정민, 남기웅, 어진',
    role: '데이터 분석, 전략 수립',
    venue: 'E마케팅',
    tags: ['감성분석', '토픽 모델링', '마케팅 전략'],
    cover: { tone: 'navy' },
      detail: {
      overview: [
        '멜론 앱 리뷰를 수집해 소비자가 긍정적으로 느끼는 요소와 불만 요소를 분석하고, 스포티파이와 유튜브 뮤직 대비 전략을 제안했습니다.',
      ],
      problem: [
        '스포티파이 국내 진출과 유튜브 뮤직 성장으로 점유율이 위협받고 있었습니다.',
        '리뷰에 쌓인 소비자 목소리가 체계적으로 분석되지 않아 개선 우선순위가 불명확했습니다.',
      ],
      approach: [
        { title: '데이터 수집', body: '앱 스토어 리뷰 약 1만 건을 크롤링하고 정제했습니다.' },
        { title: '감성 분류', body: '긍정, 부정, 중립으로 분류하고 주요 키워드를 추출했습니다.' },
        { title: '토픽 모델링', body: '만족 요인과 불만 요인을 주제별로 묶었습니다.' },
        { title: '전략 연결', body: '분석 결과를 STP와 4P 관점의 액션 플랜으로 연결했습니다.' },
      ],
      flow: ['리뷰 크롤링', '감성 분류', '토픽 모델링', '경쟁사 비교', 'STP · 4P 전략'],
      results: [
        '강점: 국내 가수 콘텐츠, 가사 서비스, 차트 신뢰도',
        '불만: 광고 노출, UI 불편, 복잡한 요금 체계',
        'K-콘텐츠 기반 차별화와 구독 UX 단순화 제안',
      ],
      retrospective: ['감성 분류만으로는 부족하고, 어떤 맥락에서 긍부정이 생기는지 토픽 수준으로 봐야 한다는 걸 배웠습니다.'],
    },
  },
  {
    slug: 'pm-accident',
    kind: 'research',
    title: '개인형 이동장치(PM) 사고 요인 분석',
    summary: 'CCA와 네트워크 분석으로 PM 사고 유형별 심각도와 연관된 요인을 도출한 연구.',
    period: '2025.05 - 2025.09',
    team: '박정민, 박진서, 송민호, 이소현 외',
    role: '데이터 분석, 논문 작성',
    venue: '한국지식경영학회 지식경영연구',
    award: 'KCI 게재',
    tags: ['CCA', '네트워크 분석', '공공데이터'],
    cover: { tone: 'accent' },
      detail: {
      overview: [
        '킥보드, 전동 자전거 등 개인형 이동장치 경찰청 사고 데이터를 CCA와 네트워크 분석으로 다차원적으로 분석해, 사고 유형별 심각도와 연관된 요인을 도출했습니다.',
      ],
      problem: [
        'PM 사고 요인들이 어떤 연관 구조를 갖는지 분명하지 않았습니다.',
        '사고 유형에 따라 심각도 요인이 어떻게 달라지는지 근거가 부족했습니다.',
      ],
      approach: [
        { title: '데이터 수집', body: 'PM 관련 교통사고 공공데이터를 수집하고 전처리했습니다.' },
        { title: 'CCA 군집화', body: '사고 데이터를 군집화해 횡단보도, 교차로, 보도 사고 유형으로 구분했습니다.' },
        { title: '네트워크 분석', body: '유형별로 심각도 수준에 따른 핵심 상호작용 요인을 도출했습니다.' },
      ],
      flow: ['공공데이터 수집', '전처리', 'CCA', '네트워크 분석', '심각도 요인 도출'],
      publications: [
        {
          title: '개인형 이동장치(PM) 사고의 다차원적 특성 및 발생 요인 분석: CCA 및 네트워크 분석 접근',
          authors: '박정민, 박진서, 송민호, 이소현',
          venue: '한국IT서비스학회 춘계학술대회',
          date: '2025.05.14',
        },
        {
          title: '개인형 이동장치(PM) 사고 유형별 심각도에 영향을 미치는 연관 요인 분석: CCA 및 네트워크 분석 접근',
          authors: '박진서, 박정민, 송민호, 김정화, 이소현',
          venue: '지식경영연구 26권 3호, pp.261-284',
          date: '2025.09',
          url: 'https://doi.org/10.15813/kmr.2025.26.3.013',
        },
      ],
      results: ['한국IT서비스학회 춘계학술대회 발표 (2025.05)', '지식경영연구 KCI 논문 게재 (2025.09)', '사고 유형마다 심각도를 높이는 상호작용 요인이 서로 다르다는 점을 확인'],
      retrospective: ['같은 데이터라도 분석 방법을 바꾸면 전혀 다른 구조가 보인다는 걸 경험했습니다.'],
    },
  },
]

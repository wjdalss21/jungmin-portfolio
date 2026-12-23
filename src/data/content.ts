import type { Lang, SiteContent, Work } from '../types'
import { PROFILE_KO } from './ko/profile'
import { WORKS_KO } from './ko/works'
import { PROFILE_EN } from './en/profile'
import { WORKS_EN } from './en/works'

export const CONTENT: Record<Lang, SiteContent> = {
  ko: { profile: PROFILE_KO, works: WORKS_KO },
  en: { profile: PROFILE_EN, works: WORKS_EN },
}

// 대표 프로젝트 순서: 기획 근거가 가장 잘 드러나는 3개를 앞에 배치
export const FEATURED_ORDER = ['muse', 'mithril', 'infit', 'docent', 'osmu', 'talky-owl', 'sns-experiment', 'edu-agent']

export const workPath = (w: Work) => `/${w.kind === 'project' ? 'projects' : 'research'}/${w.slug}`

// 인쇄용 가로 요약본 PDF (public/files)
export const SUMMARY_PDF_URL = `${import.meta.env.BASE_URL}files/jungmin-portfolio-summary.pdf`
export const SUMMARY_PDF_FILENAME = '박정민_포트폴리오_요약.pdf'

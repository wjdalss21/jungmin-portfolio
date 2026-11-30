import type { Lang, SiteContent, Work } from '../types'
import { PROFILE_KO } from './ko/profile'
import { WORKS_KO } from './ko/works'
import { PROFILE_EN } from './en/profile'
import { WORKS_EN } from './en/works'

export const CONTENT: Record<Lang, SiteContent> = {
  ko: { profile: PROFILE_KO, works: WORKS_KO },
  en: { profile: PROFILE_EN, works: WORKS_EN },
}

// 커리어넷 제출본 대표 프로젝트 순서 (목록에 없는 대표 프로젝트는 뒤에 배치)
export const FEATURED_ORDER = ['docent', 'muse', 'infit', 'osmu', 'talky-owl', 'sns-experiment', 'edu-agent', 'mithril']

export const workPath = (w: Work) => `/${w.kind === 'project' ? 'projects' : 'research'}/${w.slug}`

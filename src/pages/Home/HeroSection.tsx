import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll } from 'motion/react'
import { ArrowRight, DownloadSimple } from '@phosphor-icons/react'
import { useLang } from '../../i18n/useLang'
import { SUMMARY_PDF_FILENAME, SUMMARY_PDF_URL } from '../../data/content'
import WhyFace from './WhyFace'
import WhyRotator from './WhyRotator'
import HeroCards from './HeroCards'

const EASE = [0.16, 1, 0.3, 1] as const

// 첫 화면: 블루 무대 위에 프로젝트 카드들이 떠 있고, 앞쪽 흰 카드에 "Why?"와 소개를 담음
export default function HeroSection() {
  const { t, profile, lang } = useLang()
  const reduce = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [questionIndex, setQuestionIndex] = useState(0)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })

  const enter = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: EASE },
        }

  return (
    <section ref={sectionRef} className="px-2 pt-2 sm:px-3 sm:pt-3 md:px-4 md:pt-4">
      <div
        ref={stageRef}
        className="relative isolate flex min-h-[calc(100dvh-5rem)] items-center overflow-hidden rounded-[28px] bg-accent md:rounded-[36px] print:min-h-[1300px]"
      >
        <HeroCards stageRef={stageRef} />

        <div className="container-page relative z-10 py-10 sm:py-14">
          <div className="max-w-3xl">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 110, damping: 18, delay: 0.05 }}
            className="rounded-[24px] bg-bg p-6 text-ink shadow-[0_50px_100px_-40px_rgb(0_25_80/0.65)] sm:p-10"
          >
            <WhyFace
              reactKey={questionIndex}
              scrollProgress={scrollYProgress}
              sizeClass="text-[4.75rem] sm:text-[7rem] lg:text-[8rem]"
            />
            <motion.div {...enter(0.6)} className="mt-5 print:hidden">
              <WhyRotator index={questionIndex} onIndexChange={setQuestionIndex} />
            </motion.div>
            {/* 인쇄본에는 순환 대신 질문 3개를 모두 나열 */}
            <ul className="mt-6 hidden space-y-2 print:block">
              {profile.whyQuestions.map((q) => (
                <li key={q.href} className="text-lg font-semibold leading-snug text-ink">
                  {q.question}
                  <span className="ml-2 text-sm font-semibold text-accent-ink">{t.hero.answer(q.project)}</span>
                </li>
              ))}
            </ul>

            {/* 언어 전환 시 헤드라인 블록이 다시 들어오도록 key 지정 */}
            <div key={lang} className="mt-7 border-t border-line/10 pt-7">
              <motion.h1
                {...enter(0.7)}
                className="text-[1.6rem] font-bold leading-[1.3] tracking-tight text-ink sm:text-3xl"
              >
                {profile.headline.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </motion.h1>
              <motion.p {...enter(0.8)} className="mt-3 max-w-[42ch] text-base leading-relaxed sm:text-lg">
                {profile.intro}
              </motion.p>
              <motion.div {...enter(0.9)} className="mt-6 flex flex-wrap gap-3">
                <Link to="/#projects" className="btn-primary group !py-2 !pr-2">
                  {t.hero.cta}
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-on-navy/15 transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-0.5 group-hover:scale-105">
                    <ArrowRight size={14} weight="bold" aria-hidden="true" />
                  </span>
                </Link>
                <Link to="/#contact" className="btn-ghost">
                  {t.contact}
                </Link>
                <a href={SUMMARY_PDF_URL} download={SUMMARY_PDF_FILENAME} aria-label={t.pdfDownloadAria} className="btn-ghost">
                  <DownloadSimple size={16} weight="bold" aria-hidden="true" />
                  {t.pdfDownload}
                </a>
              </motion.div>
            </div>
          </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

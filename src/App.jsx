import { useCallback, useEffect, useState } from 'react'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Services from './components/Services'
import Projects from './components/Projects'
import TechStack from './components/TechStack'
import Process from './components/Process'
import Faq from './components/Faq'
import Changelog from './components/Changelog'
import Walkthrough from './components/Walkthrough'
import Milestones from './components/Milestones'
import PricingPreview from './components/PricingPreview'
import ClientTypes from './components/ClientTypes'
import CtaBand from './components/CtaBand'
import About from './components/About'
import Deliverables from './components/Deliverables'
import Legal from './components/Legal'
import Contact from './components/Contact'
import Footer from './components/Footer'
import StickyCta from './components/StickyCta'
import Testimonials from './components/Testimonials'
import CaseStudies from './components/CaseStudies'
import CaseStudyPage from './components/CaseStudyPage'
import TrustBar from './components/TrustBar'
import EcosystemStrip from './components/EcosystemStrip'
import { getCaseStudyById } from './data/caseStudies'
import {
  buildCaseStudyHref,
  resolveCaseStudyIdFromLocation,
} from './utils/caseStudyRoute'
import { scrollToLandingSectionFromLocation } from './utils/landingSection'

const LANG_KEY = 'pixelayer-landing-lang'

function homeUrlFor(lang, section) {
  const path = window.location.pathname || '/'
  const params = new URLSearchParams()
  if (lang === 'zh') params.set('lang', 'zh')
  const query = params.toString()
  const hash = section ? `#${section}` : ''
  return `${path}${query ? `?${query}` : ''}${hash}`
}

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search)
      const q = params.get('lang')
      if (q === 'en' || q === 'zh') return q
      const s = localStorage.getItem(LANG_KEY)
      if (s === 'en' || s === 'zh') return s
    } catch {
      /* ignore */
    }
    return 'en'
  })
  const [caseId, setCaseId] = useState(() => resolveCaseStudyIdFromLocation())
  const activeCase = getCaseStudyById(caseId, lang)

  useEffect(() => {
    try {
      localStorage.setItem(LANG_KEY, lang)
    } catch {
      /* ignore */
    }
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
    if (activeCase) {
      document.title = `${activeCase.title} — PixelLayer L.L.C`
      return
    }
    document.title =
      lang === 'zh'
        ? 'PixelLayer L.L.C — 前端与 Web 开发'
        : 'PixelLayer L.L.C — Frontend & Web Development'
  }, [lang, activeCase])

  useEffect(() => {
    if (caseId) return undefined
    const t = window.setTimeout(() => {
      scrollToLandingSectionFromLocation()
    }, 0)
    return () => window.clearTimeout(t)
  }, [caseId])

  useEffect(() => {
    const onPopState = () => {
      setCaseId(resolveCaseStudyIdFromLocation())
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const handleSelectCase = useCallback(
    (id) => {
      const path = window.location.pathname || '/'
      window.history.pushState({}, '', `${path}${buildCaseStudyHref(id, lang)}`)
      setCaseId(id)
      window.scrollTo(0, 0)
    },
    [lang]
  )

  const handleBackFromCase = useCallback(
    (section = 'cases') => {
      window.history.pushState({}, '', homeUrlFor(lang, section))
      setCaseId(null)
      if (!section) window.scrollTo(0, 0)
    },
    [lang]
  )

  const skipMain = lang === 'en' ? 'Skip to content' : '跳到正文'
  const skipContact = lang === 'en' ? 'Skip to contact' : '跳到联系'

  if (activeCase) {
    return (
      <>
        <a href="#main-content" className="skip-link">
          {skipMain}
        </a>
        <CaseStudyPage
          study={activeCase}
          lang={lang}
          setLang={setLang}
          onBack={handleBackFromCase}
          onSelectCase={handleSelectCase}
        />
      </>
    )
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        {skipMain}
      </a>
      <a href="#contact" className="skip-link skip-link--second">
        {skipContact}
      </a>
      <Hero lang={lang} setLang={setLang} />
      <EcosystemStrip lang={lang} />
      <TrustBar lang={lang} />
      <main id="main-content">
        <Stats lang={lang} />
        <Services lang={lang} />
        <ClientTypes lang={lang} />
        <PricingPreview lang={lang} />
        <Projects lang={lang} />
        <CaseStudies lang={lang} onSelectCase={handleSelectCase} />
        <Milestones lang={lang} onSelectCase={handleSelectCase} />
        <Testimonials lang={lang} />
        <TechStack lang={lang} />
        <Process lang={lang} />
        <Walkthrough lang={lang} />
        <About lang={lang} />
        <Deliverables lang={lang} />
        <Faq lang={lang} />
        <Changelog lang={lang} />
        <CtaBand lang={lang} />
        <Contact lang={lang} />
      </main>
      <Legal lang={lang} />
      <Footer lang={lang} />
      <StickyCta lang={lang} />
    </>
  )
}

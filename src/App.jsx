import { useEffect, useState } from 'react'
import Cursor from './components/layout/Cursor.jsx'
import Loader from './components/layout/Loader.jsx'
import Navigation from './components/layout/Navigation.jsx'
import ProgressRail from './components/layout/ProgressRail.jsx'
import About from './components/sections/About.jsx'
import CaseStudy from './components/sections/CaseStudy.jsx'
import Garden from './components/sections/Garden.jsx'
import Heaven from './components/sections/Heaven.jsx'
import Journey from './components/sections/Journey.jsx'
import Playground from './components/sections/Playground.jsx'
import Portfolio from './components/sections/Portfolio.jsx'
import Marquee from './components/ui/Marquee.jsx'
import { projects } from './data/projects.js'
import { nav } from './data/site.js'
import { useActiveSection } from './hooks/useActiveSection.js'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion.js'
import { scrollToId } from './lib/scroll.js'

const ids = nav.map((item) => item.id)

function getCaseStudyId() {
  return window.location.pathname.match(/^\/work\/([^/]+)\/?$/)?.[1] ?? ''
}

export default function App() {
  const reduced = usePrefersReducedMotion()
  const [entered, setEntered] = useState(() => reduced || Boolean(getCaseStudyId()))
  const [active, setActive] = useActiveSection(ids)
  const [studyId, setStudyId] = useState(projects[0].id)
  const [caseStudyId, setCaseStudyId] = useState(getCaseStudyId)
  const caseStudy = projects.find((project) => project.id === caseStudyId)

  useEffect(() => {
    if (entered) return undefined
    const timer = window.setTimeout(() => setEntered(true), 1700)
    return () => window.clearTimeout(timer)
  }, [entered])

  useEffect(() => {
    document.body.classList.toggle('is-entering', !entered)
  }, [entered])

  useEffect(() => {
    function onPopState() {
      const id = getCaseStudyId()
      setCaseStudyId(id)
      const project = projects.find((item) => item.id === id)
      if (project) setStudyId(project.id)
    }

    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [reduced])

  useEffect(() => {
    if (caseStudyId || !window.location.hash) return undefined
    const id = window.location.hash.slice(1)
    const frame = window.requestAnimationFrame(() => scrollToId(id, reduced))
    return () => window.cancelAnimationFrame(frame)
  }, [caseStudyId, reduced])

  useEffect(() => {
    if (!entered) return
    const id = window.location.hash.replace('#', '')
    if (id && document.getElementById(id)) scrollToId(id, true)
  }, [entered])

  useEffect(() => {
    if (caseStudy) {
      document.title = `${caseStudy.title} — Selected Work — Angel by Design`
      return
    }
    const item = nav.find((entry) => entry.id === active)
    document.title = item ? `${item.label} — Angel by Design` : 'Angel by Design'
  }, [active, caseStudy])

  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]')
    if (reduced) {
      nodes.forEach((node) => node.classList.add('is-in'))
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.18 },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [reduced, studyId, caseStudyId, entered])

  function openStudy(id) {
    setStudyId(id)
    window.history.pushState({ caseStudy: id }, '', `/work/${id}`)
    setCaseStudyId(id)
    window.scrollTo(0, 0)
  }

  function returnToWork() {
    window.history.pushState({}, '', '/#portfolio')
    setCaseStudyId('')
    setActive('portfolio')
  }

  if (caseStudy) {
    return (
      <>
        <div className="grain" aria-hidden="true" />
        <Cursor />
        <CaseStudy project={caseStudy} onBack={returnToWork} onOpen={openStudy} reduced={reduced} />
      </>
    )
  }

  return (
    <>
      <a className="skip" href="#main-content">
        Skip to main content
      </a>
      <div className="grain" aria-hidden="true" />
      <Cursor />
      {!entered && <Loader onEnter={() => setEntered(true)} />}
      <Navigation active={active} reduced={reduced} onNavigate={setActive} />
      <ProgressRail active={active} reduced={reduced} onNavigate={setActive} />
      <main id="main-content" tabIndex={-1}>
        <Heaven reduced={reduced} />
        <Marquee variant="lace" />
        <Portfolio reduced={reduced} onOpen={openStudy} />
        <Journey studyId={studyId} reduced={reduced} onSelect={setStudyId} />
        <About reduced={reduced} />
        <Playground reduced={reduced} />
        <Marquee variant="wings" />
        <Garden reduced={reduced} />
      </main>
    </>
  )
}


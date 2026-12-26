import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronDown, Compass, ShieldCheck, Sparkles } from 'lucide-react'
import type { EnterpriseLesson, ModuleId } from './lessonTypes'
import { phishing, malware } from './lessonsPhishingMalware'
import { siem, response } from './lessonsSiemResponse'
import EnterpriseLessonView from './EnterpriseLessonView'
import NetworkCase from './NetworkCase'
import Investigation from './Investigation'
import './focused.css'

const NetworkScene = lazy(() => import('./NetworkScene'))

type Page = 'home' | 'network' | 'enterprise' | 'investigation'
type Progress = { lesson: boolean; networkCase: boolean; investigation: boolean; phishing: boolean; malware: boolean; siem: boolean; response: boolean }
const initialProgress: Progress = { lesson: false, networkCase: false, investigation: false, phishing: false, malware: false, siem: false, response: false }
const storageKey = 'cyber-orbit-progress-v1'
const lessons: Record<ModuleId, EnterpriseLesson> = { phishing, malware, siem, response }
const missions = [
  { id: 'networkCase' as const, number: '01', title: 'Networking', description: 'Follow a connection through a network.', badge: 'Signal Scout' },
  { id: 'phishing' as const, number: '02', title: 'Phishing', description: 'Spot a suspicious pretend message.', badge: 'Phishing Spotter' },
  { id: 'malware' as const, number: '03', title: 'Malware & endpoints', description: 'Explore clues on a fictional device.', badge: 'Malware Detective' },
  { id: 'siem' as const, number: '04', title: 'SIEM & XDR', description: 'Connect clues from security tools.', badge: 'Clue Connector' },
  { id: 'response' as const, number: '05', title: 'Incident response', description: 'Help a fictional team make a plan.', badge: 'Response Ranger' },
]
const nodeInfo: Record<string, { title: string; copy: string; insight: string }> = {
  workstation: { title: 'The workstation', copy: 'Someone opens an app or clicks a link. Their device sends a request towards its destination.', insight: 'An endpoint is a device connected to a network. Security analysts can look for clues about activity on it.' },
  gateway: { title: 'The gateway', copy: 'The request leaves the local network through a gateway. A firewall may check the traffic and allow or block it.', insight: 'Firewall records can show which device connected to a destination, and when.' },
  internet: { title: 'The internet', copy: 'Small pieces of data called packets travel across networks. DNS can turn a domain name into an IP address along the way.', insight: 'A domain or IP address can be a clue, but neither proves something is dangerous by itself.' },
  cloud: { title: 'The destination', copy: 'The destination receives the request and may send a response back to the device.', insight: 'A request to a cloud service might be normal or suspicious. Look at the surrounding clues.' },
}

function loadProgress(): Progress {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) || '{}')
    return { lesson: data.lesson === true, networkCase: data.networkCase === true, investigation: data.investigation === true, phishing: data.phishing === true, malware: data.malware === true, siem: data.siem === true, response: data.response === true }
  } catch { return initialProgress }
}

export default function App() {
  const [page, setPage] = useState<Page>('home')
  const [progress, setProgress] = useState<Progress>(loadProgress)
  const [moduleId, setModuleId] = useState<ModuleId>('phishing')
  const [networkStage, setNetworkStage] = useState<'map' | 'case'>('map')
  const [selected, setSelected] = useState('workstation')
  const [visited, setVisited] = useState<string[]>(['workstation'])
  const [motion, setMotion] = useState(() => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false)
  const mainRef = useRef<HTMLElement>(null)
  const firstRender = useRef(true)
  useEffect(() => { try { localStorage.setItem(storageKey, JSON.stringify(progress)) } catch { /* storage may be unavailable */ } }, [progress])
  useEffect(() => { document.documentElement.dataset.motion = motion ? 'reduced' : 'full' }, [motion])
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return }
    mainRef.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [page, moduleId, networkStage])

  const completed = missions.filter(item => progress[item.id]).length + Number(progress.investigation)
  const nextMission = missions.find(item => !progress[item.id])
  const openMission = (id: 'networkCase' | ModuleId) => {
    if (id === 'networkCase') { setNetworkStage('map'); setPage('network') }
    else { setModuleId(id); setPage('enterprise') }
  }
  const selectNode = (id: string) => { setSelected(id); setVisited(previous => previous.includes(id) ? previous : [...previous, id]) }
  const node = nodeInfo[selected] || nodeInfo.workstation

  return <div className="focus-app">
    <a className="focus-skip" href="#main">Skip to content</a>
    <header className="focus-header">
      <div className="focus-brand"><Compass size={24} aria-hidden="true"/><span>cyber<strong>orbit</strong></span></div>
      <div className="focus-header-actions">{page !== 'home' && <button type="button" className="focus-home" onClick={() => setPage('home')}><ArrowLeft size={16} aria-hidden="true"/> Home</button>}<button type="button" className="focus-motion" aria-label="Reduce motion" aria-pressed={motion} onClick={() => setMotion(!motion)}>{motion ? 'Motion off' : 'Motion on'}</button></div>
    </header>
    <main id="main" ref={mainRef} tabIndex={-1} className="focus-main">
      {page === 'home' && <section className="focus-welcome" aria-labelledby="home-title">
        <div className="focus-icon" aria-hidden="true"><Sparkles size={32}/></div>
        <span className="focus-eyebrow">WELCOME, EXPLORER</span>
        <h1 id="home-title">One mission at a time.</h1>
        <p className="focus-lead">Discover cyber safety by following clues. Take your time!</p>
        <div className="focus-next">
          {nextMission ? <><span className="focus-eyebrow">YOUR NEXT MISSION · {nextMission.number}</span><h2>{nextMission.title}</h2><p>{nextMission.description}</p><button type="button" className="focus-primary" onClick={() => openMission(nextMission.id)}>Start mission <ArrowRight size={18} aria-hidden="true"/></button></> : !progress.investigation ? <><span className="focus-eyebrow">BONUS MISSION</span><h2>Investigation</h2><p>Follow the clues in a fictional phishing case.</p><button type="button" className="focus-primary" onClick={() => setPage('investigation')}>Start investigation <ArrowRight size={18} aria-hidden="true"/></button></> : <><span className="focus-eyebrow">GREAT EXPLORING</span><h2>All activities complete!</h2><p>Choose a mission below to explore it again.</p></>}
        </div>
        <details className="focus-details"><summary>Choose a different mission <ChevronDown size={18} aria-hidden="true"/></summary><div className="focus-mission-list">{missions.map(item => <button type="button" key={item.id} onClick={() => openMission(item.id)}><span><strong>{item.number} · {item.title}</strong><small>{item.description}</small></span><span className="focus-list-status">{progress[item.id] ? 'Completed' : 'Start'} <ArrowRight size={16} aria-hidden="true"/></span></button>)}<button type="button" onClick={() => setPage('investigation')}><span><strong>Bonus · Investigation</strong><small>Solve a fictional phishing case.</small></span><span className="focus-list-status">{progress.investigation ? 'Completed' : 'Start'} <ArrowRight size={16} aria-hidden="true"/></span></button></div></details>
        <details className="focus-details"><summary>My progress · {completed} of 6 complete <ChevronDown size={18} aria-hidden="true"/></summary><ul className="focus-progress-list">{missions.map(item => <li key={item.id}><CheckCircle2 size={17} aria-hidden="true"/><span>{item.badge}</span><strong>{progress[item.id] ? 'Earned' : 'Not yet'}</strong></li>)}<li><CheckCircle2 size={17} aria-hidden="true"/><span>Case Solver</span><strong>{progress.investigation ? 'Earned' : 'Not yet'}</strong></li></ul></details>
        <p className="focus-safety"><ShieldCheck size={17} aria-hidden="true"/> These cases are pretend. Never click a suspicious link; ask a trusted adult for help.</p>
      </section>}
      {page === 'enterprise' && <EnterpriseLessonView key={moduleId} lesson={lessons[moduleId]} completed={progress[moduleId]} onComplete={() => setProgress(p => ({ ...p, [moduleId]: true }))}/>}
      {page === 'network' && <section className="focus-network" aria-labelledby="network-title">
        {networkStage === 'map' ? <><div className="focus-network-header"><span className="focus-eyebrow">MISSION 01 · EXPLORE</span><h1 id="network-title">Follow the connection.</h1><p>Choose a stop on the map to discover how a request travels.</p></div><Suspense fallback={<div className="focus-loading" role="status">Loading the network…</div>}><NetworkScene selected={selected} onSelect={selectNode} reducedMotion={motion}/></Suspense><details className="focus-details focus-map-notes"><summary>More about {node.title} <ChevronDown size={18} aria-hidden="true"/></summary><div><p>{node.copy}</p><p>{node.insight}</p></div></details><div className="focus-map-nav"><span>{visited.length} of 4 stops explored</span><button className="focus-primary" type="button" onClick={() => setNetworkStage('case')}>Try the case <ArrowRight size={18} aria-hidden="true"/></button></div></> : <h1 id="network-title" className="focus-sr-only">Network case</h1>}
        <div hidden={networkStage !== 'case'}><button type="button" className="focus-back" onClick={() => setNetworkStage('map')}><ArrowLeft size={16} aria-hidden="true"/> Back to the map</button><NetworkCase completed={progress.networkCase} onComplete={() => setProgress(p => ({ ...p, lesson: true, networkCase: true }))}/></div>
      </section>}
      {page === 'investigation' && <Investigation completed={progress.investigation} onComplete={() => setProgress(p => ({ ...p, investigation: true }))}/>}
    </main>
  </div>
}

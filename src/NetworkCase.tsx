import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ExternalLink, LockKeyhole, ShieldCheck } from 'lucide-react'
import './networkCase.css'

type Choice = { title: string; detail: string; correct: boolean; feedback: string }
type Question = { phase: string; title: string; prompt: string; choices: Choice[] }

const questions: Question[] = [
  {
    phase: '01 / TRACE THE FLOW',
    title: 'Who started the connection?',
    prompt: 'The source started the connection. The destination is where it went. Which answer fits the clues you reviewed?',
    choices: [
      { title: 'The user’s computer connected to the software server', detail: '10.20.14.23 → 10.20.8.40:443', correct: true, feedback: 'Exactly! The computer is the source and the company’s software server is the destination. Downloaded data would travel back the other way.' },
      { title: 'The software server started an internet upload', detail: 'The software server is the source', correct: false, feedback: 'Look again: the computer is the source and the company’s software server is the destination. The record does not show an internet upload.' },
      { title: 'An outside computer connected to the user’s computer', detail: 'The destination is outside the company', correct: false, feedback: 'Both addresses belong to private company networks in this pretend case. The user’s computer is the source, not an outside computer.' },
    ],
  },
  {
    phase: '02 / READ THE ALERT',
    title: 'What does the block tell us?',
    prompt: 'The firewall blocked this connection, and the alert has no file hash (a code used to identify a file). What can we say?',
    choices: [
      { title: 'Harmful software definitely ran on the computer', detail: 'The alert proves a bad file ran', correct: false, feedback: 'The firewall alert alone does not prove a file was harmful or ran. The pretend team needs to check the computer’s records.' },
      { title: 'This connection was blocked; the effect on the computer is unknown', detail: 'We need more clues about the file and whether it ran', correct: true, feedback: 'Star detective work! This connection was blocked, but a file might have arrived earlier or by another route, and we do not know whether one ran. There is no file hash to help identify it.' },
      { title: 'The alert must be a mistake because the server is inside the company', detail: 'A company server is always safe', correct: false, feedback: 'Being inside the company is a clue, not proof that something is safe. This alert needs a closer look.' },
    ],
  },
  {
    phase: '03 / MAKE A PLAN',
    title: 'What should the pretend team do next?',
    prompt: 'We do not yet know what the file was or how the computer was affected. Pick a careful plan.',
    choices: [
      { title: 'Ignore the alert and allow the traffic', detail: 'Assume the company download is safe', correct: false, feedback: 'A company address alone is not enough reason to ignore the alert or change the firewall rule. Keep the clues and check the activity.' },
      { title: 'Check the software and investigate the computer', detail: 'Compare software, firewall and computer records', correct: true, feedback: 'Good plan! The pretend team can check the approved software with its software team, look for files and programs on the computer, and collect a file hash if a file is found. They can decide whether to get more help or limit the risk based on the clues and their rules.' },
      { title: 'Declare a break-in and wipe the computer', detail: 'Treat the block as proof that a file ran', correct: false, feedback: 'The clues do not prove a file ran or that someone broke in. Investigate promptly and follow the pretend team’s rules for getting help and limiting risk.' },
    ],
  },
]

const clues = [
  {
    label: 'Starting point',
    title: 'The user’s computer',
    detail: 'ws-014.corp.example · 10.20.14.23:51524',
    explanation: 'This computer started the connection. Downloaded data would travel back to it.',
  },
  {
    label: 'Destination',
    title: 'The company software server',
    detail: 'dp-01.corp.example · 10.20.8.40:443',
    explanation: 'The computer tried to download company software from this server. Both addresses are private company addresses, not internet addresses.',
  },
  {
    label: 'Connection',
    title: 'When and how',
    detail: '2026-05-14 09:42:16 UTC · TCP · TLS',
    explanation: 'TCP is a set of rules for communication. TLS protects a connection; in this pretend case the company allowed its firewall to inspect it.',
  },
  {
    label: 'Firewall alert',
    title: 'Suspicious download activity',
    detail: 'Action: DROP · File hash: not available',
    explanation: 'DROP means this connection was blocked. The alert has no file hash (a code that helps identify a file). The block does not prove whether a file arrived earlier, ran, or was safe.',
  },
]

export default function NetworkCase({ completed, onComplete }: { completed: boolean; onComplete: () => void }) {
  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [finished, setFinished] = useState(false)
  const [replaying, setReplaying] = useState(false)
  const [clueIndex, setClueIndex] = useState(0)
  const [view, setView] = useState<'clues' | 'questions'>('clues')
  const [hasStarted, setHasStarted] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const question = questions[step]
  const choice = selected === null ? null : question.choices[selected]
  const isComplete = (completed && !replaying) || finished
  const previousView = useRef({ step, view, isComplete })

  useEffect(() => {
    if (previousView.current.step !== step || previousView.current.view !== view || previousView.current.isComplete !== isComplete) {
      headingRef.current?.focus()
    }
    previousView.current = { step, view, isComplete }
  }, [step, view, isComplete])

  function advance() {
    if (!choice?.correct || isComplete) return
    if (step === questions.length - 1) {
      setFinished(true)
      onComplete()
    } else {
      setStep((current) => current + 1)
      setSelected(null)
    }
  }

  return (
    <section className="nc-root" aria-labelledby="nc-title">
      <header className="nc-header">
        <span className="nc-label">SPACE ACADEMY / PRACTICE MISSION</span>
        <h2 id="nc-title">Mystery at the checkpoint!</h2>
        <p>A computer tried to download company software. The firewall, a network gatekeeper, blocked the connection. Follow the clues and help the imaginary team make a plan.</p>
        <p className="nc-safety"><LockKeyhole size={16} aria-hidden="true" /> <span>This is a simulation: no real systems are changed. In real life, never follow a suspicious link; tell a trusted adult instead.</span></p>
      </header>

      <div className="nc-content">
        {isComplete ? (
          <section className="nc-panel nc-success" aria-labelledby="nc-view-title">
            <ShieldCheck size={28} aria-hidden="true" />
            <span className="nc-label">MISSION COMPLETE</span>
            <h3 id="nc-view-title" ref={headingRef} tabIndex={-1}>Nice flying, detective!</h3>
            <p>You traced who started the connection, spotted what the block cannot prove, and made a careful plan for the pretend team.</p>
            <button type="button" className="nc-next" onClick={() => { setStep(0); setSelected(null); setClueIndex(0); setView('clues'); setHasStarted(false); setFinished(false); setReplaying(true) }}>Practise again <ArrowRight size={16} aria-hidden="true" /></button>
          </section>
        ) : view === 'clues' ? (
          <section className="nc-panel" aria-labelledby="nc-view-title">
            <span className="nc-label">EVIDENCE</span>
            <h3 id="nc-view-title" ref={headingRef} tabIndex={-1}>Explore the clues</h3>
            <p>Take a look at each clue before answering the questions.</p>
            <article className="nc-clue-detail" aria-live="polite" aria-atomic="true">
              <span className="nc-label">CLUE {clueIndex + 1} OF {clues.length} · {clues[clueIndex].label}</span>
              <h4>{clues[clueIndex].title}</h4>
              <strong>{clues[clueIndex].detail}</strong>
              <p>{clues[clueIndex].explanation}</p>
            </article>
            <div className="nc-actions">
              <button type="button" className="nc-secondary" disabled={clueIndex === 0} onClick={() => setClueIndex((current) => current - 1)}><ArrowLeft size={16} aria-hidden="true" /> Previous clue</button>
              {clueIndex < clues.length - 1 ? <button type="button" className="nc-next" onClick={() => setClueIndex((current) => current + 1)}>Next clue <ArrowRight size={16} aria-hidden="true" /></button> : <button type="button" className="nc-next" onClick={() => { setHasStarted(true); setView('questions') }}>{hasStarted ? 'Return to question' : 'Start questions'} <ArrowRight size={16} aria-hidden="true" /></button>}
            </div>
            {hasStarted && clueIndex < clues.length - 1 && <button type="button" className="nc-review" onClick={() => setView('questions')}>Return to question</button>}
          </section>
        ) : (
          <section className="nc-panel" aria-labelledby="nc-view-title">
            <span className="nc-label">QUESTION {step + 1} OF {questions.length} · {question.phase}</span>
            <h3 id="nc-view-title" ref={headingRef} tabIndex={-1}>{question.title}</h3>
            <p>{question.prompt}</p>
            <div className="nc-choices" role="group" aria-label={question.title}>
              {question.choices.map((item, index) => <button type="button" key={item.title} className={`nc-choice ${selected === index ? item.correct ? 'is-correct' : 'is-incorrect' : ''}`} onClick={() => setSelected(index)} aria-pressed={selected === index}><span className="nc-letter" aria-hidden="true">{String.fromCharCode(65 + index)}</span><span className="nc-choice-copy"><strong>{item.title}</strong><small>{item.detail}</small></span>{selected === index && item.correct && <Check size={16} aria-hidden="true" />}</button>)}
            </div>
            <div aria-live="polite" aria-atomic="true">{choice && <div className={`nc-feedback ${choice.correct ? 'is-correct' : 'is-incorrect'}`}><strong>{choice.correct ? 'That’s right.' : 'Not quite. Try again.'}</strong> {choice.feedback}</div>}</div>
            <div className="nc-actions">
              <button type="button" className="nc-secondary" onClick={() => { setClueIndex(0); setView('clues') }}><ArrowLeft size={16} aria-hidden="true" /> Review clues</button>
              <button type="button" className="nc-next" disabled={!choice?.correct} onClick={advance}>{step === questions.length - 1 ? 'Complete case' : 'Continue'} <ArrowRight size={16} aria-hidden="true" /></button>
            </div>
          </section>
        )}

        <details className="nc-details">
          <summary>Mission notes and references</summary>
          <h4>Clues before guesses!</h4>
          <ul><li>The source started the connection; downloaded data travels back to the computer.</li><li>A firewall block does not prove the computer never received or ran a file.</li><li>A company server and an alert alone cannot prove whether the activity is safe or harmful.</li></ul>
          <p>People, hosts, domains and events are fictional. Private addresses are used for this simulation.</p>
          <div className="nc-links"><a href="https://csrc.nist.gov/pubs/sp/800/41/r1/final" target="_blank" rel="noreferrer">NIST firewall guidance <ExternalLink size={13} aria-hidden="true" /></a><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noreferrer">NIST incident response <ExternalLink size={13} aria-hidden="true" /></a></div>
        </details>
      </div>
    </section>
  )
}

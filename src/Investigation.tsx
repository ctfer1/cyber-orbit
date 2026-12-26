import { useEffect, useRef, useState } from 'react'
import {
  Activity, AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2, Link2, LockKeyhole,
  Mail, RotateCcw, ShieldCheck, XCircle,
} from 'lucide-react'
import './investigation.css'

type InvestigationProps = {
  completed: boolean
  onComplete: () => void
}

type Choice = { label: string; detail: string; correct: boolean; feedback: string }
type Step = { eyebrow: string; title: string; description: string; choices: Choice[] }

const steps: Step[] = [
  {
    eyebrow: '01 / SPOT THE CLUE',
    title: 'Which clue looks fishy?',
    description: 'Phishing is a trick message that tries to steal information. Which clue best suggests this is one?',
    choices: [
      { label: 'The message arrived in the morning', detail: 'Delivery time: 09:14 UTC', correct: false, feedback: 'A morning delivery does not tell us much. Look for a mismatch between who the message claims to be from and where the link leads.' },
      { label: 'The sign-in link uses a lookalike domain', detail: 'secure-northstar-login.example ≠ northstar.example', correct: true, feedback: 'Great detective work! The message claims to be from Northstar, but the link leads to a different, lookalike domain (website address).' },
      { label: 'The message contains a signature', detail: 'Signed “IT Service Desk”', correct: false, feedback: 'Anyone can copy a signature. Compare the claimed sender with the link’s website address instead.' },
    ],
  },
  {
    eyebrow: '02 / FOLLOW THE CLUES',
    title: 'What happened next?',
    description: 'Look at the timeline. What do the records actually tell us?',
    choices: [
      { label: 'A password was definitely stolen', detail: 'The user clicked the link', correct: false, feedback: 'A click alone does not prove someone entered a password or that it was stolen. Stick to what the records show.' },
      { label: 'One user opened the suspicious link', detail: 'A browser request was recorded at 09:18', correct: true, feedback: 'Star clue! The browsing record shows a visit to the suspicious address. We have no evidence that sign-in details were entered.' },
      { label: 'The message was blocked before delivery', detail: 'No employee received it', correct: false, feedback: 'The mail record says the message was delivered, then the link was opened. Take another look at the timeline.' },
    ],
  },
  {
    eyebrow: '03 / MAKE A PLAN',
    title: 'What should the pretend team do next?',
    description: 'The link was opened, but we do not know whether sign-in details were entered. Pick the best plan.',
    choices: [
      { label: 'Decide the alert is harmless', detail: 'No more checking needed', correct: false, feedback: 'The lookalike link and recorded click deserve a closer look, even though we do not know if sign-in details were entered.' },
      { label: 'Delete the user’s account immediately', detail: 'Assume someone broke into the account', correct: false, feedback: 'That jumps too far ahead of the clues. The pretend team can limit the risk and investigate without assuming a break-in.' },
      { label: 'Limit the risk and investigate', detail: 'Remove the message, block the address, and check on the user', correct: true, feedback: 'Mission-smart! The pretend team can remove the message, block the address, contact the user, and check sign-in activity for signs of a break-in.' },
    ],
  },
]

const evidence = [
  { icon: Mail, label: 'PRETEND MESSAGE', title: 'A pushy request', text: '“Your password expires today. Verify your account to avoid interruption.”', meta: 'Claims to be from: IT Service Desk <help@northstar-support.example>' },
  { icon: Link2, label: 'LINK DESTINATION', title: 'A lookalike address', text: 'secure-northstar-login.example', meta: 'Expected company address: northstar.example' },
  { icon: Activity, label: 'BROWSING RECORD', title: 'One click recorded', text: 'A visit to the address was recorded at 09:18 UTC.', meta: 'Sign-in details entered: not confirmed' },
]

export default function Investigation({ completed, onComplete }: InvestigationProps) {
  const [view, setView] = useState<'start' | 'clue' | 'question' | 'complete'>('start')
  // The timeline follows the three evidence cards as the fourth item in the explorer.
  const [clueIndex, setClueIndex] = useState(0)
  const [stepIndex, setStepIndex] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(() => steps.map(() => null))
  const [replaying, setReplaying] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const hasRendered = useRef(false)
  const isComplete = view === 'complete' || (completed && !replaying)
  const step = steps[stepIndex]
  const selected = answers[stepIndex]
  const chosen = selected === null ? null : step.choices[selected]
  const clue = evidence[clueIndex]

  useEffect(() => {
    if (hasRendered.current) heading.current?.focus()
    else hasRendered.current = true
  }, [view, clueIndex, stepIndex, isComplete])

  function previous() {
    if (view === 'clue') {
      if (clueIndex === 0) setView('start')
      else setClueIndex(clueIndex - 1)
    } else if (view === 'question') {
      if (stepIndex === 0) {
        setClueIndex(evidence.length)
        setView('clue')
      } else setStepIndex(stepIndex - 1)
    }
  }

  function nextQuestion() {
    if (!chosen?.correct) return
    if (stepIndex === steps.length - 1) {
      setView('complete')
      onComplete()
    } else setStepIndex(stepIndex + 1)
  }

  function replay() {
    setClueIndex(0)
    setStepIndex(0)
    setAnswers(steps.map(() => null))
    setReplaying(true)
    setView('clue')
  }

  return (
    <div className="inv-root">
      <div className="inv-inner">
        <section className="inv-panel" aria-labelledby="inv-heading">
          {isComplete ? <>
            <span className="inv-kicker">MISSION COMPLETE</span>
            <h2 id="inv-heading" ref={heading} tabIndex={-1}><ShieldCheck size={28} aria-hidden="true" /> Star detective work!</h2>
            <p>You found the lookalike link. A click doesn’t prove a password was stolen, so the pretend team should investigate carefully.</p>
            <div className="inv-actions"><button className="inv-next" type="button" onClick={replay}><RotateCcw size={17} aria-hidden="true" /> Play again</button></div>
          </> : view === 'start' ? <>
            <span className="inv-kicker">PRETEND CASE 047</span>
            <h2 id="inv-heading" ref={heading} tabIndex={-1}>Hey, clue detective!</h2>
            <p>A pretend email looks a little fishy. Explore the clues one at a time, then solve the case.</p>
            <div className="inv-safety"><LockKeyhole size={18} aria-hidden="true" /><span>This is pretend: nothing here opens a real website or changes anything. In real life, don’t follow suspicious links. Tell a trusted adult.</span></div>
            <div className="inv-actions"><button className="inv-next" type="button" onClick={() => setView('clue')}>Start investigation <ArrowRight size={17} aria-hidden="true" /></button></div>
          </> : view === 'clue' ? <>
            <span className="inv-kicker">EXPLORE · {clueIndex + 1} OF {evidence.length + 1}</span>
            {clue ? <>
              <h2 id="inv-heading" ref={heading} tabIndex={-1}>{clue.title}</h2>
              <div className="inv-clue">
                <span className="inv-clue-label"><clue.icon size={18} aria-hidden="true" /> {clue.label}</span>
                <p>{clue.text}</p>
                <p className="inv-clue-meta">{clue.meta}</p>
              </div>
            </> : <>
              <h2 id="inv-heading" ref={heading} tabIndex={-1}>What happened?</h2>
              <ol className="inv-timeline">
                <li><strong>09:14 UTC</strong> Email delivered</li>
                <li><strong>09:18 UTC</strong> Link opened</li>
                <li><strong>09:21 UTC</strong> User reported</li>
              </ol>
              <p>A click was recorded. We don’t know whether sign-in details were entered.</p>
            </>}
            <div className="inv-actions">
              <button className="inv-back" type="button" onClick={previous}><ArrowLeft size={17} aria-hidden="true" /> Previous</button>
              <button className="inv-next" type="button" onClick={() => clueIndex === evidence.length ? setView('question') : setClueIndex(clueIndex + 1)}>{clueIndex === evidence.length ? 'Start questions' : 'Next clue'} <ArrowRight size={17} aria-hidden="true" /></button>
            </div>
          </> : <>
            <span className="inv-kicker">QUESTION {stepIndex + 1} OF {steps.length}</span>
            <h2 id="inv-heading" ref={heading} tabIndex={-1}>{step.title}</h2>
            <p>{step.description}</p>
            <div className="inv-choices" role="group" aria-label={step.title}>
              {step.choices.map((choice, index) => <button type="button" key={choice.label} className={`inv-choice ${selected === index ? choice.correct ? 'is-correct' : 'is-incorrect' : ''}`} onClick={() => setAnswers((current) => current.map((answer, i) => i === stepIndex ? index : answer))} aria-pressed={selected === index}><span className="inv-choice-letter">{String.fromCharCode(65 + index)}</span><span className="inv-choice-copy"><strong>{choice.label}</strong><small>{choice.detail}</small></span>{selected === index && (choice.correct ? <CheckCircle2 size={20} aria-hidden="true" /> : <XCircle size={20} aria-hidden="true" />)}</button>)}
            </div>
            {chosen && <div className={`inv-feedback ${chosen.correct ? 'is-correct' : 'is-incorrect'}`} role="status">{chosen.correct ? <CheckCircle2 size={19} aria-hidden="true" /> : <AlertTriangle size={19} aria-hidden="true" />}<div><strong>{chosen.correct ? 'That’s right!' : 'Not quite. Try again!'}</strong> {chosen.feedback}</div></div>}
            <div className="inv-actions">
              <button className="inv-back" type="button" onClick={previous}><ArrowLeft size={17} aria-hidden="true" /> Previous</button>
              <button className="inv-next" type="button" disabled={!chosen?.correct} onClick={nextQuestion}>{stepIndex === steps.length - 1 ? 'Finish case' : 'Next question'} <ArrowRight size={17} aria-hidden="true" /></button>
            </div>
            <p className="inv-hint">Use Previous to review the clues. Choose the correct answer to continue.</p>
          </>}
        </section>
      </div>
    </div>
  )
}

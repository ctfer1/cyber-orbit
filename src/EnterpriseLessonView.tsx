import { useEffect, useId, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Check, CheckCircle2, ChevronDown, Clock3, ExternalLink, FileSearch, Lightbulb, RotateCcw, ShieldCheck, Sparkles } from 'lucide-react'
import type { EnterpriseLesson } from './lessonTypes'
import './enterpriseLesson.css'

const jargon: Record<EnterpriseLesson['id'], { term: string; meaning: string }[]> = {
  phishing: [
    { term: 'Phishing', meaning: 'A trick message that tries to make someone click, share information or take an unsafe action.' },
    { term: 'Domain', meaning: 'The name of a website or email service, like the example name school.example.' },
    { term: 'Proxy', meaning: 'A service that helps manage and record some network requests.' },
  ],
  malware: [
    { term: 'Malware', meaning: 'Software made to cause harm or do things the user did not agree to.' },
    { term: 'Process', meaning: 'A program that is running on a device.' },
    { term: 'Endpoint', meaning: 'A device on a network, like a laptop or phone.' },
  ],
  siem: [
    { term: 'Log', meaning: 'A record of something a computer or service observed.' },
    { term: 'SIEM', meaning: 'A tool that brings together security logs to help analysts spot clues.' },
    { term: 'XDR', meaning: 'A tool that connects security signals from devices and other sources.' },
  ],
  response: [
    { term: 'Incident', meaning: 'An event that may threaten a system or the information it handles.' },
    { term: 'Containment', meaning: 'A careful action to stop a problem from spreading.' },
    { term: 'Evidence', meaning: 'Information that helps explain what happened—not just a guess.' },
  ],
}

type EnterpriseLessonViewProps = {
  lesson: EnterpriseLesson
  completed: boolean
  onComplete: () => void
}

// A new lesson gets a fresh set of answers, even when the parent reuses this view.
export default function EnterpriseLessonView(props: EnterpriseLessonViewProps) {
  return <LessonContent key={props.lesson.id} {...props} />
}

function LessonContent({ lesson, completed, onComplete }: EnterpriseLessonViewProps) {
  const id = useId()
  const [stage, setStage] = useState(0)
  const [clue, setClue] = useState(0)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [confirmed, setConfirmed] = useState(false)
  const [finished, setFinished] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const questionRef = useRef<HTMLHeadingElement>(null)
  const firstRender = useRef(true)
  const previousStage = useRef(stage)
  const correctCount = lesson.questions.reduce((count, question, index) =>
    count + (question.choices[answers[index]]?.correct ? 1 : 0), 0)
  const allCorrect = lesson.questions.length > 0 && correctCount === lesson.questions.length
  const currentQuestion = lesson.questions[questionIndex]
  const selected = answers[questionIndex]
  const choice = selected === undefined ? undefined : currentQuestion?.choices[selected]
  const stages = ['Briefing', 'Clue trail', 'Learn', 'Challenge']

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    if (stage === 3 && previousStage.current === stage) questionRef.current?.focus()
    else headingRef.current?.focus()
    previousStage.current = stage
  }, [stage, questionIndex])

  function previous() {
    if (stage === 3 && questionIndex > 0) setQuestionIndex(index => index - 1)
    else setStage(index => Math.max(0, index - 1))
  }

  function next() {
    if (stage < 3) setStage(index => index + 1)
    else if (choice?.correct && questionIndex < lesson.questions.length - 1) setQuestionIndex(index => index + 1)
  }

  function finish() {
    if (!allCorrect) return
    if (!completed && !confirmed) {
      onComplete()
      setConfirmed(true)
    }
    setFinished(true)
  }

  function replay() {
    setAnswers({})
    setQuestionIndex(0)
    setClue(0)
    setFinished(false)
    setStage(0)
  }

  return (
    <div className="el-root">
      <header className="el-hero">
        <div>
          <div className="el-kicker"><Sparkles size={15} aria-hidden="true" /> MISSION {lesson.number} · SIMULATION</div>
          <h1>{lesson.title}</h1>
          <p>{lesson.tagline}</p>
          <div className="el-hero-meta"><span><Clock3 size={15} aria-hidden="true" /> {lesson.duration}</span><span><ShieldCheck size={15} aria-hidden="true" /> Pretend case, real skills</span></div>
        </div>
        <div className="el-hero-emblem" aria-hidden="true"><ShieldCheck size={46} strokeWidth={1.4} /></div>
      </header>

      <div className="el-mission">
        <div className="el-progress" aria-label={`Mission step ${stage + 1} of ${stages.length}: ${stages[stage]}`}>
          <div className="el-progress-top"><strong>YOUR MISSION</strong><span>Step {stage + 1} of {stages.length}</span></div>
          <div className="el-progress-track" aria-hidden="true">{stages.map((name, index) => <span key={name} className={index <= stage ? 'is-active' : ''} />)}</div>
          <div className="el-stage-labels" aria-hidden="true">{stages.map((name, index) => <span className={index === stage ? 'is-current' : ''} key={name}>{name}</span>)}</div>
        </div>

        <div className="el-card">
          {stage === 0 && <section aria-labelledby={`${id}-heading`}>
            <div className="el-section-icon"><FileSearch size={22} aria-hidden="true" /></div>
            <div className="el-overline">01 / YOUR BRIEFING</div>
            <h2 id={`${id}-heading`} ref={headingRef} tabIndex={-1}>{lesson.caseTitle}</h2>
            <p className="el-lead">Your mission at <strong>{lesson.organization}</strong></p>
            <p>{lesson.context}</p>
            <div className="el-inset"><h3>Your objectives</h3><ul className="el-objectives">{lesson.objectives.map((objective, index) => <li key={index}><Check size={16} aria-hidden="true" /><span>{objective}</span></li>)}</ul></div>
          </section>}

          {stage === 1 && <section aria-labelledby={`${id}-heading`}>
            <div className="el-section-icon"><FileSearch size={22} aria-hidden="true" /></div>
            <div className="el-overline">02 / EXPLORE THE CLUES</div>
            <h2 id={`${id}-heading`} ref={headingRef} tabIndex={-1}>Follow the clue trail</h2>
            <p>Choose a clue to investigate. Look closely at what happened!</p>
            <div className="el-clue-buttons" aria-label="Choose a clue">{lesson.evidence.map((item, index) => <button type="button" key={index} className={clue === index ? 'is-selected' : ''} aria-pressed={clue === index} onClick={() => setClue(index)}>Clue {index + 1}<span className="el-sr-only">: {item.title}</span></button>)}</div>
            {lesson.evidence[clue] && <div className="el-inset el-evidence" aria-live="polite" aria-atomic="true"><div className="el-evidence-meta"><span>{lesson.evidence[clue].time}</span><span>{lesson.evidence[clue].source}</span></div><h3>{lesson.evidence[clue].title}</h3><p>{lesson.evidence[clue].detail}</p></div>}
          </section>}

          {stage === 2 && <section aria-labelledby={`${id}-heading`}>
            <div className="el-section-icon"><BookOpen size={22} aria-hidden="true" /></div>
            <div className="el-overline">03 / POWER UP</div>
            <h2 id={`${id}-heading`} ref={headingRef} tabIndex={-1}>Learn the skills</h2>
            <p>Open a note to learn more. These ideas will help with your challenge.</p>
            <div className="el-concepts">{lesson.concepts.map((concept, index) => <details className="el-concept" key={index}>
              <summary><span className="el-concept-number">{String(index + 1).padStart(2, '0')}</span><span>{concept.title}</span><ChevronDown size={18} aria-hidden="true" /></summary>
              <div className="el-concept-body"><p>{concept.body}</p><div className="el-tip"><strong><Lightbulb size={16} aria-hidden="true" /> Detective tip</strong><p>{concept.analystTip}</p></div></div>
            </details>)}</div>
          </section>}

          {stage === 3 && <section aria-labelledby={`${id}-heading`}>
            <div className="el-section-icon"><Sparkles size={22} aria-hidden="true" /></div>
            <div className="el-overline">04 / DETECTIVE CHALLENGE</div>
            <h2 id={`${id}-heading`} ref={headingRef} tabIndex={-1}>Ready to solve it?</h2>
            <p>One question at a time. If you miss one, try another answer!</p>
            {currentQuestion && <div className="el-question">
              <div className="el-question-count">QUESTION {questionIndex + 1} OF {lesson.questions.length} <span>{correctCount} / {lesson.questions.length} correct</span></div>
              <h3 ref={questionRef} tabIndex={-1} id={`${id}-question`}>{currentQuestion.prompt}</h3>
              <fieldset aria-labelledby={`${id}-question`}><div className="el-choices">{currentQuestion.choices.map((option, optionIndex) => <label key={optionIndex} className={`el-choice ${selected === optionIndex ? option.correct ? 'el-choice-correct' : 'el-choice-incorrect' : ''}`}>
                <input type="radio" name={`${id}-question-${questionIndex}`} checked={selected === optionIndex} onChange={() => { setAnswers(previousAnswers => ({ ...previousAnswers, [questionIndex]: optionIndex })); setFinished(false) }} />
                <span>{option.text}</span>
              </label>)}</div></fieldset>
              <div className={`el-feedback ${choice ? choice.correct ? 'el-feedback-correct' : 'el-feedback-incorrect' : ''}`} aria-live="polite" aria-atomic="true">{choice && <><strong>{choice.correct ? 'Nice work!' : 'Not quite. Try again!'}</strong> {choice.feedback}</>}</div>
            </div>}
            {finished && <div className="el-finished" role="status"><CheckCircle2 size={22} aria-hidden="true" /><span><strong>Mission complete! ⭐</strong> Your mission star is saved in this browser. Great detective work!</span></div>}
            {!finished && (completed || confirmed) && <p className="el-review-note">You already earned this mission star. You can replay the challenge at your own pace.</p>}
          </section>}

          <nav className="el-navigation" aria-label="Mission navigation">
            {stage > 0 && <button type="button" className="el-button el-button-secondary" onClick={previous}><ArrowLeft size={17} aria-hidden="true" /> Previous</button>}
            <div className="el-navigation-next">
              {stage < 3 ? <button type="button" className="el-button el-button-primary" onClick={next}>{stage === 0 ? 'Start mission' : 'Next'} <ArrowRight size={17} aria-hidden="true" /></button>
                : questionIndex < lesson.questions.length - 1 ? <button type="button" className="el-button el-button-primary" onClick={next} disabled={!choice?.correct}>Next question <ArrowRight size={17} aria-hidden="true" /></button>
                  : finished ? <button type="button" className="el-button el-button-primary" onClick={replay}><RotateCcw size={17} aria-hidden="true" /> Replay mission</button>
                    : <button type="button" className="el-button el-button-primary" disabled={!allCorrect} onClick={finish}>Finish mission <Check size={17} aria-hidden="true" /></button>}
            </div>
          </nav>
        </div>

        <div className="el-safe-note"><ShieldCheck size={19} aria-hidden="true" /><span>This is pretend! If you spot something suspicious in real life, don’t click it—tell a trusted adult.</span></div>
        <details className="el-resources"><summary>Mission notes &amp; helpful words <ChevronDown size={18} aria-hidden="true" /></summary>
          <div className="el-resource-content">
            <section aria-labelledby={`${id}-takeaways`}><h2 id={`${id}-takeaways`}>Key takeaways</h2><ul>{lesson.takeaways.map((takeaway, index) => <li key={index}>{takeaway}</li>)}</ul></section>
            <section aria-labelledby={`${id}-glossary`}><h2 id={`${id}-glossary`}>Jargon buster ✨</h2><dl>{jargon[lesson.id].map(item => <div key={item.term}><dt>{item.term}</dt><dd>{item.meaning}</dd></div>)}</dl></section>
            <section aria-labelledby={`${id}-references`}><h2 id={`${id}-references`}>Keep exploring</h2><p>Further reading for curious learners and trusted adults.</p><ul>{lesson.references.map((reference, index) => <li key={index}><a href={reference.url} target="_blank" rel="noreferrer">{reference.title} <ExternalLink size={14} aria-hidden="true" /><span className="el-sr-only"> (opens in a new tab)</span></a></li>)}</ul></section>
          </div>
        </details>
      </div>
    </div>
  )
}

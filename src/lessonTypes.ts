export type ModuleId = 'phishing' | 'malware' | 'siem' | 'response'
export type Choice = { text: string; correct: boolean; feedback: string }
export type Question = { prompt: string; choices: Choice[] }
export type EnterpriseLesson = {
  id: ModuleId
  number: string
  title: string
  tagline: string
  duration: string
  organization: string
  caseTitle: string
  context: string
  objectives: string[]
  concepts: { title: string; body: string; analystTip: string }[]
  evidence: { time: string; source: string; title: string; detail: string }[]
  questions: Question[]
  takeaways: string[]
  references: { title: string; url: string }[]
}

// Unfinished lessons and practice rounds, kept in this browser so learners can
// leave and pick up where they left off.
import type { QuestionCount, QuizState } from '../types'
import { readJSON, removeKey, writeJSON } from './storage'

const PREFIX = 'practice-hangul-session:'
/** Bump when a saved session's shape changes, so old ones are dropped */
const VERSION = 1

export const lessonSession = (lessonId: string) => `lesson:${lessonId}`

export function loadSession<T>(name: string, isValid: (value: unknown) => value is T): T | null {
  const raw = readJSON(PREFIX + name)
  if (!isRecord(raw) || raw.v !== VERSION) return null
  try {
    return isValid(raw.state) ? raw.state : null
  } catch {
    return null
  }
}

export function saveSession(name: string, state: unknown) {
  writeJSON(PREFIX + name, { v: VERSION, at: Date.now(), state })
}

export function clearSession(name: string) {
  removeKey(PREFIX + name)
}

export function hasSession(name: string): boolean {
  return readJSON(PREFIX + name) !== null
}

export function clearAllSessions() {
  try {
    const keys: string[] = []
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key?.startsWith(PREFIX)) keys.push(key)
    }
    keys.forEach(removeKey)
  } catch {
    // ignore (storage blocked)
  }
}

// ---------- Validation ----------

export const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v)

export const isText = (v: unknown): v is string => typeof v === 'string'

export const isCount = (v: unknown): v is number => Number.isInteger(v) && (v as number) >= 0

export const isTextList = (v: unknown): v is string[] => Array.isArray(v) && v.every(isText)

const isQuestionCount = (v: unknown): v is QuestionCount =>
  v === 10 || v === 20 || v === 'infinite'

/** A practice round that was still going when it was saved */
export function isQuizInProgress(v: unknown, withChoices: boolean): v is QuizState {
  if (!isRecord(v)) return false
  const { questions, answers, currentIndex, status } = v
  if (!Array.isArray(questions) || questions.length === 0) return false
  const questionsOk = questions.every(
    (q) =>
      isRecord(q) &&
      isText(q.prompt) &&
      isText(q.correctAnswer) &&
      (q.subtitle === undefined || isText(q.subtitle)) &&
      (!withChoices || (isTextList(q.choices) && q.choices.includes(q.correctAnswer))),
  )
  const answersOk =
    Array.isArray(answers) &&
    answers.every(
      (a) => isRecord(a) && isText(a.prompt) && typeof a.correct === 'boolean' && isText(a.userAnswer),
    )
  return (
    questionsOk &&
    answersOk &&
    isCount(currentIndex) &&
    currentIndex < questions.length &&
    (status === 'active' || (status === 'reviewing' && answers.length > 0)) &&
    isQuestionCount(v.questionCount) &&
    [v.score, v.streak, v.bestStreak, v.totalAnswered].every(isCount)
  )
}

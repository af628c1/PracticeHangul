import { Navigate, useParams } from 'react-router-dom'
import { comparisonBySlug, letterBySlug } from '../data/alphabet'
import LetterPage from './LetterPage'
import ComparePage from './ComparePage'

/** /alphabet/<slug>: a letter (/alphabet/eo) or a comparison (/alphabet/eo-vs-o) */
export default function AlphabetEntryPage() {
  const { slug = '' } = useParams()
  const letter = letterBySlug(slug)
  if (letter) return <LetterPage key={slug} letter={letter} />
  const comparison = comparisonBySlug(slug)
  if (comparison) return <ComparePage key={slug} comparison={comparison} />
  return <Navigate to="/alphabet" replace />
}

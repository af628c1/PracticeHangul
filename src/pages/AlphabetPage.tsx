import { Link, useNavigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import type { LetterCategory } from '../types'
import { allCategories, categoryLabels, letters } from '../data/letters'
import { comparisons, comparisonTitle, letterSlug } from '../data/alphabet'
import { useKoreanSpeech } from '../hooks/useKoreanSpeech'
import { composeSyllable, syllableSound } from '../lib/lessons'
import TopBar from '../components/TopBar'
import TabBar from '../components/TabBar'
import Say from '../components/Say'

const categoryNotes: Record<LetterCategory, string> = {
  'basic-consonant': 'The 14 building blocks. Their shapes were drawn from the mouth and throat that make them.',
  'double-consonant': 'Five consonants written twice. Doubling makes the sound tense: tight, with no puff of air.',
  'basic-vowel': 'A long line and short strokes. Doubling the short stroke adds a “y”.',
  'compound-vowel': 'Two vowels squeezed into one block and said quickly together.',
}

const chartConsonants = letters.filter((l) => l.category === 'basic-consonant').map((l) => l.hangul)
const chartVowels = letters.filter((l) => l.category === 'basic-vowel').map((l) => l.hangul)

export default function AlphabetPage() {
  const navigate = useNavigate()
  const speak = useKoreanSpeech()

  return (
    <div className="flex flex-col min-h-screen animate-fade-in">
      <TopBar title="Alphabet" onBack={() => navigate('/')} />

      <article className="flex-1 max-w-2xl w-full mx-auto px-6 py-8 flex flex-col gap-10">
        <header>
          <h1 className="font-hand font-bold text-3xl text-ink leading-tight mb-2">
            The Korean alphabet: all 40 Hangul letters
          </h1>
          <p className="font-hand text-lg text-muted leading-relaxed">
            Hangul (<span lang="ko">한글</span>) has 19 consonants and 21 vowels. Tap a letter to
            see how it sounds, a memory trick and example words.
          </p>
        </header>

        {allCategories.map((category) => {
          const group = letters.filter((l) => l.category === category)
          return (
            <Section key={category} title={`${categoryLabels[category]} (${group.length})`}>
              <p>{categoryNotes[category]}</p>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                {group.map((letter) => (
                  <Link
                    key={letter.hangul}
                    to={`/alphabet/${letterSlug(letter.hangul)}`}
                    className="flex flex-col items-center py-3 no-underline border-2 border-ink rounded-lg bg-paper transition-all hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#1a1a1a]"
                  >
                    <span lang="ko" className="text-4xl font-bold text-ink leading-tight">
                      {letter.hangul}
                    </span>
                    <span className="font-hand text-lg text-k-red font-bold">
                      {letter.romanization}
                    </span>
                  </Link>
                ))}
              </div>
            </Section>
          )
        })}

        <Section title="Syllable chart">
          <p>
            Letters stack into syllable blocks: a consonant, then a vowel. Find a consonant on the
            left and a vowel along the top to read the block where they meet.
            {speak && ' Tap a block to hear it.'}
          </p>
          <div className="overflow-x-auto -mx-6 px-6">
            <table className="border-collapse bg-paper text-center">
              <thead>
                <tr>
                  <th className="p-1" />
                  {chartVowels.map((v) => (
                    <th key={v} lang="ko" className="p-1 text-2xl font-bold text-k-red">
                      {v}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {chartConsonants.map((c) => (
                  <tr key={c}>
                    <th lang="ko" className="p-1 pr-2 text-2xl font-bold text-k-red">
                      {c}
                    </th>
                    {chartVowels.map((v) => {
                      const block = composeSyllable(c, v)
                      return (
                        <td key={v} className="border border-line p-0">
                          <Say text={block} speak={speak} className="flex flex-col items-center w-full px-2 py-1">
                            <span lang="ko" className="text-2xl text-ink leading-tight">
                              {block}
                            </span>
                            <span className="text-xs text-muted">{syllableSound(c, v)}</span>
                          </Say>
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section title="Letters people mix up">
          <ul className="flex flex-col gap-2">
            {comparisons.map((c) => (
              <li key={c.slug}>
                <Link
                  to={`/alphabet/${c.slug}`}
                  lang="ko"
                  className="font-bold text-ink underline decoration-k-red decoration-2 underline-offset-4"
                >
                  {comparisonTitle(c)}
                </Link>
                <span className="text-muted"> · {c.summary}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Link
          to="/learn"
          className="py-4 rounded-lg bg-k-red text-paper text-center no-underline font-hand font-bold text-2xl border-2 border-ink shadow-[4px_4px_0_#1a1a1a] hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#1a1a1a] transition-all"
        >
          Learn them in 10 short lessons →
        </Link>
      </article>

      <TabBar />
    </div>
  )
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3 font-hand text-lg text-ink-soft leading-relaxed [&_[lang=ko]]:font-bold">
      <h2 className="font-bold text-2xl text-ink">{title}</h2>
      {children}
    </section>
  )
}

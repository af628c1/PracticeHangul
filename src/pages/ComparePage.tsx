import { Link, useNavigate } from 'react-router-dom'
import { lessons, letterGuides } from '../data/lessons'
import { comparisons, comparisonTitle, letterSlug, type Comparison } from '../data/alphabet'
import { useKoreanSpeech } from '../hooks/useKoreanSpeech'
import { letterInfo } from '../lib/lessons'
import TopBar from '../components/TopBar'
import Prose from '../components/Prose'
import Say from '../components/Say'
import { Section } from './AlphabetPage'

export default function ComparePage({ comparison }: { comparison: Comparison }) {
  const navigate = useNavigate()
  const speak = useKoreanSpeech()
  const { letters } = comparison
  const sounds = letters.map((l) => letterInfo(l).romanization).join(' / ')
  const taughtIn = lessons
    .map((lesson, i) => ({ lesson, number: i + 1 }))
    .filter(({ lesson }) => lesson.letters.some((l) => letters.includes(l)))
  const others = comparisons.filter((c) => c !== comparison)

  return (
    <div className="flex flex-col min-h-screen animate-fade-in">
      <TopBar title="Alphabet" onBack={() => navigate('/alphabet')} />

      <article className="flex-1 max-w-xl w-full mx-auto px-6 py-8 flex flex-col gap-8">
        <header className="flex flex-col gap-3">
          <h1 className="font-hand font-bold text-3xl text-ink leading-tight">
            <span lang="ko">{comparisonTitle(comparison)}</span>: how to tell them apart
          </h1>
          <p className="font-hand text-lg text-muted leading-relaxed">
            <Prose text={comparison.summary} />
          </p>
        </header>

        <div className={`grid gap-3 ${letters.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
          {letters.map((l) => (
            <Link
              key={l}
              to={`/alphabet/${letterSlug(l)}`}
              className="flex flex-col items-center text-center gap-1 px-2 py-4 no-underline border-2 border-ink rounded-lg bg-paper transition-all hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#1a1a1a]"
            >
              <span lang="ko" className="text-6xl font-bold text-ink leading-tight">
                {l}
              </span>
              <span className="font-hand font-bold text-2xl text-k-red">
                {letterInfo(l).romanization}
              </span>
              <span className="font-hand text-base text-muted leading-snug">
                {letterGuides[l].sound}
              </span>
            </Link>
          ))}
        </div>

        <Section title="How they look">
          <p>
            <Prose text={comparison.look} />
          </p>
        </Section>

        <Section title="How they sound">
          <p>
            <Prose text={comparison.sound} />
          </p>
        </Section>

        <Section title="Hear the difference">
          <p>
            {comparison.pairsNote ?? `Each row of words differs only in ${sounds}.`}
            {speak && ' Tap a word to hear it.'}
          </p>
          <div className="flex flex-col gap-2">
            {comparison.pairs.map((row) => (
              <div
                key={row[0].hangul}
                className={`grid gap-2 ${letters.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}
              >
                {row.map((w) => (
                  <Say
                    key={w.hangul}
                    text={w.hangul}
                    speak={speak}
                    className="flex flex-col items-center text-center px-2 py-3 border-2 border-line bg-paper"
                  >
                    <span lang="ko" className="font-sans text-3xl font-bold text-ink">
                      {w.hangul}
                    </span>
                    <span className="font-bold text-k-red">{w.romanization}</span>
                    <span className="text-base text-muted leading-snug">{w.english}</span>
                  </Say>
                ))}
              </div>
            ))}
          </div>
        </Section>

        <Section title="Practice them">
          <div className="flex flex-col gap-2">
            {taughtIn.map(({ lesson, number }) => (
              <Link
                key={lesson.id}
                to={`/learn/${lesson.id}`}
                className="flex items-center justify-between gap-3 px-4 py-3 no-underline border-2 border-ink rounded-lg bg-paper text-ink font-bold transition-all hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#cd2e3a]"
              >
                <span>
                  Lesson {number}: {lesson.title}
                </span>
                <span lang="ko" className="text-muted tracking-[0.15em]">
                  {lesson.letters.join(' ')}
                </span>
              </Link>
            ))}
          </div>
        </Section>

        <Section title="More letters people mix up">
          <ul className="flex flex-wrap gap-2">
            {others.map((c) => (
              <li key={c.slug}>
                <Link
                  to={`/alphabet/${c.slug}`}
                  lang="ko"
                  className="block px-3 py-1 rounded-full border-2 border-ink text-ink no-underline hover:bg-ink hover:text-paper transition-colors"
                >
                  {comparisonTitle(c)}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      </article>
    </div>
  )
}

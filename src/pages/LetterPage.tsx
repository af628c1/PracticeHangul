import { Link, useNavigate } from 'react-router-dom'
import type { HangulLetter } from '../types'
import { categoryLabels, letters } from '../data/letters'
import { lessons, letterGuides } from '../data/lessons'
import {
  comparisonsWith,
  comparisonTitle,
  exampleWords,
  finalSounds,
  koreanNames,
  letterSlug,
  vowelPlacement,
  type ExampleWord,
} from '../data/alphabet'
import { useKoreanSpeech } from '../hooks/useKoreanSpeech'
import { composeSyllable, isConsonant, syllableSound } from '../lib/lessons'
import TopBar from '../components/TopBar'
import HangulDisplay from '../components/HangulDisplay'
import Prose from '../components/Prose'
import Say, { HearButton } from '../components/Say'
import { Section } from './AlphabetPage'

const BLOCK_VOWELS = ['ㅏ', 'ㅓ', 'ㅗ', 'ㅜ', 'ㅣ']
const BLOCK_CONSONANTS = ['ㅇ', 'ㄱ', 'ㄴ', 'ㅁ', 'ㅅ']

export default function LetterPage({ letter }: { letter: HangulLetter }) {
  const navigate = useNavigate()
  const speak = useKoreanSpeech()
  const { hangul, romanization } = letter
  const guide = letterGuides[hangul]
  const consonant = isConsonant(hangul)
  const kind = categoryLabels[letter.category].toLowerCase().replace(/s$/, '')
  const name = koreanNames[hangul]
  const lessonIndex = lessons.findIndex((l) => l.letters.includes(hangul))
  const lesson = lessons[lessonIndex]
  const confused = comparisonsWith(hangul)
  const index = letters.indexOf(letter)
  const prev = letters[index - 1]
  const next = letters[index + 1]

  const blocks = consonant
    ? BLOCK_VOWELS.map((v) => ({ block: composeSyllable(hangul, v), sound: syllableSound(hangul, v) }))
    : BLOCK_CONSONANTS.map((c) => ({ block: composeSyllable(c, hangul), sound: syllableSound(c, hangul) }))

  return (
    <div className="flex flex-col min-h-screen animate-fade-in">
      <TopBar title="Alphabet" onBack={() => navigate('/alphabet')} />

      <article className="flex-1 max-w-xl w-full mx-auto px-6 py-8 flex flex-col gap-8">
        <header className="flex flex-col items-center text-center gap-3">
          <HangulDisplay character={hangul} size="lg" />
          <div className="font-hand font-bold text-5xl text-k-red">{romanization}</div>
          <h1 className="font-hand font-bold text-3xl text-ink leading-tight">
            How to pronounce <span lang="ko">{hangul}</span> ({romanization})
          </h1>
          <p className="font-hand text-lg text-muted">
            Korean {kind}
            {name && (
              <>
                {' '}
                · named <span lang="ko">{name}</span> ({letter.name})
              </>
            )}
          </p>
          <HearButton text={guide.example} speak={speak} />
        </header>

        <Section title="How it sounds">
          <p>
            <span lang="ko">{hangul}</span>{' '}
            {guide.sound.startsWith('silent') ? 'is' : 'sounds like'} {guide.sound}.
            {consonant && hangul !== 'ㅇ' && (
              <>
                {' '}
                With ㅏ it makes <span lang="ko">{guide.example}</span>, read “
                {syllableSound(hangul, 'ㅏ')}”.
              </>
            )}
          </p>
        </Section>

        <Section title="Memory trick">
          <p className="bg-paper border-2 border-ink rounded-lg px-5 py-4 text-xl text-ink">
            <Prose text={guide.tip} />
          </p>
        </Section>

        <Section title="In syllable blocks">
          <p>
            {consonant ? (
              <>
                A consonant always comes first in a block, followed by a vowel. Here is{' '}
                <span lang="ko">{hangul}</span> with five vowels:
              </>
            ) : (
              <>
                {vowelPlacement(hangul)}. A block can’t start with a vowel, so on its own it’s
                written with the silent ㅇ: <span lang="ko">{composeSyllable('ㅇ', hangul)}</span>.
              </>
            )}
          </p>
          <div className="grid grid-cols-5 gap-2">
            {blocks.map(({ block, sound }) => (
              <Say
                key={block}
                text={block}
                speak={speak}
                className="flex flex-col items-center py-2 border-2 border-line bg-paper"
              >
                <span lang="ko" className="text-3xl font-bold text-ink">
                  {block}
                </span>
                <span className="text-base text-muted">{sound}</span>
              </Say>
            ))}
          </div>
        </Section>

        {consonant && (
          <Section title="At the bottom of a block">
            <p>
              A consonant can also close a block, under the vowel (this is called batchim).{' '}
              <FinalSoundText hangul={hangul} />
            </p>
          </Section>
        )}

        <Section title={`Words with ${hangul}`}>
          <WordList words={exampleWords[hangul]} speak={speak} />
        </Section>

        {confused.length > 0 && (
          <Section title="Easy to mix up with">
            <ul className="flex flex-col gap-2">
              {confused.map((c) => (
                <li key={c.slug}>
                  <Link
                    to={`/alphabet/${c.slug}`}
                    lang="ko"
                    className="font-bold text-ink underline decoration-k-red decoration-2 underline-offset-4"
                  >
                    {comparisonTitle(c)}
                  </Link>
                  <span className="text-muted"> · how to tell them apart</span>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {lesson && (
          <Link
            to={`/learn/${lesson.id}`}
            className="py-4 rounded-lg bg-k-red text-paper text-center no-underline font-hand font-bold text-2xl border-2 border-ink shadow-[4px_4px_0_#1a1a1a] hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#1a1a1a] transition-all"
          >
            Learn it in lesson {lessonIndex + 1}: {lesson.title} →
          </Link>
        )}

        <nav className="flex justify-between gap-4 font-hand text-lg">
          {prev ? (
            <Link to={`/alphabet/${letterSlug(prev.hangul)}`} className="text-muted hover:text-ink no-underline">
              ← <span lang="ko">{prev.hangul}</span> {prev.romanization}
            </Link>
          ) : (
            <span />
          )}
          <Link to="/alphabet" className="text-muted hover:text-ink no-underline">
            All letters
          </Link>
          {next ? (
            <Link to={`/alphabet/${letterSlug(next.hangul)}`} className="text-muted hover:text-ink no-underline">
              <span lang="ko">{next.hangul}</span> {next.romanization} →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </article>
    </div>
  )
}

function FinalSoundText({ hangul }: { hangul: string }) {
  const { sound, example } = finalSounds[hangul]
  const letter = <span lang="ko">{hangul}</span>
  const said =
    sound === 'none' ? null : sound === 'silent' ? (
      <>There {letter} is usually silent, or adds a puff of air to the next consonant</>
    ) : 'ktp'.includes(sound) ? (
      <>There {letter} is a short “{sound}” that stops without a puff of air</>
    ) : (
      <>There {letter} is said “{sound}”</>
    )
  if (!said || !example) return <>{letter} never sits there.</>
  return (
    <>
      {said}: <span lang="ko">{example.hangul}</span> = {example.romanization} ({example.english}).
    </>
  )
}

export function WordList({
  words,
  speak,
}: {
  words: ExampleWord[]
  speak: ((text: string) => void) | null
}) {
  return (
    <ul className="flex flex-col gap-2">
      {words.map((w) => (
        <li key={w.hangul}>
          <Say
            text={w.hangul}
            speak={speak}
            className="flex items-baseline gap-3 w-full text-left px-4 py-2 border-2 border-line bg-paper"
          >
            <span lang="ko" className="font-sans text-2xl font-bold text-ink">
              {w.hangul}
            </span>
            <span className="text-k-red font-bold">{w.romanization}</span>
            <span className="text-muted">{w.english}</span>
          </Say>
        </li>
      ))}
    </ul>
  )
}

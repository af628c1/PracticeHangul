import { Fragment } from 'react'

/**
 * Renders *starred* words in the accent colour, and keeps little formulas
 * like "ㅇ + ㅏ = 아" from breaking across lines.
 */
export default function Prose({ text }: { text: string }) {
  const unbroken = text.replace(/ ([+=→]) /g, ' $1 ')
  return unbroken.split('*').map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-bold text-k-red">
        {part}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  )
}

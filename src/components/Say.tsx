import type { ReactNode } from 'react'

/**
 * Korean text that reads itself aloud when tapped, on devices with a Korean
 * voice. Elsewhere (and in the pre-rendered page) it is plain text.
 */
export default function Say({
  text,
  speak,
  className = '',
  children,
}: {
  text: string
  speak: ((text: string) => void) | null
  className?: string
  children: ReactNode
}) {
  if (!speak) return <span className={className}>{children}</span>
  return (
    <button
      onClick={() => speak(text)}
      aria-label={`Hear ${text}`}
      className={`${className} cursor-pointer rounded-lg hover:bg-k-red-soft transition-colors`}
    >
      {children}
    </button>
  )
}

export function HearButton({ text, speak }: { text: string; speak: ((text: string) => void) | null }) {
  if (!speak) return null
  return (
    <button
      onClick={() => speak(text)}
      className="px-4 py-1 rounded-full border-2 border-ink font-hand text-lg text-ink hover:bg-ink hover:text-paper transition-colors cursor-pointer"
    >
      🔊 hear it
    </button>
  )
}

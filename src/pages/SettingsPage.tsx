import { useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useProgress } from '../hooks/useProgress'
import { hasProgress } from '../lib/progress'
import { syncLabels } from '../lib/progressStore'
import TopBar from '../components/TopBar'
import TabBar from '../components/TabBar'

export default function SettingsPage() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col min-h-screen animate-fade-in">
      <TopBar title="Settings" onBack={() => navigate('/')} />

      <div className="flex-1 max-w-xl w-full mx-auto px-6 py-8 flex flex-col gap-10">
        <Section title="Saving progress">
          <SavingInfo />
        </Section>

        <Section title="Reset progress">
          <ResetProgress />
        </Section>
      </div>

      <TabBar />
    </div>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-hand font-bold text-2xl text-ink mb-3">{title}</h2>
      <div className="bg-paper border-2 border-ink rounded-lg px-5 py-4 font-hand text-lg text-ink leading-snug flex flex-col gap-3">
        {children}
      </div>
    </section>
  )
}

function SavingInfo() {
  const { user, status, openSignIn } = useAuth()
  const { sync } = useProgress()

  if (user) {
    return (
      <>
        <p>
          Signed in as <span className="font-bold">{user.name || user.email || 'you'}</span>.
          Your progress is saved to your account and in this browser.
        </p>
        <p className={sync === 'error' ? 'text-incorrect' : 'text-muted'}>{syncLabels[sync]}</p>
      </>
    )
  }

  return (
    <>
      <p>
        Your progress saves automatically in this browser. No account needed: come back any
        time and pick up where you left off, even in the middle of a lesson.
      </p>
      <p className="text-muted">
        Clearing your browser data erases it.
        {status !== 'unavailable' && ' Sign in to back it up and use it on other devices.'}
      </p>
      {status !== 'unavailable' && (
        <button
          onClick={openSignIn}
          className="self-start px-4 py-2 rounded-lg border-2 border-ink font-bold text-ink hover:bg-ink hover:text-paper transition-colors cursor-pointer"
        >
          Sign in
        </button>
      )}
    </>
  )
}

function ResetProgress() {
  const { user } = useAuth()
  const { progress, resetProgress } = useProgress()
  const [confirming, setConfirming] = useState(false)
  const [done, setDone] = useState(false)

  const reset = () => {
    resetProgress()
    setConfirming(false)
    setDone(true)
  }

  return (
    <>
      <p>
        Start over from scratch. This clears your streaks, stats, lesson results and any
        unfinished lessons or practice rounds. Your practice settings stay.
      </p>
      {user && (
        <p className="text-muted">
          You're signed in, so this resets your progress on every device using this account.
        </p>
      )}

      {confirming ? (
        <div className="flex flex-col gap-3 animate-fade-in" role="alert">
          <p className="font-bold text-k-red">Reset all progress? This can't be undone.</p>
          <div className="flex gap-3">
            <button
              autoFocus
              onClick={() => setConfirming(false)}
              className="flex-1 py-2.5 rounded-lg border-2 border-ink bg-paper font-bold text-ink hover:bg-paper-warm transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={reset}
              className="flex-1 py-2.5 rounded-lg border-2 border-ink bg-k-red font-bold text-paper hover:brightness-110 transition-all cursor-pointer"
            >
              Yes, reset
            </button>
          </div>
        </div>
      ) : done && !hasProgress(progress) ? (
        <p className="font-bold text-correct" role="status">
          ✓ Progress reset
        </p>
      ) : (
        <button
          onClick={() => {
            setDone(false)
            setConfirming(true)
          }}
          className="self-start px-4 py-2 rounded-lg border-2 border-k-red font-bold text-k-red hover:bg-k-red hover:text-paper transition-colors cursor-pointer"
        >
          Reset progress
        </button>
      )}
    </>
  )
}

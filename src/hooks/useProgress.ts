import { useMemo, useSyncExternalStore } from 'react'
import { summarize } from '../lib/progress'
import { progressStore, serverSnapshot } from '../lib/progressStore'

export function useProgress() {
  const { progress, sync } = useSyncExternalStore(
    progressStore.subscribe,
    progressStore.getSnapshot,
    () => serverSnapshot,
  )
  const summary = useMemo(() => summarize(progress), [progress])

  return {
    progress,
    summary,
    sync,
    recordAnswer: progressStore.recordAnswer,
    recordStreak: progressStore.recordStreak,
    recordSession: progressStore.recordSession,
    completeLesson: progressStore.completeLesson,
    savePrefs: progressStore.savePrefs,
  }
}

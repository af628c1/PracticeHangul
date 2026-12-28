import { pageIdle } from './defer'
import { firebaseConfig, firebaseEmulators } from './firebaseConfig'

let module: Promise<typeof import('./analytics') | null> | null = null

/**
 * Sends an event to Google Analytics (Firebase console → Analytics). Never
 * throws, and does nothing in emulator mode. Waits for the page to finish
 * loading first, so it never slows the page down.
 */
export function track(name: string, params?: Record<string, string | number>) {
  if (firebaseEmulators || !firebaseConfig.measurementId) return
  module ??= pageIdle()
    .then(() => import('./analytics'))
    .catch(() => null)
  void module.then((analytics) => analytics?.log(name, params))
}

import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/**
 * False while a page is pre-rendered at build time and while the browser
 * hydrates it, true from then on. Anything that depends on this device
 * (saved account, Korean voice) waits for it, so the first render in the
 * browser matches the pre-rendered HTML.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
}

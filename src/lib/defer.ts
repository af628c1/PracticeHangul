/** Resolves once the page has loaded and the browser has a quiet moment. */
export function pageIdle(): Promise<void> {
  return new Promise((resolve) => {
    // Safari has no requestIdleCallback
    const whenIdle = () =>
      'requestIdleCallback' in window
        ? window.requestIdleCallback(() => resolve(), { timeout: 2000 })
        : setTimeout(resolve, 200)
    if (document.readyState === 'complete') whenIdle()
    else window.addEventListener('load', whenIdle, { once: true })
  })
}

const interactions = ['pointermove', 'pointerdown', 'keydown', 'scroll', 'click'] as const

/** Runs `callback` the first time the visitor does anything. Returns a cancel function. */
export function onFirstInteraction(callback: () => void): () => void {
  const options = { capture: true, passive: true }
  const stop = () => {
    for (const type of interactions) window.removeEventListener(type, run, options)
  }
  const run = () => {
    stop()
    callback()
  }
  for (const type of interactions) window.addEventListener(type, run, options)
  return stop
}

import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { AuthContext, type AuthContextValue } from '../hooks/useAuth'
import { useHydrated } from '../hooks/useHydrated'
import { onFirstInteraction } from '../lib/defer'
import { firebaseConfig } from '../lib/firebaseConfig'
import { progressStore } from '../lib/progressStore'
import { track } from '../lib/track'
import { storeAccount, storedAccount } from '../lib/storage'
import LoginDialog from './LoginDialog'

let firebaseModule: Promise<typeof import('../lib/firebase')> | null = null

function loadFirebase() {
  if (!firebaseModule) {
    firebaseModule = import('../lib/firebase')
    // Allow a retry if the chunk failed to download
    firebaseModule.catch(() => {
      firebaseModule = null
    })
  }
  return firebaseModule
}

const SIGN_OUT_SAVE_TIMEOUT = 3000

export default function AuthProvider({ children }: { children: ReactNode }) {
  // Start from the last known account so the header doesn't flicker on load
  const [account, setUser] = useState(storedAccount)
  const [dialogOpen, setDialogOpen] = useState(false)
  // Pre-rendered pages show the signed-out header; switch once they're live
  const user = useHydrated() ? account : null

  useEffect(() => {
    if (!firebaseConfig) return
    let unsubscribe: (() => void) | undefined
    let cancelled = false
    const watch = () => {
      loadFirebase()
        .then((firebase) => {
          if (cancelled) return
          unsubscribe = firebase.watchUser((next) => {
            storeAccount(next)
            progressStore.setUser(next?.uid ?? null)
            setUser(next)
            if (next) setDialogOpen(false)
          })
        })
        .catch(() => {
          // Offline: keep the remembered account; signing in retries the load
        })
    }
    // Most visitors are guests: don't make their page load wait on sign-in code
    // they may never use. It still arrives well before they can fill in the form.
    let stopWaiting: (() => void) | undefined
    if (storedAccount()) watch()
    else stopWaiting = onFirstInteraction(watch)
    return () => {
      cancelled = true
      stopWaiting?.()
      unsubscribe?.()
    }
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      status: !firebaseConfig ? 'unavailable' : user ? 'signed-in' : 'signed-out',
      openSignIn: () => setDialogOpen(true),
      signInWithGoogle: async () => {
        const firebase = await loadFirebase()
        const isNew = await firebase.signInWithGoogle()
        track(isNew ? 'sign_up' : 'login', { method: 'google' })
      },
      signInWithEmail: async (email, password) => {
        const firebase = await loadFirebase()
        await firebase.signInWithEmail(email, password)
        track('login', { method: 'email' })
      },
      createAccount: async (name, email, password) => {
        const firebase = await loadFirebase()
        const created = await firebase.createAccount(name, email, password)
        track('sign_up', { method: 'email' })
        // Profile updates don't re-fire the auth listener, so pick up the name here
        storeAccount(created)
        setUser(created)
      },
      resetPassword: async (email) => {
        const firebase = await loadFirebase()
        await firebase.resetPassword(email)
      },
      signOut: async () => {
        await Promise.race([
          progressStore.flush(),
          new Promise((resolve) => setTimeout(resolve, SIGN_OUT_SAVE_TIMEOUT)),
        ])
        const firebase = await loadFirebase()
        await firebase.signOut()
      },
    }),
    [user],
  )

  return (
    <AuthContext.Provider value={value}>
      {children}
      <LoginDialog open={dialogOpen} onClose={() => setDialogOpen(false)} />
    </AuthContext.Provider>
  )
}

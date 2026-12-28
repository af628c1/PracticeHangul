// The bare Firebase app, apart from firebase.ts so analytics doesn't pull in sign-in.
import { initializeApp } from 'firebase/app'
import { firebaseConfig } from './firebaseConfig'

if (!firebaseConfig) throw new Error('Firebase is not configured')

export const app = initializeApp(firebaseConfig)

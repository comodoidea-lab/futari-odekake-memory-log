import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { onAuthStateChanged, signInAnonymously, type User } from 'firebase/auth'
import { doc, onSnapshot } from 'firebase/firestore'
import { auth, db, isFirebaseConfigured } from '../lib/firebase'
import type { UserProfile } from '../types'

interface AuthState {
  user: User | null
  profile: UserProfile | null
  loading: boolean
}

const AuthContext = createContext<AuthState>({
  user: null,
  profile: null,
  loading: true,
})

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [authReady, setAuthReady] = useState(false)
  const [profileReady, setProfileReady] = useState(false)

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setAuthReady(true)
      setProfileReady(true)
      return
    }
    const unsub = onAuthStateChanged(auth(), (u) => {
      setUser(u)
      setAuthReady(true)
      if (!u) {
        signInAnonymously(auth()).catch(console.error)
      }
    })
    return unsub
  }, [])

  useEffect(() => {
    if (!user) {
      setProfile(null)
      setProfileReady(false)
      return
    }
    const unsub = onSnapshot(doc(db(), 'users', user.uid), (snap) => {
      setProfile(
        snap.exists()
          ? (snap.data() as UserProfile)
          : { pairId: null, displayName: '' },
      )
      setProfileReady(true)
    })
    return unsub
  }, [user])

  const loading = !authReady || (user !== null && !profileReady)

  return (
    <AuthContext.Provider value={{ user, profile, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}

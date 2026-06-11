import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import {
  arrayUnion,
  doc,
  getDoc,
  onSnapshot,
  runTransaction,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore'
import { db } from '../lib/firebase'
import { useAuth } from './AuthContext'
import type { Pair } from '../types'

interface PairState {
  pair: Pair | null
  loading: boolean
  createPair: (displayName: string) => Promise<void>
  joinPair: (code: string, displayName: string) => Promise<void>
  partnerName: string | null
  myName: string | null
}

const PairContext = createContext<PairState | null>(null)

// 紛らわしい文字 (0/O, 1/I/L) を除いた招待コード用文字
const CODE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'

function generateCode(length = 6): string {
  const values = crypto.getRandomValues(new Uint32Array(length))
  return Array.from(values, (v) => CODE_CHARS[v % CODE_CHARS.length]).join('')
}

export function PairProvider({ children }: { children: ReactNode }) {
  const { user, profile } = useAuth()
  const [pair, setPair] = useState<Pair | null>(null)
  const [loading, setLoading] = useState(false)

  const pairId = profile?.pairId ?? null

  useEffect(() => {
    if (!pairId) {
      setPair(null)
      return
    }
    setLoading(true)
    const unsub = onSnapshot(doc(db(), 'pairs', pairId), (snap) => {
      setPair(snap.exists() ? ({ id: snap.id, ...snap.data() } as Pair) : null)
      setLoading(false)
    })
    return unsub
  }, [pairId])

  async function createPair(displayName: string) {
    if (!user) throw new Error('未ログインです')
    const code = generateCode()
    const pairRef = doc(db(), 'pairs', crypto.randomUUID().slice(0, 20))
    await setDoc(pairRef, {
      inviteCode: code,
      members: [user.uid],
      names: { [user.uid]: displayName },
      createdAt: serverTimestamp(),
    })
    await setDoc(doc(db(), 'inviteCodes', code), { pairId: pairRef.id })
    await setDoc(doc(db(), 'users', user.uid), {
      pairId: pairRef.id,
      displayName,
    })
  }

  async function joinPair(code: string, displayName: string) {
    if (!user) throw new Error('未ログインです')
    const normalized = code.trim().toUpperCase()
    const codeSnap = await getDoc(doc(db(), 'inviteCodes', normalized))
    if (!codeSnap.exists()) {
      throw new Error('招待コードが見つかりません。')
    }
    const targetPairId = codeSnap.data().pairId as string

    await runTransaction(db(), async (tx) => {
      const pairRef = doc(db(), 'pairs', targetPairId)
      tx.update(pairRef, {
        members: arrayUnion(user.uid),
        [`names.${user.uid}`]: displayName,
      })
      tx.set(doc(db(), 'users', user.uid), {
        pairId: targetPairId,
        displayName,
      })
    })
  }

  const myName = user && pair ? (pair.names[user.uid] ?? null) : null
  const partnerUid = user && pair ? pair.members.find((m) => m !== user.uid) : null
  const partnerName = partnerUid ? (pair?.names[partnerUid] ?? null) : null

  return (
    <PairContext.Provider
      value={{ pair, loading, createPair, joinPair, partnerName, myName }}
    >
      {children}
    </PairContext.Provider>
  )
}

export function usePair() {
  const ctx = useContext(PairContext)
  if (!ctx) throw new Error('usePair must be used within PairProvider')
  return ctx
}

import { useEffect, useMemo, useState } from 'react'
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  type DocumentData,
  type OrderByDirection,
} from 'firebase/firestore'
import { db } from '../lib/firebase'
import { usePair } from '../context/PairContext'

/**
 * pairs/{pairId}/{name} サブコレクションをリアルタイム購読する共通フック。
 */
export function usePairCollection<T extends { id: string }>(
  name: string,
  orderField = 'createdAt',
  direction: OrderByDirection = 'desc',
) {
  const { pair } = usePair()
  const pairId = pair?.id ?? null
  const [items, setItems] = useState<T[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!pairId) {
      setItems([])
      setLoading(false)
      return
    }
    setLoading(true)
    const q = query(
      collection(db(), 'pairs', pairId, name),
      orderBy(orderField, direction),
    )
    const unsub = onSnapshot(q, (snap) => {
      setItems(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as T))
      setLoading(false)
    })
    return unsub
  }, [pairId, name, orderField, direction])

  const api = useMemo(() => {
    if (!pairId) return null
    const col = () => collection(db(), 'pairs', pairId, name)
    return {
      add: (data: DocumentData) =>
        addDoc(col(), { ...data, createdAt: serverTimestamp() }),
      set: (id: string, data: DocumentData) =>
        setDoc(doc(db(), 'pairs', pairId, name, id), data, { merge: true }),
      update: (id: string, data: DocumentData) =>
        updateDoc(doc(db(), 'pairs', pairId, name, id), data),
      remove: (id: string) => deleteDoc(doc(db(), 'pairs', pairId, name, id)),
    }
  }, [pairId, name])

  return { items, loading, api }
}

import { arrayRemove, arrayUnion, serverTimestamp } from 'firebase/firestore'
import { usePairCollection } from './usePairCollection'
import type { CollectionChallenge } from '../types'

export function useCollections() {
  const { items, loading, api } = usePairCollection<CollectionChallenge>(
    'collections',
    'startedAt',
  )

  const getChallenge = (presetId: string) =>
    items.find((c) => c.id === presetId) ?? null

  const toggleItem = async (presetId: string, itemId: string) => {
    if (!api) return
    const existing = getChallenge(presetId)
    if (!existing) {
      await api.set(presetId, {
        checkedIds: [itemId],
        startedAt: serverTimestamp(),
      })
      return
    }
    const checked = existing.checkedIds.includes(itemId)
    await api.update(presetId, {
      checkedIds: checked ? arrayRemove(itemId) : arrayUnion(itemId),
    })
  }

  return { challenges: items, loading, getChallenge, toggleItem }
}

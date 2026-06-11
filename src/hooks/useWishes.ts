import { useAuth } from '../context/AuthContext'
import { usePairCollection } from './usePairCollection'
import type { Wish, WishCategory } from '../types'

export interface WishInput {
  title: string
  note: string
  category: WishCategory
  tags: string[]
  photo: string | null
}

export function useWishes() {
  const { user } = useAuth()
  const { items, loading, api } = usePairCollection<Wish>('wishes')

  return {
    wishes: items,
    loading,
    addWish: (input: WishInput) =>
      api?.add({ ...input, done: false, createdBy: user?.uid ?? '' }),
    toggleDone: (wish: Wish) => api?.update(wish.id, { done: !wish.done }),
    removeWish: (id: string) => api?.remove(id),
  }
}

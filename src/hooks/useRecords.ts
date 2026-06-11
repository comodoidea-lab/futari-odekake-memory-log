import { useAuth } from '../context/AuthContext'
import { usePairCollection } from './usePairCollection'
import type { OutingRecord, StampColor } from '../types'

export interface RecordInput {
  title: string
  date: string
  area: string
  memo: string
  tags: string[]
  photos: string[]
  stamp: string
  stampColor: StampColor
}

export function useRecords() {
  const { user } = useAuth()
  const { items, loading, api } = usePairCollection<OutingRecord>(
    'records',
    'date',
    'desc',
  )

  return {
    records: items,
    loading,
    addRecord: (input: RecordInput) =>
      api?.add({ ...input, createdBy: user?.uid ?? '' }),
    removeRecord: (id: string) => api?.remove(id),
  }
}

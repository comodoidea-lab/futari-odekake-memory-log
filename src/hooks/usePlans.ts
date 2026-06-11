import { usePairCollection } from './usePairCollection'
import type { TripPlan } from '../types'

export type PlanInput = Omit<TripPlan, 'id' | 'createdAt'>

export function usePlans() {
  const { items, loading, api } = usePairCollection<TripPlan>('plans')

  return {
    plans: items,
    loading,
    savePlan: (input: PlanInput) => api?.add(input),
    removePlan: (id: string) => api?.remove(id),
  }
}

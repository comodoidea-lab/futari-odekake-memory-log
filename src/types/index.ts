import type { Timestamp } from 'firebase/firestore'

export type WishCategory =
  | 'gourmet'
  | 'scenery'
  | 'hotspring'
  | 'stay'
  | 'activity'
  | 'other'

export const WISH_CATEGORIES: { id: WishCategory; label: string }[] = [
  { id: 'gourmet', label: 'グルメ' },
  { id: 'scenery', label: '絶景' },
  { id: 'hotspring', label: '温泉' },
  { id: 'stay', label: '宿泊' },
  { id: 'activity', label: '体験' },
  { id: 'other', label: 'その他' },
]

export interface Wish {
  id: string
  title: string
  note: string
  category: WishCategory
  tags: string[]
  photo: string | null // 圧縮済み data URL
  done: boolean
  createdBy: string
  createdAt: Timestamp | null
}

export type StampColor = 'coral' | 'sage' | 'amber'

export interface OutingRecord {
  id: string
  title: string
  date: string // YYYY-MM-DD
  area: string
  memo: string
  tags: string[]
  photos: string[] // 圧縮済み data URL（最大3枚）
  stamp: string // Material Symbols アイコン名
  stampColor: StampColor
  createdBy: string
  createdAt: Timestamp | null
}

export interface CollectionChallenge {
  id: string // プリセットID
  checkedIds: string[]
  startedAt: Timestamp | null
}

export interface CollectionPreset {
  id: string
  name: string
  description: string
  category: string
  icon: string
  color: StampColor
  items: { id: string; name: string; area?: string }[]
  /** items が全件登録でない場合の母数（例: 道の駅 1230 駅） */
  totalOverride?: number
}

export interface PlanStop {
  time: string
  title: string
  description: string
  tag?: string
}

export interface TripPlan {
  id: string
  destination: string
  date: string
  pace: string
  vibes: string[]
  tripType: 'day' | 'overnight'
  stops: PlanStop[]
  summary: string
  createdAt: Timestamp | null
}

export interface Pair {
  id: string
  inviteCode: string
  members: string[]
  names: Record<string, string> // uid -> 表示名
  createdAt: Timestamp | null
}

export interface UserProfile {
  pairId: string | null
  displayName: string
}

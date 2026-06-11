import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AppLayout } from '../components/layout/AppLayout'
import { Chip, EmptyState, Icon, Tag } from '../components/ui'
import { WishFormModal } from '../components/wish/WishFormModal'
import { useWishes } from '../hooks/useWishes'
import { WISH_CATEGORIES, type Wish, type WishCategory } from '../types'

function WishCard({
  wish,
  onToggle,
  onRemove,
}: {
  wish: Wish
  onToggle: () => void
  onRemove: () => void
}) {
  return (
    <div
      className={`animate-fade-in-up overflow-hidden rounded-3xl border border-surface-variant bg-surface-container-lowest shadow-soft transition-opacity ${
        wish.done ? 'opacity-60' : ''
      }`}
    >
      <div className="relative h-44">
        {wish.photo ? (
          <img src={wish.photo} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary-fixed via-surface-container to-secondary-fixed">
            <Icon
              name="landscape"
              className="text-[48px] text-on-surface-variant/30"
            />
          </div>
        )}
        <button
          onClick={onToggle}
          aria-label={wish.done ? '行きたいに戻す' : '行った！'}
          className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full shadow-md transition-colors ${
            wish.done
              ? 'bg-secondary text-on-secondary'
              : 'bg-white/90 text-primary-container'
          }`}
        >
          <Icon name={wish.done ? 'check' : 'favorite'} filled />
        </button>
        {wish.done && (
          <span className="absolute left-3 top-3 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-on-secondary">
            行った！
          </span>
        )}
      </div>
      <div className="flex flex-col gap-2 p-4">
        <div className="flex flex-wrap gap-1.5">
          <Tag
            label={
              WISH_CATEGORIES.find((c) => c.id === wish.category)?.label ??
              wish.category
            }
          />
          {wish.tags.slice(0, 2).map((t) => (
            <Tag key={t} label={t} />
          ))}
        </div>
        <h4 className="font-display text-lg font-semibold text-on-surface">
          {wish.title}
        </h4>
        {wish.note && (
          <p className="text-sm leading-relaxed text-on-surface-variant">
            {wish.note}
          </p>
        )}
        <button
          onClick={onRemove}
          className="self-end text-xs text-on-surface-variant/70 underline hover:text-error"
        >
          削除
        </button>
      </div>
    </div>
  )
}

export function WishlistPage() {
  const { wishes, loading, addWish, toggleDone, removeWish } = useWishes()
  const [searchParams, setSearchParams] = useSearchParams()
  const [modalOpen, setModalOpen] = useState(searchParams.get('new') === '1')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<WishCategory | 'all'>('all')

  const filtered = useMemo(() => {
    return wishes.filter((w) => {
      if (category !== 'all' && w.category !== category) return false
      if (search) {
        const q = search.toLowerCase()
        return (
          w.title.toLowerCase().includes(q) ||
          w.note.toLowerCase().includes(q) ||
          w.tags.some((t) => t.toLowerCase().includes(q))
        )
      }
      return true
    })
  }, [wishes, category, search])

  function closeModal() {
    setModalOpen(false)
    if (searchParams.has('new')) setSearchParams({}, { replace: true })
  }

  return (
    <AppLayout title="Wishリスト">
      <div className="flex flex-col gap-5">
        <div className="hidden md:block">
          <h2 className="font-display text-2xl font-bold text-primary">
            Our Wishlist
          </h2>
          <p className="text-on-surface-variant">
            ふたりで行ってみたい場所を集めよう。
          </p>
        </div>

        {/* 検索 */}
        <div className="relative">
          <Icon
            name="search"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="行きたい場所を探す…"
            className="w-full rounded-full border border-outline-variant/50 bg-surface-container-low py-3 pl-12 pr-4 text-on-surface placeholder:text-on-surface-variant/50 focus:border-primary-container focus:outline-none"
          />
        </div>

        {/* カテゴリチップ */}
        <div className="hide-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
          <Chip
            label="すべて"
            active={category === 'all'}
            onClick={() => setCategory('all')}
          />
          {WISH_CATEGORIES.map((c) => (
            <Chip
              key={c.id}
              label={c.label}
              active={category === c.id}
              onClick={() => setCategory(c.id)}
            />
          ))}
        </div>

        {/* 一覧 */}
        {!loading && filtered.length === 0 ? (
          <EmptyState
            icon="favorite"
            title="まだWishがありません"
            description="右下の＋ボタンから、ふたりで行きたい場所を追加しましょう。"
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((w) => (
              <WishCard
                key={w.id}
                wish={w}
                onToggle={() => toggleDone(w)}
                onRemove={() => {
                  if (confirm(`「${w.title}」を削除しますか？`)) removeWish(w.id)
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* FAB */}
      <button
        onClick={() => setModalOpen(true)}
        aria-label="Wishを追加"
        className="fixed bottom-24 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-container text-on-primary shadow-soft-sm transition-transform duration-200 hover:scale-105 active:scale-95 md:bottom-10 md:right-10"
      >
        <Icon name="add" className="text-[28px]" />
      </button>

      <WishFormModal open={modalOpen} onClose={closeModal} onSubmit={addWish} />
    </AppLayout>
  )
}

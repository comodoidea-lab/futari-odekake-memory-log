import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppLayout } from '../components/layout/AppLayout'
import { Card, Icon, Tag } from '../components/ui'
import { WishFormModal } from '../components/wish/WishFormModal'
import { usePair } from '../context/PairContext'
import { useWishes } from '../hooks/useWishes'
import { useRecords } from '../hooks/useRecords'
import { useCollections } from '../hooks/useCollections'
import { WISH_CATEGORIES } from '../types'

export function HomePage() {
  const navigate = useNavigate()
  const { myName, partnerName } = usePair()
  const { wishes, addWish } = useWishes()
  const { records } = useRecords()
  const { challenges } = useCollections()
  const [wishModalOpen, setWishModalOpen] = useState(false)

  const stampCount = challenges.reduce(
    (sum, c) => sum + c.checkedIds.length,
    0,
  )

  // 未達成のWishから「次のおでかけ候補」を1件提案
  const suggestion = useMemo(() => {
    const candidates = wishes.filter((w) => !w.done)
    return candidates.length > 0
      ? candidates[Math.floor(Math.random() * candidates.length)]
      : null
    // wishes の件数が変わった時だけ引き直す
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wishes.length])

  const names = [myName, partnerName].filter(Boolean).join(' & ')

  return (
    <AppLayout title="ふたり日和">
      <div className="flex flex-col gap-8">
        {/* Welcome Hero */}
        <section className="relative flex min-h-[240px] flex-col justify-end overflow-hidden rounded-3xl bg-gradient-to-br from-primary-fixed via-surface-container to-secondary-fixed p-6 shadow-soft md:min-h-[280px]">
          <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-tertiary-fixed/50 blur-2xl" />
          <div className="absolute right-12 top-10 h-16 w-16 rounded-full bg-tertiary-fixed-dim/60 blur-sm" />
          <div className="relative z-10">
            <p className="mb-1 text-sm text-on-surface-variant">
              Welcome back to your shared journey,
            </p>
            <h2 className="mb-2 font-display text-3xl font-bold text-on-surface md:text-4xl">
              {names || 'ふたり'}
            </h2>
            <p className="text-on-surface-variant">
              今日も、やさしい時間を過ごそう。
            </p>
          </div>
        </section>

        {/* Quick Actions & Stats */}
        <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <button
            onClick={() => setWishModalOpen(true)}
            className="flex h-32 flex-col items-center justify-center gap-2 rounded-2xl bg-primary-container text-on-primary shadow-soft-sm transition-transform duration-200 hover:scale-[0.97]"
          >
            <Icon name="add_circle" filled className="text-[32px]" />
            <span className="text-sm font-medium">Wishを追加</span>
          </button>
          <button
            onClick={() => navigate('/records?new=1')}
            className="flex h-32 flex-col items-center justify-center gap-2 rounded-2xl border border-outline-variant/30 bg-surface-container-highest text-on-surface transition-transform duration-200 hover:scale-[0.97]"
          >
            <Icon name="edit_calendar" className="text-[32px] text-secondary" />
            <span className="text-sm font-medium">おでかけを記録</span>
          </button>
          <Card className="flex h-32 flex-col justify-center p-4">
            <span className="mb-1 text-xs text-on-surface-variant">
              おでかけ回数
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-3xl font-bold text-primary">
                {records.length}
              </span>
              <Icon
                name="flight_takeoff"
                filled
                className="text-sm text-primary-container"
              />
            </div>
          </Card>
          <Card className="relative h-32 overflow-hidden p-4">
            <div className="relative z-10 flex h-full flex-col justify-center">
              <span className="mb-1 text-xs text-on-surface-variant">
                集めたスタンプ
              </span>
              <span className="font-display text-3xl font-bold text-tertiary">
                {stampCount}
              </span>
            </div>
            <div className="absolute -bottom-4 -right-4 flex h-20 w-20 rotate-12 items-center justify-center rounded-full border-[3px] border-tertiary/20 opacity-50">
              <Icon
                name="local_post_office"
                filled
                className="text-[40px] text-tertiary/20"
              />
            </div>
          </Card>
        </section>

        {/* Next Adventure */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-on-surface">
              <Icon
                name="auto_awesome"
                filled
                className="text-primary-container"
              />
              次のおでかけ候補
            </h3>
            {suggestion && (
              <span className="rounded-full bg-secondary/10 px-3 py-1 text-sm font-medium text-secondary">
                Wishリストから
              </span>
            )}
          </div>

          {suggestion ? (
            <div
              className="group relative h-[280px] cursor-pointer overflow-hidden rounded-[32px]"
              onClick={() => navigate('/wishlist')}
            >
              {suggestion.photo ? (
                <img
                  src={suggestion.photo}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-secondary-fixed via-surface-container to-primary-fixed" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="glass-card absolute inset-x-4 bottom-4 rounded-2xl border border-white/20 p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="mb-1 font-display text-xl font-semibold text-on-surface">
                      {suggestion.title}
                    </h4>
                    <p className="flex items-center gap-1 text-sm text-on-surface-variant">
                      <Icon name="location_on" className="text-[16px]" />
                      {WISH_CATEGORIES.find(
                        (c) => c.id === suggestion.category,
                      )?.label ?? ''}
                      {suggestion.note && ` • ${suggestion.note.slice(0, 24)}`}
                    </p>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary shadow-lg">
                    <Icon name="favorite" filled />
                  </div>
                </div>
                {suggestion.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {suggestion.tags.slice(0, 3).map((t) => (
                      <Tag key={t} label={t} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <Card className="flex flex-col items-center gap-3 p-8 text-center">
              <Icon
                name="explore"
                className="text-[40px] text-on-surface-variant/50"
              />
              <p className="text-on-surface-variant">
                Wishリストに行きたい場所を追加すると、
                <br />
                ここに候補が表示されます。
              </p>
            </Card>
          )}
        </section>

        {/* Recent Memory */}
        {records.length > 0 && (
          <section className="flex flex-col gap-3">
            <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-on-surface">
              <Icon name="menu_book" className="text-secondary" />
              最近の思い出
            </h3>
            <Card
              className="flex cursor-pointer items-center gap-4 p-4 transition-transform duration-200 hover:scale-[0.99]"
              onClick={() => navigate('/records')}
            >
              {records[0].photos[0] ? (
                <img
                  src={records[0].photos[0]}
                  alt=""
                  className="h-20 w-20 rounded-2xl object-cover"
                />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-surface-container">
                  <Icon name="photo" className="text-on-surface-variant/50" />
                </div>
              )}
              <div className="min-w-0">
                <p className="text-xs text-on-surface-variant">
                  {records[0].date}
                </p>
                <p className="truncate font-display font-semibold text-on-surface">
                  {records[0].title}
                </p>
                <p className="flex items-center gap-1 text-sm text-primary">
                  記録を見る
                  <Icon name="arrow_forward" className="text-[16px]" />
                </p>
              </div>
            </Card>
          </section>
        )}
      </div>

      <WishFormModal
        open={wishModalOpen}
        onClose={() => setWishModalOpen(false)}
        onSubmit={addWish}
      />
    </AppLayout>
  )
}

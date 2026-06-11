import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AppLayout } from '../components/layout/AppLayout'
import { EmptyState, Icon, Tag } from '../components/ui'
import { RecordFormModal } from '../components/record/RecordFormModal'
import { StampBadge } from '../components/record/StampBadge'
import { useRecords } from '../hooks/useRecords'
import type { OutingRecord } from '../types'

function formatDateParts(date: string): { month: string; day: string } {
  const [, m, d] = date.split('-')
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ]
  return { month: months[Number(m) - 1] ?? m, day: d }
}

function RecentMemoryCard({ record }: { record: OutingRecord }) {
  return (
    <div className="w-64 shrink-0 overflow-hidden rounded-3xl border border-surface-variant bg-surface-container-lowest shadow-soft">
      <div className="relative h-40 bg-primary-fixed">
        {record.photos[0] ? (
          <img
            src={record.photos[0]}
            alt=""
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <Icon
              name="photo_library"
              className="text-[40px] text-primary/30"
            />
          </div>
        )}
        {record.tags[0] && (
          <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-tertiary-fixed px-3 py-1 text-xs font-medium text-on-tertiary-container">
            <Icon name="sell" className="text-[14px]" />
            {record.tags[0]}
          </span>
        )}
      </div>
      <div className="p-4">
        <p className="text-xs text-on-surface-variant">{record.date}</p>
        <p className="truncate font-display font-semibold text-on-surface">
          {record.title}
        </p>
      </div>
    </div>
  )
}

function RecordRow({
  record,
  onRemove,
}: {
  record: OutingRecord
  onRemove: () => void
}) {
  const [expanded, setExpanded] = useState(false)
  const { month, day } = formatDateParts(record.date)
  return (
    <div className="flex gap-4">
      {/* 日付スタンプ */}
      <div className="flex flex-col items-center gap-1">
        <StampBadge icon={record.stamp} color={record.stampColor} size={48} />
        <span className="text-xs font-semibold text-on-surface-variant">
          {month}
        </span>
        <span className="font-display text-lg font-bold leading-none text-on-surface">
          {day}
        </span>
      </div>

      {/* カード */}
      <div
        className="mb-2 flex-1 cursor-pointer rounded-3xl border border-surface-variant bg-surface-container-lowest p-4 shadow-soft transition-transform duration-200 active:scale-[0.99]"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex gap-4">
          {record.photos[0] && (
            <img
              src={record.photos[0]}
              alt=""
              className="h-20 w-20 shrink-0 rounded-2xl object-cover"
            />
          )}
          <div className="min-w-0 flex-1">
            <h4 className="truncate font-display text-lg font-semibold text-on-surface">
              {record.title}
            </h4>
            {record.area && (
              <p className="text-sm text-primary-container">{record.area}</p>
            )}
            <div className="mt-2 flex flex-wrap gap-1.5">
              {record.tags.map((t) => (
                <Tag key={t} label={t} />
              ))}
            </div>
          </div>
        </div>

        {expanded && (
          <div className="animate-fade-in-up mt-4 border-t border-outline-variant/30 pt-4">
            {record.memo ? (
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-on-surface-variant">
                {record.memo}
              </p>
            ) : (
              <p className="text-sm text-on-surface-variant/60">メモはありません。</p>
            )}
            {record.photos.length > 1 && (
              <div className="mt-3 flex gap-2">
                {record.photos.slice(1).map((p, i) => (
                  <img
                    key={i}
                    src={p}
                    alt=""
                    className="h-24 w-24 rounded-xl object-cover"
                  />
                ))}
              </div>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation()
                onRemove()
              }}
              className="mt-3 text-xs text-on-surface-variant/70 underline hover:text-error"
            >
              この記録を削除
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export function RecordsPage() {
  const { records, loading, addRecord, removeRecord } = useRecords()
  const [searchParams, setSearchParams] = useSearchParams()
  const [modalOpen, setModalOpen] = useState(searchParams.get('new') === '1')

  function closeModal() {
    setModalOpen(false)
    if (searchParams.has('new')) setSearchParams({}, { replace: true })
  }

  const recent = records.slice(0, 5)

  return (
    <AppLayout title="おでかけの記録">
      <div className="flex flex-col gap-6">
        <div className="hidden md:block">
          <h2 className="font-display text-2xl font-bold text-primary">
            Our Journey
          </h2>
          <p className="text-on-surface-variant">
            ふたりで過ごした、たいせつな時間。
          </p>
        </div>

        {!loading && records.length === 0 ? (
          <EmptyState
            icon="map"
            title="まだ記録がありません"
            description="はじめてのおでかけを記録してみましょう。スタンプと写真で思い出が残せます。"
          />
        ) : (
          <>
            {/* 最近の思い出（横スクロール） */}
            <section>
              <h3 className="mb-3 font-display text-lg font-semibold text-on-surface">
                最近の思い出
              </h3>
              <div className="hide-scrollbar -mx-5 flex gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0">
                {recent.map((r) => (
                  <RecentMemoryCard key={r.id} record={r} />
                ))}
              </div>
            </section>

            {/* タイムライン */}
            <section>
              <h3 className="mb-3 font-display text-lg font-semibold text-on-surface">
                すべての記録
              </h3>
              <div className="flex flex-col gap-3">
                {records.map((r) => (
                  <RecordRow
                    key={r.id}
                    record={r}
                    onRemove={() => {
                      if (confirm(`「${r.title}」を削除しますか？`))
                        removeRecord(r.id)
                    }}
                  />
                ))}
              </div>
            </section>
          </>
        )}
      </div>

      {/* FAB */}
      <button
        onClick={() => setModalOpen(true)}
        aria-label="おでかけを記録"
        className="fixed bottom-24 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-container text-on-primary shadow-soft-sm transition-transform duration-200 hover:scale-105 active:scale-95 md:bottom-10 md:right-10"
      >
        <Icon name="add" className="text-[28px]" />
      </button>

      <RecordFormModal
        open={modalOpen}
        onClose={closeModal}
        onSubmit={addRecord}
      />
    </AppLayout>
  )
}

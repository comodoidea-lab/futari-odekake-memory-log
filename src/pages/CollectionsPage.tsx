import { useMemo, useState } from 'react'
import { AppLayout } from '../components/layout/AppLayout'
import { Icon, Modal, ProgressBar, inputClass } from '../components/ui'
import { useCollections } from '../hooks/useCollections'
import { COLLECTION_PRESETS } from '../data/collections'
import type { CollectionPreset } from '../types'

const COLOR_STYLES = {
  coral: {
    iconBg: 'bg-primary-fixed',
    iconText: 'text-primary',
    label: 'text-primary',
  },
  sage: {
    iconBg: 'bg-secondary-fixed',
    iconText: 'text-secondary',
    label: 'text-secondary',
  },
  amber: {
    iconBg: 'bg-tertiary-fixed',
    iconText: 'text-tertiary',
    label: 'text-primary',
  },
} as const

function CollectionDetailModal({
  preset,
  checkedIds,
  onToggle,
  onClose,
}: {
  preset: CollectionPreset
  checkedIds: string[]
  onToggle: (itemId: string) => void
  onClose: () => void
}) {
  const [search, setSearch] = useState('')
  const filtered = useMemo(
    () =>
      preset.items.filter(
        (i) =>
          i.name.includes(search) || (i.area ?? '').includes(search),
      ),
    [preset, search],
  )

  return (
    <Modal open onClose={onClose} title={preset.name}>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between rounded-2xl bg-surface-container-low p-4">
          <span className="text-sm text-on-surface-variant">達成状況</span>
          <span className={`font-display text-lg font-bold ${COLOR_STYLES[preset.color].label}`}>
            {checkedIds.length} / {preset.totalOverride ?? preset.items.length}
            {preset.totalOverride ? '+' : ''}
          </span>
        </div>
        <input
          className={inputClass}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="名前・都道府県で検索…"
        />
        <ul className="flex max-h-[50dvh] flex-col gap-1 overflow-y-auto">
          {filtered.map((item) => {
            const checked = checkedIds.includes(item.id)
            return (
              <li key={item.id}>
                <button
                  onClick={() => onToggle(item.id)}
                  className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition-colors ${
                    checked
                      ? 'bg-secondary-container/60'
                      : 'hover:bg-surface-container'
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                      checked
                        ? 'border-secondary bg-secondary text-on-secondary'
                        : 'border-outline-variant'
                    }`}
                  >
                    {checked && <Icon name="check" className="text-[16px]" />}
                  </span>
                  <span className="flex-1">
                    <span
                      className={`block font-medium ${checked ? 'text-on-secondary-container' : 'text-on-surface'}`}
                    >
                      {item.name}
                    </span>
                    {item.area && (
                      <span className="block text-xs text-on-surface-variant">
                        {item.area}
                      </span>
                    )}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </Modal>
  )
}

export function CollectionsPage() {
  const { getChallenge, toggleItem } = useCollections()
  const [openPresetId, setOpenPresetId] = useState<string | null>(null)
  const openPreset = COLLECTION_PRESETS.find((p) => p.id === openPresetId)

  return (
    <AppLayout title="コレクション">
      <div className="flex flex-col gap-6">
        <div className="text-center md:text-left">
          <h2 className="font-display text-3xl font-bold text-on-surface">
            My Collections
          </h2>
          <p className="mt-1 text-on-surface-variant">
            ふたりの思い出を集めよう
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {COLLECTION_PRESETS.map((preset) => {
            const challenge = getChallenge(preset.id)
            const count = challenge?.checkedIds.length ?? 0
            const total = preset.totalOverride ?? preset.items.length
            const style = COLOR_STYLES[preset.color]
            return (
              <button
                key={preset.id}
                onClick={() => setOpenPresetId(preset.id)}
                className="animate-fade-in-up rounded-3xl border border-surface-variant bg-surface-container-lowest p-6 text-left shadow-soft transition-transform duration-200 hover:scale-[0.99] active:scale-[0.98]"
              >
                <div className="mb-4 flex items-start justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full ${style.iconBg}`}
                  >
                    <Icon name={preset.icon} filled className={style.iconText} />
                  </div>
                  <span className="rounded-full bg-surface-container px-3 py-1 text-xs font-medium text-on-surface-variant">
                    {preset.category}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-on-surface">
                  {preset.name}
                </h3>
                <p className="mb-4 mt-1 text-sm text-on-surface-variant">
                  {preset.description}
                </p>
                <div className="mb-2 flex items-center justify-between text-sm font-medium">
                  <span className={style.label}>進捗</span>
                  <span className={style.label}>
                    {count} / {total}
                    {preset.totalOverride ? '+' : ''}
                  </span>
                </div>
                <ProgressBar value={count} max={total} color={preset.color} />
              </button>
            )
          })}
        </div>
      </div>

      {openPreset && (
        <CollectionDetailModal
          preset={openPreset}
          checkedIds={getChallenge(openPreset.id)?.checkedIds ?? []}
          onToggle={(itemId) => toggleItem(openPreset.id, itemId)}
          onClose={() => setOpenPresetId(null)}
        />
      )}
    </AppLayout>
  )
}

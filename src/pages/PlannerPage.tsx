import { useState } from 'react'
import { AppLayout } from '../components/layout/AppLayout'
import { Button, Card, Field, Icon, Tag, inputClass } from '../components/ui'
import {
  generatePlan,
  getGeminiApiKey,
  setGeminiApiKey,
  type GeneratedPlan,
} from '../lib/gemini'
import { usePlans } from '../hooks/usePlans'
import { useWishes, type WishInput } from '../hooks/useWishes'
import type { PlanStop, TripPlan, WishCategory } from '../types'

const VIBES = ['カフェ', '自然', '写真映え', '買い物', 'のんびり', 'アクティブ']
const PACES = ['ゆったり', 'ふつう', 'よくばり']

function vibeToCategory(vibes: string[]): WishCategory {
  if (vibes.some((v) => v.includes('温泉'))) return 'hotspring'
  if (vibes.some((v) => v.includes('カフェ') || v.includes('グルメ'))) return 'gourmet'
  if (vibes.some((v) => v.includes('自然') || v.includes('写真') || v.includes('絶景')))
    return 'scenery'
  if (vibes.some((v) => v.includes('宿') || v.includes('泊'))) return 'stay'
  return 'activity'
}

function stopTagToCategory(tag?: string): WishCategory | null {
  if (!tag) return null
  const t = tag.replace(/^#/, '').toLowerCase()
  if (t.includes('cafe') || t.includes('カフェ') || t.includes('グルメ')) return 'gourmet'
  if (t.includes('nature') || t.includes('自然') || t.includes('photo')) return 'scenery'
  if (t.includes('温泉') || t.includes('onsen')) return 'hotspring'
  if (t.includes('shop') || t.includes('買い物')) return 'activity'
  return null
}

/** 保存したプランから Wish 入力データを生成する */
function buildWishInputsFromPlan(plan: TripPlan): WishInput[] {
  const baseCategory = vibeToCategory(plan.vibes)
  const wishes: WishInput[] = [
    {
      title: plan.destination,
      note: [plan.summary, plan.date ? `予定日: ${plan.date}` : '']
        .filter(Boolean)
        .join('\n'),
      category: baseCategory,
      tags: [...plan.vibes],
      photo: null,
    },
  ]

  const seen = new Set([plan.destination])
  for (const stop of plan.stops) {
    if (seen.has(stop.title)) continue
    seen.add(stop.title)
    const tag = stop.tag?.replace(/^#/, '')
    wishes.push({
      title: stop.title,
      note: stop.description,
      category: stopTagToCategory(stop.tag) ?? baseCategory,
      tags: tag ? [tag] : [],
      photo: null,
    })
  }
  return wishes
}

function ApiKeySection() {
  const [key, setKey] = useState(getGeminiApiKey())
  const [editing, setEditing] = useState(!getGeminiApiKey())
  const [saved, setSaved] = useState(false)

  if (!editing) {
    return (
      <div className="flex items-center justify-between rounded-2xl border border-secondary/30 bg-secondary-container/40 px-4 py-3">
        <p className="flex items-center gap-2 text-sm text-on-secondary-container">
          <Icon name="key" className="text-[18px]" />
          Gemini APIキー設定済み
        </p>
        <button
          onClick={() => setEditing(true)}
          className="text-sm font-medium text-secondary underline"
        >
          変更
        </button>
      </div>
    )
  }

  return (
    <Card className="flex flex-col gap-3 p-5">
      <Field label="Gemini APIキー">
        <input
          type="password"
          className={inputClass}
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="AIza..."
          autoComplete="off"
        />
      </Field>
      <p className="text-xs leading-5 text-on-surface-variant">
        <a
          href="https://aistudio.google.com/apikey"
          target="_blank"
          rel="noreferrer"
          className="text-primary underline"
        >
          Google AI Studio
        </a>
        で無料で取得できます。キーはこの端末（ブラウザ）にのみ保存されます。
      </p>
      <Button
        variant="secondary"
        disabled={!key.trim()}
        onClick={() => {
          setGeminiApiKey(key.trim())
          setEditing(false)
          setSaved(true)
        }}
      >
        {saved ? '保存しました' : 'キーを保存'}
      </Button>
    </Card>
  )
}

function Timeline({ stops }: { stops: PlanStop[] }) {
  return (
    <div className="flex flex-col">
      {stops.map((stop, i) => (
        <div key={i} className="relative flex gap-4 pb-6 last:pb-0">
          {/* line */}
          {i < stops.length - 1 && (
            <span className="absolute left-[7px] top-5 h-full w-0.5 bg-outline-variant/50" />
          )}
          <span
            className={`mt-1.5 h-4 w-4 shrink-0 rounded-full border-[3px] ${
              i % 2 === 0
                ? 'border-primary-container bg-primary-fixed'
                : 'border-secondary bg-secondary-fixed'
            }`}
          />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-primary">{stop.time}</p>
            <p className="font-display font-semibold text-on-surface">
              {stop.title}
            </p>
            <p className="text-sm leading-relaxed text-on-surface-variant">
              {stop.description}
            </p>
            {stop.tag && (
              <div className="mt-1.5">
                <Tag label={stop.tag} />
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export function PlannerPage() {
  const { plans, savePlan, removePlan } = usePlans()
  const { wishes, addWish } = useWishes()
  const [addedToWishlist, setAddedToWishlist] = useState<Set<string>>(new Set())
  const [addingPlanId, setAddingPlanId] = useState<string | null>(null)

  const [tripType, setTripType] = useState<'day' | 'overnight'>('day')
  const [destination, setDestination] = useState('')
  const [date, setDate] = useState('')
  const [pace, setPace] = useState(PACES[0])
  const [vibes, setVibes] = useState<string[]>([])
  const [generating, setGenerating] = useState(false)
  const [error, setError] = useState('')
  const [draft, setDraft] = useState<GeneratedPlan | null>(null)
  const [draftSaved, setDraftSaved] = useState(false)

  async function handleGenerate() {
    if (!destination.trim()) return
    setGenerating(true)
    setError('')
    setDraftSaved(false)
    try {
      const plan = await generatePlan({
        destination: destination.trim(),
        date,
        pace,
        vibes,
        tripType,
        wishHints: wishes
          .filter((w) => !w.done)
          .slice(0, 10)
          .map((w) => w.title),
      })
      setDraft(plan)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'プラン生成に失敗しました。')
    } finally {
      setGenerating(false)
    }
  }

  async function handleSaveDraft() {
    if (!draft) return
    await savePlan({
      destination: destination.trim(),
      date,
      pace,
      vibes,
      tripType,
      stops: draft.stops,
      summary: draft.summary,
    })
    setDraftSaved(true)
  }

  async function handleAddPlanToWishlist(plan: TripPlan) {
    setAddingPlanId(plan.id)
    try {
      const inputs = buildWishInputsFromPlan(plan)
      for (const input of inputs) {
        await addWish(input)
      }
      setAddedToWishlist((prev) => new Set(prev).add(plan.id))
    } finally {
      setAddingPlanId(null)
    }
  }

  return (
    <AppLayout title="AIプランナー">
      <div className="mx-auto flex max-w-2xl flex-col gap-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-on-surface">
            Craft Your Perfect Day
          </h2>
          <p className="mt-1 text-on-surface-variant">
            AIにふたりのペースに合ったプランを提案してもらいましょう。
          </p>
        </div>

        <ApiKeySection />

        {/* プラン条件フォーム */}
        <Card className="flex flex-col gap-4 p-5">
          <div className="grid grid-cols-2 gap-3">
            {(
              [
                { id: 'day', icon: 'wb_sunny', label: '日帰り' },
                { id: 'overnight', icon: 'bed', label: 'お泊まり' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                onClick={() => setTripType(t.id)}
                className={`flex h-28 flex-col items-center justify-center gap-2 rounded-2xl transition-all duration-200 ${
                  tripType === t.id
                    ? 'bg-primary-fixed text-on-primary-container ring-2 ring-primary-container'
                    : 'bg-surface-container text-on-surface-variant'
                }`}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-container-lowest">
                  <Icon name={t.icon} className="text-primary-container" />
                </span>
                <span className="text-sm font-medium">{t.label}</span>
              </button>
            ))}
          </div>

          <Field label="どこへ行く？">
            <input
              className={inputClass}
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="例: 鎌倉"
            />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="日付">
              <input
                type="date"
                className={inputClass}
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </Field>
            <Field label="ペース">
              <select
                className={inputClass}
                value={pace}
                onChange={(e) => setPace(e.target.value)}
              >
                {PACES.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </Field>
          </div>

          <Field label="雰囲気（複数選択可）">
            <div className="flex flex-wrap gap-2">
              {VIBES.map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() =>
                    setVibes((prev) =>
                      prev.includes(v)
                        ? prev.filter((x) => x !== v)
                        : [...prev, v],
                    )
                  }
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                    vibes.includes(v)
                      ? 'bg-secondary-container text-on-secondary-container'
                      : 'border border-outline-variant/50 bg-surface-container-lowest text-on-surface-variant'
                  }`}
                >
                  #{v}
                </button>
              ))}
            </div>
          </Field>

          {error && (
            <p className="rounded-xl bg-error-container px-4 py-3 text-sm text-on-error-container">
              {error}
            </p>
          )}

          <Button
            onClick={handleGenerate}
            disabled={!destination.trim() || generating}
          >
            <Icon name="auto_awesome" filled className="text-[20px]" />
            {generating ? 'プランを考え中…' : 'AIでプランを生成'}
          </Button>
        </Card>

        {/* 生成されたドラフト */}
        {draft && (
          <section className="animate-fade-in-up flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-semibold text-on-surface">
                ドラフト
              </h3>
              <span className="rounded-full bg-primary-fixed px-3 py-1 text-sm font-medium text-on-primary-container">
                AI Suggested
              </span>
            </div>
            <Card className="p-5">
              <p className="mb-5 rounded-2xl bg-surface-container-low p-4 text-sm leading-relaxed text-on-surface-variant">
                {draft.summary}
              </p>
              <Timeline stops={draft.stops} />
              <div className="mt-5 grid grid-cols-2 gap-3">
                <Button variant="tonal" onClick={handleGenerate} disabled={generating}>
                  <Icon name="refresh" className="text-[20px]" />
                  作り直す
                </Button>
                <Button onClick={handleSaveDraft} disabled={draftSaved}>
                  <Icon name="bookmark" className="text-[20px]" />
                  {draftSaved ? '保存済み' : '保存する'}
                </Button>
              </div>
            </Card>
          </section>
        )}

        {/* 保存済みプラン */}
        {plans.length > 0 && (
          <section className="flex flex-col gap-3">
            <div>
              <h3 className="font-display text-xl font-semibold text-on-surface">
                保存したプラン
              </h3>
              <p className="mt-1 text-sm text-on-surface-variant">
                気になるプランをWishリストに登録できます。
              </p>
            </div>
            {plans.map((plan) => (
              <SavedPlanCard
                key={plan.id}
                plan={plan}
                addedToWishlist={addedToWishlist.has(plan.id)}
                adding={addingPlanId === plan.id}
                onAddToWishlist={() => handleAddPlanToWishlist(plan)}
                onRemove={() => {
                  if (confirm(`「${plan.destination}」のプランを削除しますか？`))
                    removePlan(plan.id)
                }}
              />
            ))}
          </section>
        )}
      </div>
    </AppLayout>
  )
}

function SavedPlanCard({
  plan,
  addedToWishlist,
  adding,
  onAddToWishlist,
  onRemove,
}: {
  plan: TripPlan
  addedToWishlist: boolean
  adding: boolean
  onAddToWishlist: () => void
  onRemove: () => void
}) {
  const [open, setOpen] = useState(false)
  const { destination, date, summary, stops } = plan
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-3">
        <button
          className="min-w-0 flex-1 text-left"
          onClick={() => setOpen(!open)}
        >
          <p className="font-display text-lg font-semibold text-on-surface">
            {destination}
          </p>
          <p className="text-sm text-on-surface-variant">
            {date || '日付未定'} ・ {stops.length}スポット
          </p>
        </button>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            disabled={adding || addedToWishlist}
            onClick={(e) => {
              e.stopPropagation()
              onAddToWishlist()
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-[0.98] disabled:opacity-60 ${
              addedToWishlist
                ? 'bg-secondary-container text-on-secondary-container'
                : 'bg-primary-container text-on-primary shadow-soft-sm hover:brightness-105'
            }`}
          >
            <Icon name={addedToWishlist ? 'check' : 'favorite'} filled={!addedToWishlist} className="text-[16px]" />
            {adding ? '追加中…' : addedToWishlist ? 'Wishに追加済み' : 'Wishリストに追加'}
          </button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="rounded-full p-1 text-on-surface-variant hover:bg-surface-container"
            aria-label={open ? '閉じる' : '詳細を開く'}
          >
            <Icon
              name={open ? 'expand_less' : 'expand_more'}
              className="text-on-surface-variant"
            />
          </button>
        </div>
      </div>
      {open && (
        <div className="animate-fade-in-up mt-4 border-t border-outline-variant/30 pt-4">
          <p className="mb-4 text-sm leading-relaxed text-on-surface-variant">
            {summary}
          </p>
          <Timeline stops={stops} />
          {!addedToWishlist && (
            <Button
              variant="secondary"
              className="mt-4 w-full"
              disabled={adding}
              onClick={onAddToWishlist}
            >
              <Icon name="favorite" filled className="text-[20px]" />
              {adding ? 'Wishリストに追加中…' : 'このプランをWishリストに追加'}
            </Button>
          )}
          <button
            onClick={onRemove}
            className="mt-4 text-xs text-on-surface-variant/70 underline hover:text-error"
          >
            このプランを削除
          </button>
        </div>
      )}
    </Card>
  )
}

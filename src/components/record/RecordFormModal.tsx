import { useState } from 'react'
import { Button, Field, Icon, Modal, inputClass } from '../ui'
import { StampBadge, STAMP_ICONS } from './StampBadge'
import { compressImage } from '../../lib/image'
import type { StampColor } from '../../types'
import type { RecordInput } from '../../hooks/useRecords'

const STAMP_COLORS: StampColor[] = ['coral', 'sage', 'amber']

function today(): string {
  return new Date().toISOString().slice(0, 10)
}

export function RecordFormModal({
  open,
  onClose,
  onSubmit,
}: {
  open: boolean
  onClose: () => void
  onSubmit: (input: RecordInput) => Promise<unknown> | undefined
}) {
  const [title, setTitle] = useState('')
  const [date, setDate] = useState(today())
  const [area, setArea] = useState('')
  const [memo, setMemo] = useState('')
  const [tags, setTags] = useState('')
  const [photos, setPhotos] = useState<string[]>([])
  const [stamp, setStamp] = useState(STAMP_ICONS[0])
  const [stampColor, setStampColor] = useState<StampColor>('coral')
  const [saving, setSaving] = useState(false)

  async function handlePhoto(file: File | undefined) {
    if (!file || photos.length >= 3) return
    const compressed = await compressImage(file, 700)
    setPhotos((p) => [...p, compressed])
  }

  async function handleSubmit() {
    if (!title.trim()) return
    setSaving(true)
    try {
      await onSubmit({
        title: title.trim(),
        date,
        area: area.trim(),
        memo: memo.trim(),
        tags: tags
          .split(/[,、\s]+/)
          .map((t) => t.replace(/^#/, '').trim())
          .filter(Boolean),
        photos,
        stamp,
        stampColor,
      })
      setTitle('')
      setArea('')
      setMemo('')
      setTags('')
      setPhotos([])
      setDate(today())
      onClose()
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="おでかけを記録">
      <div className="flex flex-col gap-4">
        <Field label="タイトル">
          <input
            className={inputClass}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="例: 湘南の海辺をドライブ"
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
          <Field label="エリア">
            <input
              className={inputClass}
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="例: 神奈川県"
            />
          </Field>
        </div>
        <Field label="スタンプ">
          <div className="hide-scrollbar flex gap-2 overflow-x-auto py-1">
            {STAMP_ICONS.map((icon) => (
              <button
                key={icon}
                type="button"
                onClick={() => setStamp(icon)}
                className={`rounded-full transition-transform ${
                  stamp === icon ? 'scale-110 ring-2 ring-primary-container' : 'opacity-60'
                }`}
              >
                <StampBadge icon={icon} color={stampColor} size={48} />
              </button>
            ))}
          </div>
          <div className="mt-2 flex gap-2">
            {STAMP_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setStampColor(c)}
                aria-label={c}
                className={`h-7 w-7 rounded-full border-2 transition-transform ${
                  stampColor === c ? 'scale-110 border-on-surface' : 'border-transparent'
                } ${
                  c === 'coral'
                    ? 'bg-primary-container'
                    : c === 'sage'
                      ? 'bg-secondary-container'
                      : 'bg-tertiary-container'
                }`}
              />
            ))}
          </div>
        </Field>
        <Field label="メモ">
          <textarea
            className={`${inputClass} min-h-24 resize-none`}
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="ふたりの思い出を残しましょう。"
          />
        </Field>
        <Field label="タグ（スペース区切り）">
          <input
            className={inputClass}
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="例: ドライブ 海"
          />
        </Field>
        <Field label={`写真（${photos.length}/3）`}>
          <div className="flex items-center gap-3">
            {photos.map((p, i) => (
              <div key={i} className="relative">
                <img
                  src={p}
                  alt=""
                  className="h-20 w-20 rounded-2xl object-cover"
                />
                <button
                  type="button"
                  onClick={() => setPhotos(photos.filter((_, j) => j !== i))}
                  className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-inverse-surface text-inverse-on-surface"
                  aria-label="写真を削除"
                >
                  <Icon name="close" className="text-[14px]" />
                </button>
              </div>
            ))}
            {photos.length < 3 && (
              <label className="flex h-20 w-20 cursor-pointer items-center justify-center rounded-2xl border border-dashed border-outline-variant bg-surface-container-low text-on-surface-variant">
                <Icon name="add_photo_alternate" />
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    handlePhoto(e.target.files?.[0])
                    e.target.value = ''
                  }}
                />
              </label>
            )}
          </div>
        </Field>
        <Button onClick={handleSubmit} disabled={!title.trim() || saving}>
          {saving ? '保存中…' : '記録を保存'}
        </Button>
      </div>
    </Modal>
  )
}

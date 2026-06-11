import { useState } from 'react'
import { Button, Field, Icon, Modal, inputClass } from '../ui'
import { compressImage } from '../../lib/image'
import { WISH_CATEGORIES, type WishCategory } from '../../types'
import type { WishInput } from '../../hooks/useWishes'

export function WishFormModal({
  open,
  onClose,
  onSubmit,
}: {
  open: boolean
  onClose: () => void
  onSubmit: (input: WishInput) => Promise<unknown> | undefined
}) {
  const [title, setTitle] = useState('')
  const [note, setNote] = useState('')
  const [category, setCategory] = useState<WishCategory>('gourmet')
  const [tags, setTags] = useState('')
  const [photo, setPhoto] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  async function handlePhoto(file: File | undefined) {
    if (!file) return
    setPhoto(await compressImage(file))
  }

  async function handleSubmit() {
    if (!title.trim()) return
    setSaving(true)
    try {
      await onSubmit({
        title: title.trim(),
        note: note.trim(),
        category,
        tags: tags
          .split(/[,、\s]+/)
          .map((t) => t.replace(/^#/, '').trim())
          .filter(Boolean),
        photo,
      })
      setTitle('')
      setNote('')
      setTags('')
      setPhoto(null)
      onClose()
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="行きたい場所を追加">
      <div className="flex flex-col gap-4">
        <Field label="場所・タイトル">
          <input
            className={inputClass}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="例: 箱根の隠れ家温泉"
          />
        </Field>
        <Field label="カテゴリ">
          <div className="flex flex-wrap gap-2">
            {WISH_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  category === c.id
                    ? 'bg-primary-container text-on-primary'
                    : 'border border-outline-variant/50 bg-surface-container-lowest text-on-surface-variant'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </Field>
        <Field label="メモ">
          <textarea
            className={`${inputClass} min-h-20 resize-none`}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="例: 秋の紅葉を見ながらゆっくり過ごしたい。"
          />
        </Field>
        <Field label="タグ（スペース区切り）">
          <input
            className={inputClass}
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="例: 温泉 紅葉"
          />
        </Field>
        <Field label="写真（任意）">
          <div className="flex items-center gap-3">
            <label className="flex h-20 w-20 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-dashed border-outline-variant bg-surface-container-low text-on-surface-variant">
              {photo ? (
                <img src={photo} alt="" className="h-full w-full object-cover" />
              ) : (
                <Icon name="add_photo_alternate" />
              )}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handlePhoto(e.target.files?.[0])}
              />
            </label>
            {photo && (
              <button
                type="button"
                onClick={() => setPhoto(null)}
                className="text-sm text-on-surface-variant underline"
              >
                削除
              </button>
            )}
          </div>
        </Field>
        <Button onClick={handleSubmit} disabled={!title.trim() || saving}>
          {saving ? '保存中…' : 'Wishリストに追加'}
        </Button>
      </div>
    </Modal>
  )
}

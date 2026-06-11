import { useState } from 'react'
import { AppLayout } from '../components/layout/AppLayout'
import { Button, Card, Field, Icon, inputClass } from '../components/ui'
import { usePair } from '../context/PairContext'
import { getGeminiApiKey, setGeminiApiKey } from '../lib/gemini'

export function SettingsPage() {
  const { pair, myName, partnerName } = usePair()
  const [copied, setCopied] = useState(false)
  const [geminiKey, setGeminiKey] = useState(getGeminiApiKey())
  const [keySaved, setKeySaved] = useState(false)

  async function copyCode() {
    if (!pair) return
    await navigator.clipboard.writeText(pair.inviteCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <AppLayout title="設定">
      <div className="mx-auto flex max-w-2xl flex-col gap-6">
        <h2 className="hidden font-display text-2xl font-bold text-primary md:block">
          設定
        </h2>

        {/* ペア情報 */}
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-on-surface">
            <Icon name="favorite" filled className="text-primary-container" />
            ふたりのペア
          </h3>
          <div className="mb-5 flex items-center gap-4">
            <div className="flex items-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-fixed font-display text-lg font-bold text-on-primary-container">
                {myName?.slice(0, 1) ?? '?'}
              </div>
              <div className="-ml-3 flex h-12 w-12 items-center justify-center rounded-full bg-secondary-fixed font-display text-lg font-bold text-on-secondary-container">
                {partnerName?.slice(0, 1) ?? '+'}
              </div>
            </div>
            <div>
              <p className="font-medium text-on-surface">
                {myName ?? '—'}
                {partnerName ? ` & ${partnerName}` : ''}
              </p>
              <p className="text-sm text-on-surface-variant">
                {partnerName
                  ? 'ふたりでデータを共有中'
                  : 'パートナーの参加を待っています'}
              </p>
            </div>
          </div>

          {!partnerName && pair && (
            <div className="rounded-2xl bg-surface-container-low p-4">
              <p className="mb-2 text-sm text-on-surface-variant">
                この招待コードをパートナーに伝えてください
              </p>
              <div className="flex items-center gap-3">
                <span className="font-display text-2xl font-bold tracking-[0.3em] text-primary">
                  {pair.inviteCode}
                </span>
                <Button variant="tonal" className="px-4 py-2" onClick={copyCode}>
                  <Icon
                    name={copied ? 'check' : 'content_copy'}
                    className="text-[18px]"
                  />
                  {copied ? 'コピーしました' : 'コピー'}
                </Button>
              </div>
            </div>
          )}
        </Card>

        {/* Gemini APIキー */}
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-on-surface">
            <Icon name="auto_awesome" filled className="text-tertiary-container" />
            Gemini API
          </h3>
          <div className="flex flex-col gap-3">
            <Field label="APIキー">
              <input
                type="password"
                className={inputClass}
                value={geminiKey}
                onChange={(e) => {
                  setGeminiKey(e.target.value)
                  setKeySaved(false)
                }}
                placeholder="AIza..."
                autoComplete="off"
              />
            </Field>
            <p className="text-xs leading-5 text-on-surface-variant">
              AIプランナーで使用します。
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
              className="self-start"
              onClick={() => {
                setGeminiApiKey(geminiKey.trim())
                setKeySaved(true)
              }}
            >
              {keySaved ? '保存しました' : '保存'}
            </Button>
          </div>
        </Card>

        {/* アプリ情報 */}
        <Card className="p-6">
          <h3 className="mb-2 font-display text-lg font-semibold text-on-surface">
            このアプリについて
          </h3>
          <p className="text-sm leading-6 text-on-surface-variant">
            ふたり日和 v0.1.0
            <br />
            ふたりのおでかけを、ひとつの記録に。ホーム画面に追加すると
            アプリとして使えます（PWA対応）。
          </p>
        </Card>
      </div>
    </AppLayout>
  )
}

import { useState } from 'react'
import { usePair } from '../context/PairContext'
import { Button, Field, Icon, inputClass } from '../components/ui'

type Mode = 'menu' | 'create' | 'join'

export function PairSetupPage() {
  const { createPair, joinPair } = usePair()
  const [mode, setMode] = useState<Mode>('menu')
  const [name, setName] = useState('')
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function handle(action: () => Promise<void>) {
    setBusy(true)
    setError('')
    try {
      await action()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'エラーが発生しました。')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <img src="/icons/icon.svg" alt="" className="h-20 w-20" />
          <h1 className="font-display text-3xl font-bold text-primary">
            ふたり日和
          </h1>
          <p className="text-on-surface-variant">
            ふたりのおでかけを、ひとつの記録に。
          </p>
        </div>

        <div className="rounded-3xl border border-surface-variant bg-surface-container-lowest p-6 shadow-soft">
          {mode === 'menu' && (
            <div className="flex flex-col gap-3">
              <Button onClick={() => setMode('create')}>
                <Icon name="favorite" filled className="text-[20px]" />
                新しくペアをつくる
              </Button>
              <Button variant="tonal" onClick={() => setMode('join')}>
                <Icon name="key" className="text-[20px]" />
                招待コードで参加する
              </Button>
            </div>
          )}

          {mode !== 'menu' && (
            <div className="flex flex-col gap-4">
              <Field label="あなたの名前（ニックネーム）">
                <input
                  className={inputClass}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="例: ゆい"
                  maxLength={12}
                />
              </Field>

              {mode === 'join' && (
                <Field label="招待コード">
                  <input
                    className={`${inputClass} text-center font-display text-xl tracking-[0.3em] uppercase`}
                    value={code}
                    onChange={(e) => setCode(e.target.value.toUpperCase())}
                    placeholder="ABC123"
                    maxLength={6}
                  />
                </Field>
              )}

              {error && (
                <p className="rounded-xl bg-error-container px-4 py-3 text-sm text-on-error-container">
                  {error}
                </p>
              )}

              <Button
                disabled={
                  busy || !name.trim() || (mode === 'join' && code.length !== 6)
                }
                onClick={() =>
                  handle(() =>
                    mode === 'create'
                      ? createPair(name.trim())
                      : joinPair(code, name.trim()),
                  )
                }
              >
                {busy
                  ? '処理中…'
                  : mode === 'create'
                    ? 'ペアをつくる'
                    : '参加する'}
              </Button>
              <button
                className="text-sm text-on-surface-variant underline"
                onClick={() => {
                  setMode('menu')
                  setError('')
                }}
              >
                戻る
              </button>
            </div>
          )}
        </div>

        {mode === 'create' && (
          <p className="mt-4 text-center text-sm text-on-surface-variant">
            作成後に表示される招待コードをパートナーに伝えると、
            <br />
            ふたりでデータを共有できます。
          </p>
        )}
      </div>
    </div>
  )
}

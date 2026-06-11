import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { PairProvider, usePair } from './context/PairContext'
import { isFirebaseConfigured } from './lib/firebase'
import { HomePage } from './pages/HomePage'
import { WishlistPage } from './pages/WishlistPage'
import { RecordsPage } from './pages/RecordsPage'
import { CollectionsPage } from './pages/CollectionsPage'
import { PlannerPage } from './pages/PlannerPage'
import { SettingsPage } from './pages/SettingsPage'
import { PairSetupPage } from './pages/PairSetupPage'
import { Icon } from './components/ui'

function Splash() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4">
      <img src="/icons/icon.svg" alt="" className="h-20 w-20 animate-pulse" />
      <p className="font-display text-xl font-bold text-primary">ふたり日和</p>
    </div>
  )
}

function FirebaseSetupGuide() {
  return (
    <div className="flex min-h-dvh items-center justify-center p-6">
      <div className="w-full max-w-lg rounded-3xl border border-surface-variant bg-surface-container-lowest p-8 shadow-soft">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-fixed">
            <Icon name="cloud_off" className="text-primary" />
          </div>
          <h1 className="font-display text-xl font-bold text-on-surface">
            Firebaseの設定が必要です
          </h1>
        </div>
        <ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-on-surface-variant">
          <li>
            <a
              href="https://console.firebase.google.com/"
              target="_blank"
              rel="noreferrer"
              className="text-primary underline"
            >
              Firebaseコンソール
            </a>
            でプロジェクトを作成し、ウェブアプリを追加する
          </li>
          <li>Authentication で「匿名」サインインを有効にする</li>
          <li>Firestore Database を作成する</li>
          <li>
            プロジェクト直下の <code className="rounded bg-surface-container px-1">.env.example</code> を
            <code className="rounded bg-surface-container px-1">.env</code> にコピーして設定値を記入する
          </li>
          <li>開発サーバーを再起動する</li>
        </ol>
      </div>
    </div>
  )
}

function Gate() {
  const { user, loading } = useAuth()
  const { pair, loading: pairLoading } = usePair()

  if (loading || !user || pairLoading) return <Splash />
  if (!pair) return <PairSetupPage />

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/wishlist" element={<WishlistPage />} />
      <Route path="/records" element={<RecordsPage />} />
      <Route path="/collections" element={<CollectionsPage />} />
      <Route path="/planner" element={<PlannerPage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  if (!isFirebaseConfigured) return <FirebaseSetupGuide />
  return (
    <AuthProvider>
      <PairProvider>
        <Gate />
      </PairProvider>
    </AuthProvider>
  )
}

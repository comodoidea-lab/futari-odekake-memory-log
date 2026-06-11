import type { ReactNode } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Icon } from '../ui'
import { usePair } from '../../context/PairContext'

const NAV_ITEMS = [
  { to: '/', icon: 'home', label: 'ホーム' },
  { to: '/wishlist', icon: 'favorite', label: 'Wish' },
  { to: '/records', icon: 'map', label: '記録' },
  { to: '/collections', icon: 'auto_stories', label: '集める' },
  { to: '/planner', icon: 'auto_awesome', label: 'AI' },
]

const SIDEBAR_ITEMS = [
  { to: '/', icon: 'home', label: 'ホーム' },
  { to: '/wishlist', icon: 'favorite', label: 'Wishリスト' },
  { to: '/records', icon: 'menu_book', label: 'おでかけ記録' },
  { to: '/collections', icon: 'library_books', label: 'コレクション' },
  { to: '/planner', icon: 'auto_awesome', label: 'AIプランナー' },
]

function PairAvatars() {
  const { myName, partnerName } = usePair()
  const initial = (name: string | null, fallback: string) =>
    name ? name.slice(0, 1) : fallback
  return (
    <div className="flex items-center">
      <div className="flex h-8 w-8 items-center justify-center rounded-full border border-outline-variant bg-primary-fixed text-sm font-semibold text-on-primary-container">
        {initial(myName, '♡')}
      </div>
      <div className="-ml-3 flex h-8 w-8 items-center justify-center rounded-full border border-outline-variant bg-secondary-fixed text-sm font-semibold text-on-secondary-container">
        {initial(partnerName, '+')}
      </div>
    </div>
  )
}

function TopBar({ title }: { title: string }) {
  const navigate = useNavigate()
  return (
    <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between bg-surface/90 px-5 backdrop-blur-sm md:hidden">
      <PairAvatars />
      <h1 className="font-display text-xl font-bold tracking-tight text-primary">
        {title}
      </h1>
      <button
        onClick={() => navigate('/settings')}
        className="rounded-full p-2 text-on-surface-variant transition-transform duration-200 active:scale-95"
        aria-label="設定"
      >
        <Icon name="settings" />
      </button>
    </header>
  )
}

function BottomNav() {
  return (
    <nav className="pb-safe fixed bottom-0 left-0 z-50 flex w-full items-center justify-around rounded-t-2xl bg-surface-container px-2 py-2 shadow-nav md:hidden">
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center rounded-full px-4 py-1 transition-all duration-200 ${
              isActive
                ? 'bg-primary-container text-on-primary scale-95'
                : 'text-on-surface-variant'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <Icon name={item.icon} filled={isActive} className="mb-0.5" />
              <span className="text-[11px] font-medium">{item.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}

function Sidebar() {
  const navigate = useNavigate()
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-outline-variant/30 bg-surface-container-low md:flex">
      <div className="flex items-center gap-3 px-6 pt-8 pb-6">
        <img src="/icons/icon.svg" alt="" className="h-10 w-10 rounded-xl" />
        <div>
          <p className="font-display text-lg font-bold text-primary">ふたり日和</p>
          <p className="text-xs text-on-surface-variant">Planning our journey</p>
        </div>
      </div>
      <div className="px-4 pb-6">
        <button
          onClick={() => navigate('/records?new=1')}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-container px-4 py-3 text-sm font-semibold text-on-primary shadow-soft-sm transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
        >
          <Icon name="add" className="text-[20px]" />
          新しい思い出
        </button>
      </div>
      <nav className="flex flex-col gap-1 px-4">
        {SIDEBAR_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-secondary-container text-on-secondary-container'
                  : 'text-on-surface-variant hover:bg-surface-container'
              }`
            }
          >
            <Icon name={item.icon} className="text-[20px]" />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto border-t border-outline-variant/30 px-4 py-6">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
              isActive
                ? 'bg-secondary-container text-on-secondary-container'
                : 'text-on-surface-variant hover:bg-surface-container'
            }`
          }
        >
          <Icon name="settings" className="text-[20px]" />
          設定
        </NavLink>
      </div>
    </aside>
  )
}

export function AppLayout({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div className="min-h-dvh">
      <Sidebar />
      <div className="md:pl-60">
        <TopBar title={title} />
        <main className="mx-auto w-full max-w-[1200px] px-5 py-6 pb-28 md:px-12 md:py-10 md:pb-10">
          {children}
        </main>
      </div>
      <BottomNav />
    </div>
  )
}

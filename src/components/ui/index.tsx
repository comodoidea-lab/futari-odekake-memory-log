import type { ButtonHTMLAttributes, ReactNode } from 'react'

export function Icon({
  name,
  filled = false,
  className = '',
}: {
  name: string
  filled?: boolean
  className?: string
}) {
  return (
    <span
      className={`material-symbols-outlined select-none ${filled ? 'icon-filled' : ''} ${className}`}
      aria-hidden="true"
    >
      {name}
    </span>
  )
}

type ButtonVariant = 'primary' | 'secondary' | 'tonal' | 'ghost'

const buttonStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-primary-container text-on-primary shadow-soft-sm hover:brightness-105',
  secondary: 'bg-secondary-container text-on-secondary-container',
  tonal: 'bg-surface-container-high text-on-surface border border-outline-variant/40',
  ghost: 'text-on-surface-variant hover:bg-surface-container',
}

export function Button({
  variant = 'primary',
  className = '',
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
}) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none ${buttonStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export function Chip({
  label,
  active = false,
  onClick,
  color = 'coral',
}: {
  label: string
  active?: boolean
  onClick?: () => void
  color?: 'coral' | 'sage'
}) {
  const activeStyle =
    color === 'coral'
      ? 'bg-primary-container text-on-primary'
      : 'bg-secondary-container text-on-secondary-container'
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
        active
          ? activeStyle
          : 'bg-surface-container-lowest text-on-surface-variant border border-outline-variant/50 hover:bg-surface-container'
      }`}
    >
      {label}
    </button>
  )
}

export function Tag({ label }: { label: string }) {
  return (
    <span className="rounded-full bg-secondary/10 border border-secondary/20 px-3 py-1 text-xs text-secondary">
      {label.startsWith('#') ? label : `#${label}`}
    </span>
  )
}

export function Card({
  children,
  className = '',
  onClick,
}: {
  children: ReactNode
  className?: string
  onClick?: () => void
}) {
  return (
    <div
      onClick={onClick}
      className={`rounded-3xl bg-surface-container-lowest border border-surface-variant shadow-soft ${className}`}
    >
      {children}
    </div>
  )
}

export function ProgressBar({
  value,
  max,
  color = 'coral',
}: {
  value: number
  max: number
  color?: 'coral' | 'sage' | 'amber'
}) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0
  const barColor =
    color === 'sage'
      ? 'bg-secondary'
      : color === 'amber'
        ? 'bg-tertiary-container'
        : 'bg-primary-container'
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-surface-container-highest">
      <div
        className={`h-full rounded-full transition-all duration-500 ${barColor}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}

export function EmptyState({
  icon,
  title,
  description,
}: {
  icon: string
  title: string
  description?: string
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface-container">
        <Icon name={icon} className="text-[32px] text-on-surface-variant/60" />
      </div>
      <p className="font-display font-semibold text-on-surface">{title}</p>
      {description && (
        <p className="max-w-xs text-sm text-on-surface-variant">{description}</p>
      )}
    </div>
  )
}

export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}) {
  if (!open) return null
  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/40 md:items-center"
      onClick={onClose}
    >
      <div
        className="animate-fade-in-up max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-surface p-6 pb-safe md:rounded-3xl md:pb-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-xl font-semibold text-on-surface">
            {title}
          </h3>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container"
            aria-label="閉じる"
          >
            <Icon name="close" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export const inputClass =
  'w-full rounded-2xl border border-outline-variant bg-surface-container-low px-4 py-3 text-on-surface placeholder:text-on-surface-variant/50 focus:border-primary-container focus:outline-none focus:ring-2 focus:ring-primary-container/30 transition-colors'

export function Field({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-on-surface-variant">
        {label}
      </span>
      {children}
    </label>
  )
}

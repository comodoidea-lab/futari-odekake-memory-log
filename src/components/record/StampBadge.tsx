import { Icon } from '../ui'
import type { StampColor } from '../../types'

const COLOR_STYLES: Record<
  StampColor,
  { bg: string; text: string; ring: string }
> = {
  coral: { bg: 'bg-primary-fixed', text: 'text-primary', ring: '#9a4337' },
  sage: { bg: 'bg-secondary-fixed', text: 'text-secondary', ring: '#4a654f' },
  amber: { bg: 'bg-tertiary-fixed', text: 'text-tertiary', ring: '#745b00' },
}

/** 郵便スタンプ風のバッジ（ギザギザの縁取り） */
export function StampBadge({
  icon,
  color,
  size = 56,
  className = '',
}: {
  icon: string
  color: StampColor
  size?: number
  className?: string
}) {
  const style = COLOR_STYLES[color]
  return (
    <div
      className={`relative flex shrink-0 items-center justify-center rounded-full ${style.bg} ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <circle
          cx="50"
          cy="50"
          r="44"
          fill="none"
          stroke={style.ring}
          strokeOpacity="0.45"
          strokeWidth="5"
          strokeDasharray="2.5 7"
          strokeLinecap="round"
        />
      </svg>
      <Icon
        name={icon}
        filled
        className={`${style.text}`}
      />
    </div>
  )
}

export const STAMP_ICONS = [
  'restaurant',
  'local_cafe',
  'hot_tub',
  'landscape',
  'castle',
  'museum',
  'shopping_bag',
  'directions_car',
  'train',
  'beach_access',
  'park',
  'celebration',
  'photo_camera',
  'nightlife',
  'cake',
  'pets',
]

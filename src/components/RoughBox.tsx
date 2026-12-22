import type { PropsWithChildren } from 'react'

export function RoughBox({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return (
    <div className={'rough-box ' + className}>
      <svg className="rough-frame" viewBox="0 0 240 120" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="currentColor">
        <path d="M42 2 2 4l1 22m193 91 41-2-1-16" vectorEffect="non-scaling-stroke" />
        <path d="M37 3 3 5l1 20m192 90 40-1v-15" vectorEffect="non-scaling-stroke" opacity=".55" />
      </svg>
      {children}
    </div>
  )
}

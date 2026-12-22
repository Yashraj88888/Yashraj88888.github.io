import type { PropsWithChildren } from 'react'

export function PaperCanvas({ children }: PropsWithChildren) {
  return <div className="paper-canvas">{children}</div>
}

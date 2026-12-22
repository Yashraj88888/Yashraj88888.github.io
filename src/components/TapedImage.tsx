import type { PortfolioVisual } from '../data/portfolioData'
import { SketchArt } from './SketchArt'

function Tape({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" className={'tape ' + className} viewBox="0 0 94 32">
      <path d="M2 2 92 1l-2 5 3 3-2 5 2 4-3 4 3 8L1 31l2-6-2-4 2-4-2-5 3-4Z" fill="white" fillOpacity=".9" />
      <path d="M2 2 92 1l-2 5 3 3-2 5 2 4-3 4 3 8L1 31l2-6-2-4 2-4-2-5 3-4Z" fill="currentColor" fillOpacity=".18" stroke="currentColor" strokeOpacity=".56" />
      <path d="m8 11 8-7M5 21 23 5M5 27 29 5M12 28 38 4M24 26 47 4m-8 23L63 4m-8 23L79 4m-12 22L90 6M78 27l10-10" stroke="currentColor" strokeOpacity=".24" />
    </svg>
  )
}

export function TapedImage({ visual, assetBase = '' }: { visual: PortfolioVisual; assetBase?: string }) {
  return (
    <div className="photo-mount">
      {'image' in visual ? (
        <div
          className="photo-image"
          data-fit={visual.fit ?? 'cover'}
          data-treatment={visual.treatment}
        >
          <img src={assetBase + visual.image} alt={visual.alt} width={visual.width} height={visual.height} loading="lazy" decoding="async" />
        </div>
      ) : (
        <div className="photo-image photo-sketch" role="img" aria-label={visual.alt}>
          <SketchArt sketch={visual.sketch} />
        </div>
      )}
      <Tape className="tape-left" />
      <Tape className="tape-right" />
    </div>
  )
}

import type { Sketch } from '../data/portfolioData'

export function SketchArt({ sketch }: { sketch: Sketch }) {
  const art = {
    'spending-insights': (
      <>
        <path className="art-board" d="M51 23 164 21l3 146-115 2zM179 47l94 .5 1 42-95 2zM179 108l95-1 1 42-95 1z" />
        <path d="m63 48 90-1m-66-14 37-.4m-62 97 90-.7m-56 26 22-.1M69 119V61m17 58v-14m17 14V86m18 33V74m18 45V93" />
        <path className="art-accent" d="m71 102 15-18 16 8 18-22 17 10 13-18m-21 20 8-.2m-4 1v-5M169 77q12-18 20-10m-21 51q12 18 20 10m93-43 11-.1V74m-9 13 16-2m-6 34-.3 12h-8m5-13-11 2" />
        <path d="M281 61c0-13 24-13 24 .2M278 63l30-.4v19l-29-.3zM289 74l2 3m-83-13h49m-53 64 54-.1" />
        <circle cx="138" cy="79" r="6" className="art-accent" strokeDasharray="2 2" />
        <g className="art-labels"><text x="69" y="144">Spending on device</text><text x="202" y="77">Habit signals</text><text x="197" y="141">Regional patterns</text><text x="213" y="178">Model updates only</text></g>
      </>
    ),
    'freight-audit': (
      <>
        <path className="art-board" d="m25 28 170-2 1 138-171 1zm186 17 111 1-1 100-111-3z" />
        <path d="M41 52v72h137m-134-17h133m-133-18h133m-133-18h134" opacity=".55" />
        <path className="art-accent" d="m44 110 23-10 20 4 19-12 19 8 24-43 26 14M151 54l-1 49m-17-47 16 1" />
        <circle cx="149" cy="57" r="6" className="art-accent" strokeDasharray="2 2" />
        <path d="m224 133 3-47 29-15 25 5 20-13m-76 70 44-23 31 7 9-38m-53-8 13 39m12-34 19 41" strokeDasharray="4 3" />
        <path className="art-accent" d="M218 129q29-5 48-20t32 7m-31-6q-24-15-11-39" />
        <circle cx="266" cy="109" r="4" className="art-accent" /><circle cx="255" cy="72" r="4" /><circle cx="298" cy="116" r="4" />
        <g className="art-labels"><text x="43" y="45">Weekly freight cost</text><text x="87" y="147">Flag above baseline</text><text x="218" y="161">Route evidence</text></g>
      </>
    ),
    'market-forecast': (
      <>
        <path className="art-board" d="m23 30 142-3 2 133-142 3zm167 0 136-2-.5 134-136 1z" />
        <path d="m50 71 28 56 32-69 30 44-64 25 33-68m-59 11 60-12m28 44-22 34-40-9m.5.4 34 10" />
        <path className="art-accent" d="m50 71 89 31m-61 24 32-67m57 32 20-.3m-5-5 5 5-5 5" />
        <g className="art-nodes"><circle cx="50" cy="71" r="5" /><circle cx="77" cy="126" r="7" /><circle cx="110" cy="59" r="6" /><circle cx="139" cy="102" r="6" /><circle cx="113" cy="136" r="4" /></g>
        <path d="M206 57v75h106m-106-20h103m-103-19h103m-103-19h103" opacity=".48" />
        <path className="art-accent" d="m206 116 19-16 18 7 15-22 14 6m0 0 15-9 21-23" />
        <path className="art-accent" d="m271 91 15-5 23 7m-38-2 17-18 22-24" strokeDasharray="3 3" opacity=".56" />
        <g className="art-labels"><text x="41" y="151">GAT · sector links</text><text x="207" y="151">TFT · return forecasts</text></g>
      </>
    ),
    'fund-portfolio': (
      <>
        <path className="art-board" d="m40 38 110-4 7 113-109 6zm140-4 134 3-4 115-134-1z" />
        <path d="m57 70 72-4m-70 14 61-3m-59 12 67-4m-64 40 62-4m-64 13 50-3M193 120l101 2m-100-16h103l-1-44m-102 9v34" opacity=".65" />
        <path className="art-accent" d="m64 105 4 3 8-11m16 8 4 4 7-12m15 7 5 3 6-10m66.5 2 20-16 17 4 16-15 16 2 21-16m-9-.5 9 .5-1 8" />
        <path d="m200 132 15 1m7 0 10-.2m7 .1 13 .4m8-.1 29 .1m-95 10 105 1" opacity=".48" />
        <g className="art-labels"><text x="55" y="58">Learn mutual funds</text><text x="193" y="55">Virtual portfolio</text></g>
      </>
    ),
  }

  return (
    <svg viewBox="0 0 350 188" aria-hidden="true" className="sketch-art" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round">
      {art[sketch]}
    </svg>
  )
}

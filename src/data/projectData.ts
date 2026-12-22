import type { PortfolioVisual } from './portfolioData'

export interface Project {
  id: string
  title: string
  category: string
  year: number
  description: string
  stack: readonly string[]
  accent: 'rust' | 'blue' | 'sage' | 'ochre'
  note?: string
  visual?: PortfolioVisual
  detailVisual?: PortfolioVisual
  logo?: string
  links: readonly { label: string; href: string }[]
  approach?: string
  impact?: string
  metric?: string
}

export const githubProfile = 'https://github.com/Yashraj88888'
export const cashtrackApp = 'https://play.google.com/store/apps/details?id=tech.cashtrack.app'

export function projectAnchor(id: string) {
  return 'project-' + id.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')
}

const veloz = 'Veloz-High-Performance-Trading-Simulator'
const freight = 'Freight-Cost-Monitoring-and-Audit-System'
const sectorgraph = 'GAT_TFT-model-for-sector-correlation-in-Indian-Equity-Market'

export const featuredProjects: readonly Project[] = [
  {
    id: 'cashtrack',
    title: 'CashTrack',
    category: 'Personal finance',
    year: 2026,
    description: 'A smart personal finance app that automatically tracks and categorizes expenses. It brings together Splitwise-style group splitting, OCR bill scanning, and an AI chatbot. Chippy, our mascot, personalizes the experience and makes managing money fun.',
    approach: 'CashTrack combines automatic expense logging, receipt scanning, and shared expenses with short financial literacy lessons. Users can ask the AI chatbot about their spending in plain language.',
    impact: 'A classroom expense tracker grew into a published Android app. Presenting it at Microsoft Hyderabad, FinHack, and Hult Prize gave us opportunities to test and explain the product with users, judges, and mentors.',
    metric: '50+ users · Hult Prize India Nationals 2026 finalist',
    stack: ['Flutter', 'Firebase', 'Hive', 'Gemini API', 'Azure AI Services'],
    accent: 'blue',
    logo: 'images/logos/cashtrack.webp',
    visual: { image: 'images/cashtrack-project.webp', alt: 'CashTrack’s Chippy logo and wordmark on illustrated finance icons', width: 364, height: 681, treatment: 'cashtrack-cover' },
    links: [{ label: 'Google Play', href: cashtrackApp }, { label: 'Product site', href: 'https://www.cashtrack.tech/about' }],
  },
  {
    id: veloz,
    title: 'Veloz',
    category: 'Trading simulation',
    year: 2025,
    description: 'A low-latency digital-asset simulator that estimates slippage, fees, and market impact from streaming order books.',
    approach: 'Veloz combines a live WebSocket order book with the Almgren–Chriss execution model and regression-based market-impact estimates.',
    impact: 'The simulator lets you compare execution strategies under different liquidity conditions and see how the estimated cost changes before placing a trade.',
    stack: ['Python', 'WebSockets', 'scikit-learn', 'NumPy', 'Pandas'],
    accent: 'sage',
    visual: { image: 'images/veloz.webp', alt: 'Veloz high-performance digital asset trading simulator title graphic', width: 709, height: 404, fit: 'contain', treatment: 'light-print' },
    links: [{ label: 'GitHub', href: githubProfile + '/' + veloz }, { label: 'Docs', href: 'https://github.com/Yashraj88888/Veloz-High-Performance-Trading-Simulator/blob/main/Documentation/Veloz_Documentation.pdf' }],
  },
  {
    id: 'bsi-engine',
    title: 'BSI Engine',
    category: 'On-device learning',
    year: 2026,
    description: 'A Behavioral Spending Insights Engine prototype that analyzes spending habits, compares spending by region, and flags anomalies while keeping transaction data on the phone.',
    approach: 'The prototype combines behavioral patterns with regional spend breakdowns to generate personalized insights. With federated learning, the phone trains a lightweight model locally and shares only model updates for aggregation. Raw transactions stay on the device.',
    impact: 'The prototype explores how personalized spending prompts can work with less centralized collection of sensitive financial data.',
    stack: ['Python', 'PyTorch', 'Federated Learning', 'FastAPI', 'Flutter', 'Dart'],
    accent: 'ochre',
    visual: { sketch: 'spending-insights', alt: 'Sketch of a phone calculating spending patterns and sharing model updates only' },
    note: 'Private repository',
    links: [],
  },
  {
    id: freight,
    title: 'Freight Cost Monitoring System',
    category: 'Logistics · Grounded RAG',
    year: 2026,
    description: 'An audit assistant that flags unusual freight costs and uses operational notes to explain which spikes need review.',
    approach: 'It groups shipments into weekly routes, compares cost per tonne-kilometre with historical and peer baselines, and retrieves operational evidence before issuing a recommendation. The default engine runs offline with deterministic output.',
    impact: 'The FreightTiger case-study dataset covers 2,940 shipment invoices, 14 routes, and 728 route-weeks. The repository reports passing all eight evaluation scenarios.',
    metric: '2,940 invoices · 14 routes',
    stack: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'RAG'],
    accent: 'rust',
    visual: { sketch: 'freight-audit', alt: 'Sketch of a freight-cost spike and the associated route evidence' },
    links: [{ label: 'GitHub', href: githubProfile + '/' + freight }, { label: 'Evaluation report', href: githubProfile + '/' + freight + '/blob/main/eval_report.md' }],
  },
  {
    id: sectorgraph,
    title: 'SectorGraph (GAT–TFT)',
    category: 'Equity research',
    year: 2026,
    description: 'A GAT–TFT model that learns relationships between Indian equity sectors with graph attention and forecasts returns over multiple horizons with a Temporal Fusion Transformer.',
    approach: 'Graph Attention Networks model relationships between sectors, while a Temporal Fusion Transformer and LSTM encoders model changes over time. Walk-forward evaluation preserves the order in which market data would have been available.',
    impact: 'The research pipeline provides a testbed for exploring whether relationships across sectors can improve forecasts for Indian equities.',
    metric: '250+ Indian equities · 19 sectors',
    stack: ['Python', 'PyTorch', 'PyTorch Geometric', 'Temporal Fusion Transformer', 'Graph Attention Networks'],
    accent: 'rust',
    visual: { sketch: 'market-forecast', alt: 'Sketch of the GAT sector network feeding the TFT return forecast' },
    detailVisual: { image: 'images/sectorgraph.webp', alt: 'Portfolio comparison chart from the SectorGraph repository', width: 940, height: 336, fit: 'contain' },
    links: [{ label: 'GitHub', href: githubProfile + '/' + sectorgraph }],
  },
  {
    id: 'Wealth',
    title: 'Wealth',
    category: 'Financial literacy',
    year: 2024,
    description: 'A mutual-fund learning app with quizzes and a virtual portfolio driven by live fund prices.',
    approach: 'We paired short lessons with a simulated portfolio so first-time investors could see how fund prices move and practise allocating money before investing.',
    impact: 'Team WinHash won Best Hack for Financial Literacy at M# Manipal Hackathon, which drew 408 teams from 243 colleges.',
    metric: 'Best Hack · ₹10,000 prize',
    stack: ['Flutter', 'Dart'],
    accent: 'sage',
    visual: { sketch: 'fund-portfolio', alt: 'Sketch of a mutual fund lesson next to a virtual investment portfolio' },
    links: [{ label: 'GitHub', href: githubProfile + '/Wealth' }],
  },
]

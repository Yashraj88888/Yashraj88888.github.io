import { featuredProjects, githubProfile } from './projectData'
import type { Project } from './projectData'

const publicRepositories = [
  { id: 'Secure-RDV-Server', title: 'Secure Remote Desktop Server', year: 2026, category: 'Systems', stack: ['C', 'WebSockets'], description: 'A multithreaded C server for streaming remote desktop frames over TLS-protected WebSockets.', approach: 'The server includes session logging and a frame transport for desktop video.' },
  { id: 'VerseForge-Shakespeare-Style-Text-Generator', title: 'VerseForge', year: 2026, category: 'Generative AI', stack: ['Python', 'PyTorch', 'Recurrent Neural Networks'], description: 'A word-level language modelling study that generates Shakespeare-style text from a prompt.', approach: 'Four recurrent architectures learn from the same corpus and generate text at three sampling temperatures.', impact: 'A shared test set makes it possible to compare how the architectures affect perplexity, next-word accuracy, and runtime.', metric: '4 architectures · 253,599 corpus tokens' },
  { id: 'Eng-Hin_Translation_Evaluation', title: 'English–Hindi Translation Evaluation', year: 2026, category: 'NLP', stack: ['PyTorch', 'Jupyter Notebook', 'SentencePiece', 'Transformers'], description: 'A four-model comparison on English-to-Hindi translation.', approach: 'Compares a Transformer trained from scratch, fine-tuned mT5, and in-context LLaMA and Gemma on a subset of IIT Bombay’s parallel corpus.', impact: 'The evaluation tracks translation quality and inference latency, and includes tests for bias and cultural misrepresentation.' },
  { id: 'WEAR_kaggle', title: 'WEAR Kaggle', year: 2026, category: 'Data project', stack: [], description: 'Repository for the WEAR Kaggle work.' },
  { id: 'CT_OCR', title: 'CT OCR', year: 2026, category: 'Document processing', stack: ['Python', 'OCR'], description: 'An OCR experiment associated with CashTrack’s receipt-processing work.' },
  { id: 'CT_paddleocr', title: 'CT PaddleOCR', year: 2026, category: 'Document processing', stack: ['Python', 'PaddleOCR'], description: 'A companion repository exploring PaddleOCR for text extraction.' },
  { id: 'CascadeProjects', title: 'LinkLens', year: 2025, category: 'Web prototype', stack: ['TypeScript'], description: 'The public TypeScript repository for LinkLens.' },
  { id: 'Entrease-App-UI-UX-Prototype', title: 'Entrease', year: 2025, category: 'Product prototype', stack: ['UI/UX', 'Geolocation'], description: 'A geolocation-based attendance prototype for workplace check-ins.', approach: 'The prototype explores how routine attendance can be recorded with fewer manual steps.' },
  { id: 'WebScraper-for-NSE-BSE-Stocks', title: 'NSE/BSE Stock Scraper', year: 2025, category: 'Market data', stack: ['Python'], description: 'A Python utility that extracts equity names, prices, and percentage changes from Indian stock-market listings.' },
  { id: 'SNMP-Protocol-Wireshark-', title: 'SNMP in Wireshark', year: 2025, category: 'Networking lab', stack: ['Wireshark', 'SNMP'], description: 'A packet-tracing lab that follows network management messages sent by an SNMP agent.' },
  { id: 'DNS-and-RIP-Protocol', title: 'DNS and RIP Protocols', year: 2025, category: 'Networking lab', stack: ['Cisco Packet Tracer', 'DNS', 'RIP'], description: 'A simulation of name resolution and routing across servers, routers, and end devices.' },
  { id: '8-BIT_Breadboard-Computer', title: '8-bit Breadboard Computer', year: 2024, category: 'Digital hardware', stack: ['Breadboard', 'Digital circuits'], description: 'A hands-on build following Ben Eater’s breadboard computer to understand how a processor moves data.', approach: 'The repository documents the clock circuit, part of a build using discrete components on a breadboard.', visual: { image: 'images/breadboard.webp', alt: 'Astable clock circuit diagram', width: 760, height: 570, fit: 'contain' } },
  { id: 'Chess', title: 'Multiplayer Chess', year: 2024, category: 'Desktop application', stack: ['Java', 'AWT'], description: 'A multiplayer chess game built with Java and the AWT desktop toolkit.' },
  { id: 'Street-Ware-House', title: 'StreetWareHouse', year: 2024, category: 'Product research', stack: ['Market research'], description: 'A research workspace for a streetwear retail concept, covering consumer behaviour, competitor analysis, and market positioning.' },
] satisfies readonly Omit<Project, 'accent' | 'links'>[]

const pigments: Project['accent'][] = ['blue', 'sage', 'ochre', 'rust']

export const archiveProjects: readonly Project[] = [
  ...featuredProjects,
  ...publicRepositories.map((repo, index): Project => ({
    ...repo,
    accent: pigments[index % pigments.length],
    links: [{ label: 'GitHub', href: githubProfile + '/' + repo.id }],
  })),
]

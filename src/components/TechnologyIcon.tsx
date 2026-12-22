import { Atom, BrainCircuit, CircuitBoard, Cloud, Code2, Database, GitPullRequest, Image, Network, ScanLine, Sigma, Workflow } from 'lucide-react'
import {
  siC, siDart, siDocker, siFastapi, siFirebase, siFlask, siFlutter, siGit, siGnubash,
  siGooglegemini, siHuggingface, siJupyter, siLinux, siMysql, siNumpy, siPandas,
  siPython, siPytorch, siScikitlearn, siSupabase, siTensorflow, siTypescript,
} from 'simple-icons'

const logos: Record<string, string> = {
  Bash: siGnubash.path,
  C: siC.path,
  Dart: siDart.path,
  Docker: siDocker.path,
  FastAPI: siFastapi.path,
  Firebase: siFirebase.path,
  Flask: siFlask.path,
  Flutter: siFlutter.path,
  'Gemini API': siGooglegemini.path,
  Git: siGit.path,
  'Jupyter Notebook': siJupyter.path,
  Linux: siLinux.path,
  MySQL: siMysql.path,
  NumPy: siNumpy.path,
  Pandas: siPandas.path,
  Python: siPython.path,
  PyTorch: siPytorch.path,
  'PyTorch Geometric': siPytorch.path,
  'scikit-learn': siScikitlearn.path,
  Supabase: siSupabase.path,
  TensorFlow: siTensorflow.path,
  Transformers: siHuggingface.path,
  TypeScript: siTypescript.path,
}

const symbols: Record<string, typeof Code2> = {
  'Azure AI Foundry': Cloud,
  'Azure AI Services': Cloud,
  'Azure OpenAI': Cloud,
  Breadboard: CircuitBoard,
  'CI/CD': GitPullRequest,
  'Digital circuits': CircuitBoard,
  'Federated Learning': Network,
  'Graph Attention Networks': Network,
  Hive: Database,
  'Image processing': Image,
  'Logic gates': CircuitBoard,
  'Multi-agent orchestration': Workflow,
  'Multimodal learning': Atom,
  'Oracle SQL': Database,
  RAG: ScanLine,
  'Reinforcement learning': BrainCircuit,
  SQL: Database,
  'Statistical modelling': Sigma,
  'Temporal Fusion Transformer': BrainCircuit,
  WebSockets: Network,
}

export function TechnologyIcon({ name, size = 13 }: { name: string; size?: number }) {
  const path = logos[name]
  if (path) return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true"><path d={path} fill="currentColor" /></svg>
  const Icon = symbols[name] ?? Code2
  return <Icon size={size} aria-hidden="true" />
}

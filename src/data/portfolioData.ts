import { githubProfile } from './projectData'

export type Sketch = 'spending-insights' | 'freight-audit' | 'market-forecast' | 'fund-portfolio'

interface Link {
  label: string
  href: string
}

export type PortfolioVisual =
  | { image: string; alt: string; width: number; height: number; fit?: 'cover' | 'contain'; treatment?: 'light-print' | 'cashtrack-cover' }
  | { sketch: Sketch; alt: string }

interface Achievement {
  title: string
  date: string
  scope: string
  result: string
  description: string
  source?: Link
}

interface ClubRole {
  organization: string
  role: string
  description: string
  link: Link
  logo?: { image: string; alt: string; appearance?: 'on-dark' | 'banner' }
}

interface LearningRecord {
  title: string
  issuer: string
  distinction?: string
  link: Link
  logos: readonly string[]
}

interface PortfolioData {
  name: string
  tagline: string
  intro: readonly string[]
  portrait: string
  mobilePortrait: string
  email: string
  resume: string
  profiles: Record<'github' | 'linkedin' | 'researchgate', Link>
  leetcode: Link
  education: readonly { school: string; degree: string; years: string; cgpa: string }[]
  involvement: readonly ClubRole[]
  achievements: readonly Achievement[]
  certifications: readonly LearningRecord[]
  skills: readonly { label: string; items: readonly string[] }[]
  signOff: string
}

const linkedinAwards = 'https://in.linkedin.com/in/yashraj-sakunde#honors-and-awards'
const resume = 'https://drive.google.com/file/d/19m7RaXS6EWNgF6BbJlstaSu0dtXXv7Mh/view?usp=sharing'

export const portfolio: PortfolioData = {
  name: 'Yashraj Sakunde',
  tagline: 'Building things that make sense technically, commercially, and for the people who use them.',
  intro: [
    'I have worked across AI/ML, deep learning for financial markets, LLMs, multi-agent orchestration for client, built products used by real users, and authored research. What excites me most is building things end to end, from identifying a problem and designing the solution to engineering, deployment and market adoption. I enjoy understanding users, challenging assumptions, working with feedback and figuring out the business behind the technology.',
    'I like being involved in the entire process, not just the part that involves writing code.',
  ],
  portrait: 'images/portrait-900.webp',
  mobilePortrait: 'images/portrait-480.webp',
  email: 'yashrajsakunde@gmail.com',
  resume,
  profiles: {
    github: { label: 'GitHub', href: githubProfile },
    linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yashraj-sakunde/' },
    researchgate: { label: 'ResearchGate', href: 'https://www.researchgate.net/profile/Yashraj-Sakunde?ev=hdr_xprf' },
  },
  leetcode: { label: 'LeetCode', href: 'https://leetcode.com/u/YRS01/' },
  education: [
    { school: 'Manipal Institute of Technology', degree: 'B.Tech (Honours), Computer & Communication Engineering · Minor in Computational Intelligence', years: '2023–2027', cgpa: '8.56' },
  ],
  involvement: [
    {
      organization: 'loopMIT Hyperloop',
      role: 'Levitation & Propulsion Engineer',
      description: 'Worked in the levitation and propulsion subsystem of MIT Manipal’s student Hyperloop team, exploring electromagnetic levitation and contactless motion for a prototype pod.',
      link: { label: 'Team website', href: 'https://loopmit.in' },
      logo: { image: 'images/logos/loopmit.webp', alt: 'loopMIT', appearance: 'on-dark' },
    },
    {
      organization: 'ChipMIT',
      role: 'Founding Member & Treasurer',
      description: 'Part of the founding team behind MIT Manipal’s student-led club for chip design, microelectronics, and VLSI.',
      link: { label: 'Club website', href: 'https://chipmit.in' },
      logo: { image: 'images/logos/chipmit.webp', alt: 'ChipMIT' },
    },
    {
      organization: 'Entrepreneurship Cell',
      role: 'Executive',
      description: 'Served on the executive team of E-Cell MIT Manipal, the student organization behind campus startup workshops, competitions, and the Manipal Entrepreneurship Summit.',
      link: { label: 'E-Cell at MIT Manipal', href: 'https://www.manipal.edu/mit/mit-experience/student-welfare/student-council---mit--manipal-academy-of-higher-education/honorary-boards.html' },
    },
    {
      organization: 'IEEE Student Branch Manipal',
      role: 'Senior Member',
      description: 'Contributed through the coding subsystem of MIT Manipal’s IEEE Student Branch.',
      link: { label: 'Student branch', href: 'https://www.manipal.edu/mit/mit-experience/student-welfare/technical-clubs/ieee.html' },
    },
    {
      organization: 'India Blockchain Week 2024',
      role: 'Conference attendee',
      description: '4–5 December 2024 · Bengaluru',
      link: { label: 'Event archive', href: 'https://indiablockchainweek.com/ibw-2024' },
      logo: { image: 'images/logos/india-blockchain-week-2024.svg', alt: 'India Blockchain Week 2024 logo', appearance: 'banner' },
    },
  ],
  achievements: [
    {
      title: 'Eureka! MAHE Round', date: 'Sep 2026', scope: 'University round', result: '2nd',
      description: 'Placed second in the MAHE round of IIT Bombay’s entrepreneurship competition.',
      source: { label: 'LinkedIn award', href: linkedinAwards },
    },
    {
      title: 'Hult Prize India Nationals', date: 'Apr 2026', scope: 'National finalist', result: 'Top 80',
      description: 'CashTrack made the top 80 teams nationwide and was selected to pitch at IIT Bombay.',
      source: { label: 'LinkedIn award', href: linkedinAwards },
    },
    {
      title: 'FinHack', date: 'Jan 2026', scope: 'MIT Manipal', result: '1st',
      description: 'Won the Economics and Finance Society of Manipal’s fintech hackathon with CashTrack. Our three-person team earned a ₹5,000 cash prize.',
      source: { label: 'LinkedIn award', href: linkedinAwards },
    },
    {
      title: 'Hult Prize MAHE Hackathon', date: 'Nov 2025', scope: 'MAHE finance domain', result: '1st',
      description: 'CashTrack placed first in finance, earned ₹10,000, and qualified for Hult Prize OnCampus mentorship.',
      source: { label: 'MAHE event report', href: 'https://www.manipal.edu/mu/news-events/hult-prize-mahe-hosts-successful-hackathon-at-mit-manipal--empow.html' },
    },
    {
      title: 'Code Cubicles 4.0', date: 'Jul 2025', scope: 'National hackathon', result: 'Top 15',
      description: 'One of 15 finalists from 3,000+ teams across India invited to demonstrate CashTrack at Microsoft Hyderabad.',
      source: { label: 'LinkedIn award', href: linkedinAwards },
    },
    {
      title: 'Parivartan Case Study', date: 'Feb 2025', scope: 'National finalist', result: 'Top 5',
      description: 'Reached the national top five with a case study proposing alternatives to plastic packaging.',
      source: { label: 'LinkedIn award', href: linkedinAwards },
    },
    {
      title: 'M# Manipal Hackathon', date: '2024', scope: 'National hackathon', result: 'Best Hack',
      description: 'Built Wealth, a mutual-fund literacy app. The project won Best Hack and ₹10,000 at an event with 408 teams from 243 colleges.',
      source: { label: 'Team recap', href: 'https://www.linkedin.com/posts/yvs373_hackathon-victory-financialliteracy-activity-7253253370990223360-SLRA' },
    },
    {
      title: 'CaseMaze', date: '2023', scope: 'National case competition', result: 'Top 8',
      description: 'Reached the national top eight in a business case competition during first year.',
      source: { label: 'LinkedIn award', href: linkedinAwards },
    },
    {
      title: 'Achiever’s Scholarship', date: '2023', scope: 'MIT Manipal', result: 'Top 5%',
      description: 'Awarded a 20% tuition fee waiver for placing in the top 5% based on Manipal Entrance Test rank.',
      source: { label: 'Résumé', href: resume },
    },
    {
      title: 'National Olympiad Foundation Mathematics Olympiad', date: '2017', scope: 'Two competition levels', result: '2 medals',
      description: 'Gold at Level 1 and bronze at Level 2.',
      source: { label: 'LinkedIn award', href: linkedinAwards },
    },
    {
      title: 'SOF Science Olympiad', date: '2017', scope: 'Class ranking', result: '2nd',
      description: 'Earned Class Rank 2 in the Science Olympiad.',
      source: { label: 'LinkedIn award', href: linkedinAwards },
    },
    {
      title: 'Values of Life Contest', date: '2016', scope: 'Delhi NCR', result: '1st',
      description: 'Ranked first among students from 169 schools across the region in the BACE and Sharda University contest.',
      source: { label: 'LinkedIn award', href: linkedinAwards },
    },
  ],
  certifications: [
    {
      title: 'Deep Learning',
      issuer: 'NPTEL · IIT Ropar',
      logos: ['iit-ropar.webp'],
      distinction: 'Elite Silver',
      link: { label: 'Course page', href: 'https://www.nptel.ac.in/courses/106106184' },
    },
    {
      title: 'Introduction to Large Language Models',
      issuer: 'NPTEL · IIT Delhi & IIT Bombay',
      logos: ['iit-delhi.webp', 'iit-bombay.webp'],
      link: { label: 'Course page', href: 'https://www.nptel.ac.in/courses/106102576' },
    },
    {
      title: 'Reinforcement Learning',
      issuer: 'NPTEL · IIT Madras',
      logos: ['iit-madras.webp'],
      link: { label: 'Course page', href: 'https://www.nptel.ac.in/courses/106106143' },
    },
    {
      title: 'Azure Fundamentals',
      issuer: 'Microsoft',
      logos: ['microsoft.svg'],
      distinction: 'AZ-900',
      link: { label: 'Certification overview', href: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/' },
    },
    {
      title: 'Azure AI Fundamentals',
      issuer: 'Microsoft',
      logos: ['microsoft.svg'],
      distinction: 'AI-900',
      link: { label: 'Exam guide', href: 'https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-900' },
    },
    {
      title: 'Blockchain Basics',
      issuer: 'The State University of New York · Coursera',
      logos: ['suny.webp'],
      link: { label: 'View certificate', href: 'https://www.coursera.org/account/accomplishments/verify/X78HHC2NR3FG' },
    },
    {
      title: 'Being a Researcher',
      issuer: 'Politecnico di Milano · Coursera',
      logos: ['polimi.webp'],
      link: { label: 'View certificate', href: 'https://www.coursera.org/account/accomplishments/verify/7C82NQZM8ZF3' },
    },
  ],
  skills: [
    { label: 'Languages', items: ['Python', 'C', 'SQL', 'Bash', 'Dart'] },
    { label: 'AI & data', items: ['PyTorch', 'TensorFlow', 'Transformers', 'scikit-learn', 'NumPy', 'Pandas'] },
    { label: 'Apps & APIs', items: ['Flutter', 'FastAPI', 'Flask', 'Firebase'] },
    { label: 'Cloud & databases', items: ['Azure AI Foundry', 'Azure AI Services', 'Azure OpenAI', 'MySQL', 'Oracle SQL', 'Supabase', 'Hive'] },
    { label: 'Developer tools', items: ['Git', 'Docker', 'CI/CD', 'Linux'] },
    { label: 'Methods', items: ['Multi-agent orchestration', 'RAG', 'Multimodal learning', 'Federated Learning', 'Reinforcement learning', 'Statistical modelling', 'Image processing'] },
  ],
  signOff: 'Have a project, a research question, or a problem worth sketching out? I’d like to hear what you’re working on.',
}

import { portfolio } from './portfolioData'
import { archiveProjects } from './projectArchive'
import { featuredProjects, projectAnchor } from './projectData'
import { conferencePaper, preprint } from './publications'

export const pageMetadata = {
  home: {
    path: '',
    title: 'Yashraj Sakunde · AI/ML Engineering and Product Portfolio',
    description: 'Yashraj Sakunde’s portfolio covers AI/ML engineering, deep learning for financial markets, LLMs, multi-agent systems, and product engineering.',
    image: 'images/portrait-900.webp',
    imageAlt: 'Colored-pencil portrait of Yashraj Sakunde',
  },
  archive: {
    path: 'projects/',
    title: 'Project Archive · Yashraj Sakunde',
    description: 'Explore CashTrack, SectorGraph, Veloz, and Yashraj Sakunde’s public engineering projects in applied AI, financial software, and systems.',
    image: 'images/sectorgraph.webp',
    imageAlt: 'SectorGraph portfolio comparison chart',
  },
} as const

export function structuredData(page: keyof typeof pageMetadata, siteUrl?: URL) {
  const url = (path: string) => siteUrl ? new URL(path, siteUrl).href : (page === 'archive' ? '../' : './') + path
  const owner = { '@id': url('#person') }
  const website = { '@id': url('#website') }
  const papers = [
    {
      '@type': 'ScholarlyArticle',
      '@id': url('#preprint'),
      headline: preprint.title,
      description: preprint.description,
      author: owner,
      identifier: preprint.doi,
      url: 'https://doi.org/' + preprint.doi,
      datePublished: preprint.date,
      creativeWorkStatus: 'Preprint',
      publisher: { '@type': 'Organization', name: preprint.publisher },
    },
    {
      '@type': 'ScholarlyArticle',
      '@id': url('#conference-paper'),
      headline: conferencePaper.title,
      description: conferencePaper.description,
      author: owner,
      creativeWorkStatus: 'Accepted for presentation',
      subjectOf: {
        '@type': 'Event',
        name: conferencePaper.conference,
        url: conferencePaper.conferenceUrl,
      },
    },
  ]
  const projects = (page === 'home' ? featuredProjects : archiveProjects).map((project) => {
    const repository = project.links.find(({ label }) => label === 'GitHub')?.href
    const fragment = '#' + projectAnchor(project.id)
    const ownUrl = url(pageMetadata[page].path + fragment)
    return {
      '@type': repository ? 'SoftwareSourceCode' : 'CreativeWork',
      '@id': url(pageMetadata.archive.path + fragment),
      url: ownUrl,
      name: project.title,
      description: [project.description, project.approach, project.impact].filter(Boolean).join(' '),
      contributor: owner,
      keywords: project.stack,
      ...(repository ? { codeRepository: repository } : { sameAs: project.links.map(({ href }) => href) }),
    }
  })

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        ...owner,
        name: portfolio.name,
        url: url(''),
        ...(siteUrl ? { image: url(pageMetadata.home.image) } : {}),
        sameAs: [...Object.values(portfolio.profiles).map(({ href }) => href), portfolio.leetcode.href],
        affiliation: { '@type': 'CollegeOrUniversity', name: portfolio.education[0].school, url: 'https://www.manipal.edu/mit.html' },
        knowsAbout: ['Artificial intelligence', 'Machine learning', 'Large language models', 'Multi-agent orchestration', 'Financial machine learning', 'Product engineering'],
      },
      { '@type': 'WebSite', ...website, url: url(''), name: portfolio.name + ' · Engineering Sketchbook', inLanguage: 'en', publisher: owner },
      {
        '@type': page === 'home' ? 'ProfilePage' : 'CollectionPage',
        '@id': url(pageMetadata[page].path + '#page'),
        url: url(pageMetadata[page].path),
        name: pageMetadata[page].title,
        description: pageMetadata[page].description,
        inLanguage: 'en',
        isPartOf: website,
        ...(page === 'home' ? { mainEntity: owner } : { breadcrumb: { '@id': url('projects/#breadcrumb') } }),
        hasPart: [...(page === 'home' ? papers : []), ...projects],
      },
      ...(page === 'archive' ? [{
        '@type': 'BreadcrumbList',
        '@id': url('projects/#breadcrumb'),
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Portfolio', item: url('') },
          { '@type': 'ListItem', position: 2, name: 'Project Archive', item: url('projects/') },
        ],
      }] : []),
    ],
  }
}

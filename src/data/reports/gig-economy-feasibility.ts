export const gigEconomyReport = {
  slug: 'gig-economy-feasibility',
  eyebrow: 'Sierra Leone · Digital work',
  title: 'Gig Economy Feasibility Report',
  date: 'April 2025',
  status: 'National feasibility study',
  lede:
    'Can digital gig work create inclusive employment for Sierra Leone’s youth, women and persons with disabilities? The opportunity is real, but readiness is low.',
  headline: [
    { key: 'Youth', stat: '74.5%', note: 'of Sierra Leoneans are under 35' },
    { key: 'Internet', stat: '26.4%', note: 'penetration in 2023' },
    { key: 'Readiness', stat: 'Low', note: 'infrastructure and skills lag demand' },
    { key: 'Advantage', stat: 'Krio + GMT', note: 'language and time-zone niches' },
  ],
  sample: [
    { value: '700+', label: 'potential gig workers surveyed' },
    { value: '50+', label: 'key informants interviewed' },
    { value: '5', label: 'administrative regions covered' },
    { value: '30.7%', label: 'women in the survey sample' },
    { value: '11.4%', label: 'persons with disabilities' },
    { value: '19.4%', label: 'youth not in work or education' },
  ],
  infrastructure: [
    { label: 'Active mobile subscriptions', value: 66.7 },
    { label: 'Internet penetration', value: 26.4, accent: true },
    { label: 'Social media users', value: 9 },
  ],
  advantages: [
    {
      title: 'English opens the global market',
      body: 'Widespread English proficiency supports writing, support, research, software and other exportable services.',
    },
    {
      title: 'Krio creates a defensible niche',
      body: 'Translation, transcription, cultural consulting and locally grounded AI data can serve West Africa and the diaspora.',
    },
    {
      title: 'GMT overlaps with Europe',
      body: 'Sierra Leone can collaborate in real time with European clients and partially overlap with the eastern United States.',
    },
  ],
  barriers: [
    { title: 'Connection', body: 'Internet is limited, unreliable and expensive; data affordability ranks 15th of 16 West African countries.' },
    { title: 'Power & devices', body: 'Unreliable electricity and costly computers or smartphones make consistent online work difficult.' },
    { title: 'Skills', body: 'Foundational digital literacy is low and much existing training is fragmented or misaligned with market demand.' },
    { title: 'Finance', body: 'Workers struggle to finance devices, data and training; SMEs face similar constraints in adopting digital services.' },
    { title: 'Protection', body: 'Worker classification is unclear, social protection does not fit irregular income, and the study found no Data Protection Act.' },
    { title: 'Inclusion', body: 'Gender norms, care work, safety, inaccessible platforms and stigma create added barriers for women and PWDs.' },
  ],
  work: [
    { title: 'Entry points', items: ['Data entry', 'Micro-tasking', 'Chat support', 'Basic social media'] },
    { title: 'Specialised work', items: ['Digital marketing', 'Graphic design', 'Front-end development', 'Virtual assistance'] },
    { title: 'Local advantage', items: ['Krio translation', 'Cultural content', 'Local data annotation', 'Tourism support'] },
  ],
  programme: [
    { no: '01', title: 'Build reliable access', body: 'Expand affordable broadband and electricity, support device finance, and establish shared gig hubs beyond Freetown.' },
    { no: '02', title: 'Train for actual demand', body: 'Combine foundational literacy, specialised digital skills and gig-business skills in practical, portfolio-led programmes.' },
    { no: '03', title: 'Design for inclusion', body: 'Use accessible materials, assistive technology, flexible schedules, safe spaces, childcare and transport support.' },
    { no: '04', title: 'Connect training to work', body: 'Co-design curricula with platforms and employers, then add mentorship, micro-internships and job matching.' },
  ],
  policy: [
    'Clarify gig-worker status and basic labour protections',
    'Create fair-pay and transparent-payment standards',
    'Enact comprehensive data-protection legislation',
    'Extend NASSIT through flexible contribution mechanisms',
    'Simplify tax and platform-registration regimes',
    'Use public-private partnerships to fund skills and gig hubs',
  ],
} as const;

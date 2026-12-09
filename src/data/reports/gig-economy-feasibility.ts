/**
 * Complete source-faithful data module for:
 *   Gig Economy Feasibility Report (April 2025)
 *   Ministry of Communication, Technology & Innovation (MoCTI), Government of Sierra Leone
 *   Sierra Leone Digital Transformation Project (SLDTP)
 *
 * Rules observed:
 * - Every figure is taken verbatim from the 49-page published PDF.
 * - Annex I ranks (page 43) are preserved verbatim — never re-sorted.
 * - No synthetic or invented survey breakdowns.
 */

export interface HeadlineDial {
  key: string;
  stat: string;
  note: string;
  arcPct: number;
  tone: 'emerald' | 'terracotta';
  benchmarkPct?: number;
  benchmarkLabel?: string;
  dashedTrack?: boolean;
}

export interface SampleRegion {
  name: string;
  shortName: string;
  medianApprox: string;
  medianAge: number;
  minAge: number;
  maxAge: number;
  range: string;
  hubs: string;
  note: string;
  highlight?: boolean;
}

export interface CapacityStep {
  id: string;
  eyebrow: string;
  pct: number;
  display: string;
  headline: string;
  body: string;
  source: string;
  tone: 'emerald' | 'terracotta';
}

export interface AnnexCountry {
  rank: number;
  country: string;
  costUsd: number;
  gniUsd: number;
  pctMonthlyGni: number;
  isSierraLeone?: boolean;
}

export interface DemandOrg {
  short: string;
  org: string;
  examples: string;
  drivers: string;
  services: string;
  platforms: string;
  weight: number;
}

export interface TargetCohort {
  id: 'youth' | 'women' | 'pwds';
  name: string;
  stat: string;
  sub: string;
  story: string;
  tracks: ReadonlyArray<{ work: string; tier: 'Basic Digital Literacy' | 'Some Digital Skills' | 'Technical Skills'; note: string }>;
  enablers: readonly string[];
}

export const gigEconomyReport = {
  slug: 'gig-economy-feasibility',
  eyebrow: 'Ministry of Communication, Technology & Innovation · Sierra Leone',
  programme: 'Sierra Leone Digital Transformation Project (SLDTP)',
  title: 'Gig Economy Feasibility Report',
  date: 'April 2025',
  status: 'National feasibility study',
  lede:
    'Can digital gig work create inclusive livelihoods for Sierra Leone’s youth, women, and persons with disabilities? Global remote demand keeps climbing, but the foundation is not ready yet. This study finds there’s young talent and tests national readiness across all five regions and other African peer markets.',

  // Section 01 — Hero & National Tension (PDF p. 1, pp. 4–6, p. 10, p. 44)
  headline: [
    {
      key: 'Youth < 35',
      stat: '74.5%',
      note: '70% face structural unemployment (IOM)',
      arcPct: 74.5,
      tone: 'emerald',
    },
    {
      key: 'Internet 2023',
      stat: '26.4%',
      note: '2.32M users vs. 43% Africa median',
      arcPct: 26.4,
      tone: 'terracotta',
      benchmarkPct: 43,
      benchmarkLabel: '43% Africa median',
    },
    {
      key: 'Data Affordability',
      stat: '15/16',
      note: '$0.71/GB · 1.67% of $510 GNI',
      arcPct: 93.75,
      tone: 'terracotta',
      dashedTrack: true,
    },
    {
      key: 'Global 2031',
      stat: '$1.70T',
      note: '17.20% CAGR from $561.25B (2024)',
      // 67.1% of the $1,704.69B (2031) market is net expansion beyond the $561.25B (2024) base
      arcPct: 67.1,
      tone: 'emerald',
      benchmarkPct: 32.9,
      benchmarkLabel: '$561B (2024)',
    },
  ] as readonly HeadlineDial[],

  capacitySteps: [
    {
      id: 'youth',
      eyebrow: '01 · Demographic supply',
      pct: 74.5,
      display: '74.5%',
      headline: 'Three-quarters of Sierra Leone is under 35.',
      body: 'A large young population needs work, while 70% of youth face structural unemployment and 65% of working-age citizens lack steady jobs.',
      source: 'Source: IOM (2023)',
      tone: 'emerald',
    },
    {
      id: 'mobile',
      eyebrow: '02 · Mobile reach',
      pct: 66.7,
      display: '66.7%',
      headline: 'Two-thirds hold an active mobile subscription.',
      body: '5.86 million active mobile subscriptions show broad baseline telephony reach. Smartphone penetration lags due to affordability, and personal computer ownership remains low outside urban centers.',
      source: 'Source: National Communications Authority (NatCA, 2023)',
      tone: 'emerald',
    },
    {
      id: 'internet',
      eyebrow: '03 · The access cliff',
      pct: 26.4,
      display: '26.4%',
      headline: 'Only one in four reaches the internet.',
      body: 'Only 2.32 million citizens are online, 16.6 points below Africa’s 43% median. Grid outages, sparse rural fiber, and unaffordable mobile data narrow the pool here.',
      source: 'Source: NatCA (2023), World Bank & Cable.co.uk',
      tone: 'terracotta',
    },
    {
      id: 'social',
      eyebrow: '04 · Active digital footprint',
      pct: 9.0,
      display: '9.0%',
      headline: 'Fewer than one in ten citizens are active on social platforms.',
      body: 'DataReportal recorded 779,800 active social media users in January 2023, showing how small Sierra Leone’s active digital base remains.',
      source: 'Source: DataReportal (January 2023)',
      tone: 'terracotta',
    },
  ] as readonly CapacityStep[],

  // Section 02 — Method, Sample & 5 Regions (PDF pp. 18–22)
  sample: {
    surveyed: '700+',
    kiis: '50+',
    regionsCount: 5,
    womenPct: 30.7,
    menPct: 69.3,
    pwdPct: 11.4,
    nonPwdPct: 88.6,
    neetPct: 19.4,
    studentsPct: 80.6,
    medianAge: '< 30',
    peakCohort: '20–29 (>50%)',
    benchmarks: ['Ghana', 'Nigeria', 'Uganda', 'Kenya', 'South Africa'] as const,
    ecowasCompare: ['Nigeria', 'Ghana', "Côte d'Ivoire", 'Senegal', 'Guinea', 'Liberia'] as const,
    deskSources: [
      'The World Bank',
      'International Labour Organization (ILO)',
      'UNESCO',
      'UNCTAD',
      'International Telecommunication Union (ITU)',
      'African Union (AU)',
      'Academic Databases (Scopus, Web of Science, JSTOR)',
      'Think Tanks (Brookings Institution, ODI)',
      'ECOWAS',
      'Government of Sierra Leone (Ministries & Agencies)',
    ] as const,
    methods: [
      {
        title: 'Structured Surveys',
        count: '700+',
        body: 'Administered online and on paper (in offline districts) to employed youth, NEETs, women, and persons with disabilities, covering digital literacy, skills pathways, aspirations, and access barriers.',
      },
      {
        title: 'Focus Group Discussions',
        count: 'Rural FGDs',
        body: 'Held with marginalized target groups in underserved rural districts to capture lived experiences, perceptions of digital work, and local context.',
      },
      {
        title: 'Key Informant Interviews',
        count: '50+',
        body: 'Conducted across four stakeholder pillars: Public Sector, Private Sector Enterprises, Training Providers, and CSOs/NGOs advocating for youth, women, and PWDs.',
      },
      {
        title: 'Comparative Benchmarking',
        count: '5 Countries',
        body: 'Benchmarked Sierra Leone against Ghana, Nigeria, Uganda, Kenya, and South Africa alongside 6 ECOWAS connectivity peers.',
      },
    ] as const,
    regions: [
      {
        name: 'Western Area',
        shortName: 'Western Area',
        medianApprox: '~25 yrs',
        medianAge: 25,
        minAge: 15,
        maxAge: 59,
        range: '15–59',
        hubs: 'FBC · IPAM · Christex Foundation · iDT Labs · Innovation SL',
        note: 'Western Area concentrates most active online gig workers, fiber connections, and established digital hubs.',
        highlight: true,
      },
      {
        name: 'Southern Province',
        shortName: 'Southern',
        medianApprox: '~28 yrs',
        medianAge: 28,
        minAge: 17,
        maxAge: 58,
        range: '17–58',
        hubs: 'Bo Digital Hub (DSTI partner)',
        note: 'Bo anchors the strongest regional digital hub outside Freetown. Respondents here posted an older median age near 28.',
      },
      {
        name: 'Eastern Province',
        shortName: 'Eastern',
        medianApprox: '~25 yrs',
        medianAge: 25,
        minAge: 18,
        maxAge: 52,
        range: '18–52',
        hubs: 'Eastern Technical University (ETU)',
        note: 'Eastern Technical University anchors local training around Kenema, while rural broadband and grid power remain thin across surrounding districts.',
      },
      {
        name: 'Northern Province',
        shortName: 'Northern',
        medianApprox: '~28 yrs',
        medianAge: 28,
        minAge: 17,
        maxAge: 57,
        range: '17–57',
        hubs: 'NGO & telco mobile hubs',
        note: 'Northern Province sees mostly informal, location-based gigs alongside uneven grid power and mobile hub outreach.',
      },
      {
        name: 'North-Western Province',
        shortName: 'North-Western',
        medianApprox: '~23 yrs',
        medianAge: 23,
        minAge: 19,
        maxAge: 45,
        range: '19–45',
        hubs: 'Underserved / emerging',
        note: 'Field teams recorded the youngest regional median age near 23 alongside acute rural digital exclusion around Port Loko.',
      },
    ] as readonly SampleRegion[],
    limitations: [
      'Official labour statistics on informal and digital platform employment are limited or outdated.',
      'Connectivity blackouts and weather delays cut short deeper fieldwork in remote districts.',
      'Private-sector employers were less responsive than training providers outside major urban areas.',
      'Persons with disabilities living in remote rural areas face dual physical and digital exclusion and remain hardest to reach.',
    ] as const,
  },

  // Section 03 — Global Market & How Gig Work Works (PDF pp. 10–12, pp. 15–17, pp. 23–25)
  globalMarket: {
    y2024: 561.25,
    mea2024: 11.22,
    y2031: 1704.69,
    cagr: 17.2,
    usEuShare: '20–30%',
    series: [
      { year: 2024, val: 561.25 },
      { year: 2025, val: 657.79 },
      { year: 2026, val: 770.92 },
      { year: 2027, val: 903.52 },
      { year: 2028, val: 1058.93 },
      { year: 2029, val: 1241.06 },
      { year: 2030, val: 1454.53 },
      { year: 2031, val: 1704.69 },
    ] as const,
    platformTypes: [
      { name: 'Freelance Marketplaces', examples: 'Upwork, Fiverr, Guru', model: 'Project-based writing, design, programming, and marketing with client ratings.' },
      { name: 'On-Demand Service Platforms', examples: 'Uber, Lyft, Bolt, Gozem, TaskRabbit', model: 'Location-based tasks (rides, delivery, chores) prioritizing speed and reliability.' },
      { name: 'Crowdsourcing Platforms', examples: 'Amazon MTurk, Clickworker, CloudFactory', model: 'Micro-tasks (data labelling, moderation): lower pay per task, accessible entry rung.' },
      { name: 'Talent Platforms / Agencies', examples: 'Toptal, Gigster, Andela', model: 'Rigorously screened specialists (engineers, data scientists, designers) at higher rates.' },
      { name: 'Creative Content Platforms', examples: 'iStockPhoto, Dribbble, Medium', model: 'Commissions and royalties tied to original creative quality and visibility.' },
    ] as const,
    workArrangements: [
      { name: 'Project-Based', detail: 'Clients and workers agree on fixed scope, deliverables, and deadlines across freelance marketplaces and talent agencies.' },
      { name: 'Task-Based', detail: 'Platforms divide work into discrete micro-units paid per completion across crowdsourcing and on-demand apps.' },
      { name: 'Time-Based', detail: 'Skilled specialists bill hourly, daily, or weekly rates for defined technical capacity.' },
      { name: 'Short-Term Gig', detail: 'Bounded single assignments with fixed deadlines and defined resource limits.' },
      { name: 'Subscription / Retainer', detail: 'Recurring monthly fees paid by repeat clients who depend on steady reliability.' },
      { name: 'Commission / Royalty', detail: 'Sales percentages or ongoing licensing fees paid on original creative assets.' },
    ] as const,
    africanDemandSectors: [
      'Transportation & delivery (fastest growth in African cities: Uber, Bolt, Gozem)',
      'Digital freelancing (graphic design, writing, software dev, virtual assistance)',
      'E-commerce & retail logistics (warehousing and last-mile delivery for Jumia, Jiji, Konga)',
      'Agriculture (market access, equipment rentals, smallholder advisory)',
      'Hospitality & domestic services (cleaning, catering, event management)',
      'Creative industries (music, film, fashion via Gig Africa, Andela, Ventures Africa)',
    ] as const,
    frameworks: [
      {
        name: 'Supply & Demand',
        items: 'Tests whether Sierra Leone’s young workforce and slow domestic digital adoption can meet growing global remote demand.',
      },
      {
        name: 'Skills Requirements',
        items: 'Measures basic digital literacy, specialized technical and creative craft, and the pricing and client skills freelancers need to get paid.',
      },
      {
        name: 'Infrastructure Needs',
        items: 'Checks whether electricity, affordable broadband, devices, payment rails, and portable social protection can support steady remote work.',
      },
    ] as const,
  },

  // Section 04 — Connectivity Reality: NatCA Telecoms (PDF pp. 29–32)
  natca: {
    mobileTelephonyK: [
      { year: 2019, total: 6717, orange: 2468, africell: 4139, qcell: 111 },
      { year: 2020, total: 8120, orange: 3830, africell: 4071, qcell: 219 },
      { year: 2021, total: 6582, orange: 2887, africell: 3370, qcell: 325 },
      { year: 2022, total: 5713, orange: 2623, africell: 2674, qcell: 416 },
      { year: 2023, total: 5862, orange: 2989, africell: 2377, qcell: 496 },
    ] as const,
    mobileInternetK: [
      { year: 2019, total: 1205, orange: 342, africell: 753, qcell: 111 },
      { year: 2020, total: 1524, orange: 495, africell: 811, qcell: 219 },
      { year: 2021, total: 1934, orange: 779, africell: 831, qcell: 325 },
      { year: 2022, total: 1996, orange: 847, africell: 733, qcell: 416 },
      { year: 2023, total: 2273, orange: 1034, africell: 744, qcell: 496 },
    ] as const,
    penetrationPct: [
      { year: 2020, market: 17, orange: 6, africell: 10, qcell: 3 },
      { year: 2021, market: 21, orange: 9, africell: 10, qcell: 4 },
      { year: 2022, market: 23, orange: 10, africell: 9, qcell: 5 },
      { year: 2023, market: 25, orange: 12, africell: 9, qcell: 6 },
    ] as const,
    bandwidth2023: [
      { label: 'Orange', gbps: 23.0, mbps: 23000, group: 'Operator' as const },
      { label: 'Africell', gbps: 17.5, mbps: 17500, group: 'Operator' as const },
      { label: 'Qcell', gbps: 9.0, mbps: 9000, group: 'Operator' as const },
      { label: 'GoSL', gbps: 4.911, mbps: 4911, group: 'Other' as const },
      { label: 'K3 Telecom', gbps: 4.2, mbps: 4200, group: 'Other' as const },
      { label: 'Other ISP', gbps: 4.115, mbps: 4115, group: 'Other' as const },
      { label: 'MOHCOM', gbps: 2.6, mbps: 2600, group: 'Other' as const },
      { label: 'Afcom', gbps: 2.0, mbps: 2000, group: 'Other' as const },
      { label: 'Limeline', gbps: 1.805, mbps: 1805, group: 'Other' as const },
    ] as const,
    fixed2023: {
      orangeFixed: 20628,
      orangeWll: 20367,
      africellFixed: 1978,
      africellFtth: 1100,
      sigConFtth: 375,
      orangeFtth: 110,
      diakemFtth: 34,
    },
  },

  // Section 05 — West Africa Data Affordability (Annex I, PDF pp. 47–48 — VERBATIM RANKS)
  annexI: [
    { rank: 1,  country: 'Ghana',         costUsd: 0.39, gniUsd: 2440, pctMonthlyGni: 0.19 },
    { rank: 2,  country: 'Nigeria',       costUsd: 0.39, gniUsd: 2230, pctMonthlyGni: 0.21 },
    { rank: 3,  country: "Côte d'Ivoire", costUsd: 0.74, gniUsd: 2700, pctMonthlyGni: 0.33 },
    { rank: 4,  country: 'Cabo Verde',    costUsd: 1.13, gniUsd: 3850, pctMonthlyGni: 0.35 },
    { rank: 5,  country: 'Senegal',       costUsd: 0.57, gniUsd: 1690, pctMonthlyGni: 0.40 },
    { rank: 6,  country: 'Mauritania',    costUsd: 0.77, gniUsd: 2150, pctMonthlyGni: 0.43 },
    { rank: 7,  country: 'Benin',         costUsd: 0.88, gniUsd: 1420, pctMonthlyGni: 0.74 },
    { rank: 8,  country: 'Togo',          costUsd: 0.96, gniUsd: 1010, pctMonthlyGni: 1.14 },
    { rank: 9,  country: 'Guinea',        costUsd: 1.32, gniUsd: 1240, pctMonthlyGni: 1.28 },
    { rank: 10, country: 'The Gambia',    costUsd: 1.23, gniUsd: 830,  pctMonthlyGni: 1.78 },
    { rank: 11, country: 'Burkina Faso',  costUsd: 0.65, gniUsd: 850,  pctMonthlyGni: 0.92 },
    { rank: 12, country: 'Guinea-Bissau', costUsd: 1.09, gniUsd: 830,  pctMonthlyGni: 1.58 },
    { rank: 13, country: 'Liberia',       costUsd: 0.90, gniUsd: 700,  pctMonthlyGni: 1.54 },
    { rank: 14, country: 'Mali',          costUsd: 1.50, gniUsd: 890,  pctMonthlyGni: 2.02 },
    { rank: 15, country: 'Sierra Leone',  costUsd: 0.71, gniUsd: 510,  pctMonthlyGni: 1.67, isSierraLeone: true },
    { rank: 16, country: 'Niger',         costUsd: 0.80, gniUsd: 580,  pctMonthlyGni: 1.66 },
  ] as readonly AnnexCountry[],

  // Section 06 — AI Impact vs. Sierra Leone's Moat (PDF pp. 13–15, p. 28, p. 29)
  aiImpact: [
    { label: 'Data Entry & Transcription', short: 'Data Entry', exposure: 'High', note: 'Basic data work stays an accessible starting rung for trainees, so hubs must pair it with steady upskilling into AI-assisted roles.' },
    { label: 'Customer Service', short: 'Customer Service', exposure: 'High', note: 'Global employers cut scripted call-center headcount while hiring English-speaking chat and support agents who resolve billing disputes and edge cases.' },
    { label: 'Content Moderation', short: 'Moderation', exposure: 'Moderate', note: 'Platforms still need local reviewers who recognize West African slang, Krio phrasing, and regional misinformation that automated filters miss.' },
    { label: 'Translation & Localization', short: 'Localization', exposure: 'Human-led', note: 'NGOs, media outlets, and multinationals pay local specialists for Krio, Mende, Temne, and Limba outreach where automated tools break down.' },
    { label: 'Creative Industries', short: 'Creative', exposure: 'Human-led', note: 'Agencies and brands hire Sierra Leonean writers, designers, and video editors for West African campaigns, storytelling, and original media.' },
    { label: 'Software Development', short: 'Software Dev', exposure: 'Human-led', note: 'Startups and international enterprises hire engineers who use AI coding assistants to ship production web apps, APIs, and data tools during European work hours.' },
  ] as const,

  aiMitigations: [
    'Invest in affordable, high-demand AI, data science, and creative problem-solving training',
    'Promote continuous lifelong learning and reskilling across careers',
    'Explore alternative economic safety nets (UBI, job guarantees) for AI-displaced workers',
    'Set ethical AI rules that protect worker rights and personal data privacy',
    'Support worker cooperatives and platform cooperatives for collective control',
    'Mandate algorithmic transparency so workers can understand and challenge biased decisions',
    'Invest in AI-resilient job-creating sectors (renewable energy, healthcare, education)',
    'Build public-private partnerships that prepare Sierra Leonean workers for changing digital work',
  ] as const,

  advantages: [
    { title: 'English opens global services', body: 'Widespread English as an official language opens international writing, support, research, and software markets, giving Sierra Leone an advantage over French- and Portuguese-speaking regional neighbors.' },
    { title: 'Krio bridges West Africa & the Caribbean', body: 'Close to Nigerian Pidgin and understood across The Gambia, Cameroon, Equatorial Guinea, Senegal, and Guinea, Krio also connects Sierra Leone to Creole-speaking Caribbean markets.' },
    { title: 'GMT aligns with Europe & US East', body: 'Real-time workday collaboration with London and European business hours, plus partial afternoon overlap with the US Eastern time zone.' },
    { title: 'Competitive local rates & grit', body: 'Lower operating costs attract international clients looking for reliable delivery, backed by proven local adaptability.' },
  ] as const,

  niches: [
    { title: 'Krio & Local-Language Media', body: 'Translation, transcription, Krio learning tools, literature, video, music, games, and social content rooted in West African culture, alongside Mende, Temne, and Limba outreach.' },
    { title: 'West African Cultural Consulting', body: 'Advising NGOs and multinationals on West African consumer marketing, staff cultural sensitivity, documentaries, and localized social-media analysis.' },
    { title: 'Regional AI Data Annotation', body: 'Labelling local plant species, landmarks, accents, and regional imagery needed to train West Africa-relevant AI models.' },
    { title: 'Mining Compliance, Eco-Tourism & Drones', body: 'Supporting mining local-content regulations and community consultations, online travel itineraries and eco-tourism promotion, and emerging agricultural/infrastructure drone monitoring.' },
  ] as const,

  // Section 07 — Who Is Buying: Table 1 (PDF pp. 26–27)
  demandOrgs: [
    { short: 'Multinationals', org: 'Multinational Corporations', weight: 96, examples: 'Google, Microsoft, Amazon, IBM, P&G, Unilever', drivers: 'Lower costs, global talent access, scalability, specialized skills.', services: 'Software dev, IT support, data analysis, content creation, translation, customer service, SEO/SMM, graphic design.', platforms: 'Upwork, Toptal, specialized staffing agencies' },
    { short: 'SMEs', org: 'Small & Medium Enterprises', weight: 90, examples: 'Startups, local businesses, consulting firms', drivers: 'Cost-effectiveness, specialized skills they cannot afford full-time, flexible scaling.', services: 'Website dev, digital marketing, SMM, graphic design, virtual assistance, bookkeeping, support.', platforms: 'Fiverr, Upwork, PeoplePerHour' },
    { short: 'NGOs & INGOs', org: 'NGOs & International Agencies', weight: 86, examples: 'UNICEF, WHO, UNHCR, World Bank, IMF', drivers: 'Limited budgets, specialized skills, focus on specific projects.', services: 'Grant writing, fundraising, comms, web dev, translation, research, data analysis, project management.', platforms: 'Idealist, Catchafire, ProBono.net, internal rosters' },
    { short: 'Startups', org: 'Tech & SaaS Startups', weight: 78, examples: 'Tech startups, e-commerce, SaaS businesses', drivers: 'Rapid growth, limited budgets, diverse skill sets, experimenting with new tech.', services: 'Web development, growth marketing, customer support, early-stage execution.', platforms: 'AngelList, Toptal, Upwork' },
    { short: 'E-Commerce', org: 'E-Commerce Businesses', weight: 74, examples: 'Online stores & marketplaces', drivers: 'High volume of product listings, customer inquiries, and marketing ops.', services: 'Product description writing, image editing, SEO, customer support, SMM, virtual assistance.', platforms: 'Global & regional platforms' },
    { short: 'Ad Agencies', org: 'Marketing & Advertising Agencies', weight: 70, examples: 'Creative & digital agencies', drivers: 'High volume of projects, specialized skills, client-specific requirements.', services: 'Graphic design, copywriting, content marketing, SMM, video editing, web dev.', platforms: 'Freelance networks & marketplaces' },
    { short: 'Finance', org: 'Financial Services Companies', weight: 68, examples: 'Banks, insurance companies, FinTechs', drivers: 'Data analysis, risk assessment, compliance, specialized financial modeling.', services: 'Data science, financial modeling, KYC/AML compliance, data entry, customer service.', platforms: 'Vetted agencies & direct' },
    { short: 'Gov MDAs', org: 'Government Ministries & Agencies', weight: 64, examples: 'Ministries, departments, research institutions', drivers: 'Specialized expertise, temporary staffing needs, project-based work.', services: 'IT support, data analysis, research, technical writing, grant writing, training.', platforms: 'Contracts & specialized agencies' },
    { short: 'Consulting', org: 'Consulting Firms', weight: 62, examples: 'Strategy & advisory consultancies', drivers: 'Project-based specialized expertise, scalability, cost-effectiveness.', services: 'Data analysis, market research, financial modeling, business strategy, technical writing.', platforms: 'Specialist networks' },
    { short: 'Education', org: 'Educational Institutions', weight: 52, examples: 'Universities, colleges, training bodies', drivers: 'Content creation, analytics, and digital marketing.', services: 'Content creation, data analysis, digital marketing.', platforms: 'Direct & project contracts' },
    { short: 'Health', org: 'Health Industries', weight: 48, examples: 'Clinics & wellness providers', drivers: 'Remote and freelance health and wellness specialist access.', services: 'Remote doctors, dieticians, nutritionists.', platforms: 'Telehealth & direct' },
    { short: 'Real Estate', org: 'Real Estate Businesses', weight: 46, examples: 'Property agencies & managers', drivers: 'Property listings, virtual viewings, and administrative load.', services: 'Property listing, virtual viewings, administrative assistance.', platforms: 'Portals & direct' },
  ] as readonly DemandOrg[],

  // Section 08 — Target Beneficiaries (Table 2, PDF pp. 27–28) & Program Design (§4, PDF pp. 37–39)
  cohorts: [
    {
      id: 'youth',
      name: 'Youth & NEETs',
      stat: '74.5% under 35',
      sub: '70% structural unemployment · 19.4% NEETs in sample · ages 20–29 >50%',
      story: 'Youth bring demographic momentum and social-media fluency, yet most school and university ICT courses remain theoretical and disconnected from employer demand. Turning energy into paid work requires practical, portfolio-driven training, shared BYOD hubs, and freelance pricing literacy.',
      tracks: [
        { work: 'Data Entry & Micro-tasking', tier: 'Basic Digital Literacy', note: 'Accessible entry point (pair with upskilling past AI)' },
        { work: 'Customer Service (Chat-Based)', tier: 'Some Digital Skills', note: 'Builds written client communication skills' },
        { work: 'Social Media Management (Basic)', tier: 'Some Digital Skills', note: 'Builds on existing social media experience' },
        { work: 'Web Development (Front-End)', tier: 'Technical Skills', note: 'High-value global freelance & agency demand' },
        { work: 'Graphic Design', tier: 'Technical Skills', note: 'Visual content creation for SMEs & agencies' },
        { work: 'Digital Marketing (Specialized)', tier: 'Technical Skills', note: 'SEO, SEM, and paid social advertising' },
        { work: 'Location-Based Gig Work', tier: 'Basic Digital Literacy', note: 'App-enabled driving, plumbing, delivery & trades' },
      ],
      enablers: [
        'Co-design portfolio-led curricula with platforms & impact-sourcing employers',
        'Establish shared regional Gig Campuses with backup power, fiber, and BYOD desks',
        'Teach gig financial literacy: pricing, invoicing, mobile-money tax & negotiation',
      ],
    },
    {
      id: 'women',
      name: 'Women',
      stat: '30.7% of sample',
      sub: 'Hit hardest by school dropout, early marriage/pregnancy, care load & safety barriers',
      story: 'Flexible remote work can expand financial autonomy for Sierra Leonean women when programmes plan around domestic care duties, online harassment risks, unequal device finance, and low-pay task traps.',
      tracks: [
        { work: 'Data Entry & Micro-tasking', tier: 'Basic Digital Literacy', note: 'Flexible and accessible around household schedules' },
        { work: 'Customer Service (Chat-Based)', tier: 'Some Digital Skills', note: 'Applies communication skills in safe online roles' },
        { work: 'Crafts & Handmade Goods (Online Sales)', tier: 'Some Digital Skills', note: 'Direct digital income for local women artisans' },
        { work: 'Location-Based Gig Work', tier: 'Basic Digital Literacy', note: 'App-dispatched driving, hairdressing & services' },
      ],
      enablers: [
        'Blended modular delivery (part-time, evenings, weekends) plus childcare & transport stipends',
        'Safe physical training spaces and strict anti-harassment standards on digital platforms',
        'Women-focused mentorship rings and micro-finance / tool grants to reach higher-paid roles',
      ],
    },
    {
      id: 'pwds',
      name: 'Persons with Disabilities (PWDs)',
      stat: '11.4% of sample',
      sub: 'Remote work bypasses mobility barriers when platforms and devices support accessibility',
      story: 'Stigma, websites that block screen readers, uncaptioned training, and costly assistive devices shut PWDs out of digital livelihoods. Co-designing courses with Disabled Peoples Organizations (DPOs) and SLePDA under Universal Design for Learning (UDL) opens those roles.',
      tracks: [
        { work: 'Data Entry & Micro-tasking', tier: 'Basic Digital Literacy', note: 'Must guarantee accessibility across visual, hearing & motor impairments' },
        { work: 'Customer Service (Chat-Based)', tier: 'Some Digital Skills', note: 'Viable remote track when backed by assistive technologies' },
      ],
      enablers: [
        'Co-design curricula with DPOs & SLePDA using Universal Design for Learning (screen readers, captions, sign language, large print)',
        'Subsidize assistive technologies and customized, secure devices for PWDs',
        'Run employer disability-awareness and anti-stigma campaigns alongside accessible hubs',
      ],
    },
  ] as readonly TargetCohort[],

  programmePillars: [
    { num: '01', title: 'Overall Inclusive Design (UDL)', body: 'Co-design programmes from day one with youth, women’s groups, and disabled persons’ organizations. Apply Universal Design for Learning across digital and physical rooms, offer evening modular schedules, and fund childcare, transport, data stipends, and device loans.' },
    { num: '02', title: 'Foundational Digital Literacy', body: 'Teach core ICT, internet navigation, email etiquette, online safety, platform basics, built-in accessibility tools, and data privacy in local languages with peer educators.' },
    { num: '03', title: 'Market-Driven Specialized Skills', body: 'Run portfolio-driven cohorts in SEO, social media, Krio content, front-end web development, virtual assistance, local translation, and AI data annotation paired with micro-internships and employer matching.' },
    { num: '04', title: 'Gig Business & Financial Literacy', body: 'Train freelancers to set rates, issue invoices, receive cross-border payments, keep books, handle simplified taxes, protect worker rights, and access micro-finance or tool grants.' },
  ] as const,

  // Section 09 — System Readiness (Table 3) & Existing Ecosystem (§3.3, PDF pp. 32–36)
  readiness: {
    labourLawScore: 59.5,
    ssaLabourAvg: 66.0,
    decentWorkScore: 61.5,
    pillars: [
      {
        pillar: 'Infrastructure',
        verdict: 'Low',
        tone: 'terracotta' as const,
        rows: [
          { item: 'Internet Access', status: 'Only 26.4% of citizens are online, rural networks stay thin, and mobile data ranks 15th of 16 in West Africa ($0.71/GB).', action: 'Expand rural broadband, lower mobile data prices through competition, and fund community access hubs.' },
          { item: 'Electricity', status: 'Rural electrification lags, prolonged grid outages damage laptops and routers, and generators raise operating costs.', action: 'Extend rural grid and solar power while investing in steadier, lower-cost national supply.' },
          { item: 'Access to Devices', status: 'Smartphones and laptops remain priced out of reach against a $510 annual GNI per capita.', action: 'Launch device-loan schemes, subsidized ownership, ICT import duty waivers, and core hardware literacy.' },
        ],
      },
      {
        pillar: 'Legal & Regulatory',
        verdict: 'Unadapted',
        tone: 'terracotta' as const,
        rows: [
          { item: 'Labour Laws', status: 'The Regulation of Wages & Industrial Relations Act omits gig workers, leaving labour rights at 59.5/100 with unclear worker classification.', action: 'Create a gig-worker legal category with fair pay standards, safe working terms, and stronger labour inspectorates.' },
          { item: 'Taxation Policies', status: 'The Income Tax Act is too complex for informal freelancers, making filing and compliance hard to track.', action: 'Introduce a simplified freelancer tax regime connected to mobile-money remittance APIs.' },
          { item: 'Data Protection', status: 'Sierra Leone has no Data Protection Act governing how cross-border platforms collect or use worker data.', action: 'Enact a Data Protection Act, fund an enforcement authority, and require algorithmic transparency.' },
        ],
      },
      {
        pillar: 'Social Readiness',
        verdict: 'Moderate',
        tone: 'amber' as const,
        rows: [
          { item: 'Cultural Attitudes', status: 'Families still favour formal 9-to-5 careers and face-to-face trust, while solo remote work creates isolation risks.', action: 'Spotlight verified local gig earners, teach online client communication, and back peer communities.' },
          { item: 'Gender Norms', status: 'Care burdens, unequal device access, and online harassment restrict women to lower-paid digital tasks.', action: 'Fund affordable childcare, safe training hubs, anti-harassment enforcement, and women mentorship circles.' },
          { item: 'Disability Inclusion', status: 'Stigma, inaccessible courses, limited employer awareness, and costly assistive gear block persons with disabilities.', action: 'Enforce platform accessibility, subsidize assistive tools, and run employer anti-stigma campaigns.' },
        ],
      },
    ],
    ecosystem: [
      { group: 'Government & Universities', actors: 'National Youth Service (NYS), MBSSE school ICT, DSTI digital hubs at FBC, IPAM, ETU & Bo Digital Hub', gap: 'Courses stay theoretical and under-resourced, with thin reach outside major urban campuses.' },
      { group: 'Local Hubs & NGOs', actors: 'Christex Foundation, Innovation SL, iDT Labs, World Vision, Plan International, Save the Children', gap: 'Local hubs run strong gig bootcamps and hackathons, yet efforts stay fragmented and lack shared standards.' },
      { group: 'Telcos & National Infrastructure', actors: 'Orange SL Foundation, Africell Impact Foundation, National Fiber Optic Backbone Project, Rural Electrification & Solar', gap: 'The fiber backbone faces operational gaps, while data affordability and rural power lag behind 3G/4G rollout.' },
    ] as const,
  },

  // Section 10 — Policy Roadmap, PPPs, Fig 4 & Annex II (PDF p. 6, pp. 40–43, p. 49)
  policy: {
    pillars: [
      { title: 'Social Security & Work-Life Balance', benchmark: 'Kenya NTSA: 8h max / 4h lockout', body: 'Extend NASSIT through flexible contributions suited to irregular earnings; create a distinct gig-worker category; adapt Kenya’s NTSA fatigue caps (8 hours max/day followed by a 4-hour platform lockout).' },
      { title: 'Fair Wages & Bargaining Power', benchmark: 'Living-cost fair pay & transparent fees', body: 'Clarify legal worker status, set fair-pay guidelines factoring operational costs (data, fuel, time), prohibit unfair deductions, mandate transparent fees, and strengthen low-cost dispute resolution.' },
      { title: 'Data Protection & Privacy', benchmark: '2016 Uber breach: 57M records', body: 'Enact a Data Protection Act covering cross-border platform flows, establish an enforcement authority, and require algorithmic transparency on work assignment, pricing, and ratings.' },
    ] as const,
    regulatoryReforms: [
      'Simplify business registration & operations for digital platforms (CAC / Ministry of Trade)',
      'Formulate balanced, gig-friendly labour regulations via tripartite dialogue (Ministry of Labour)',
      'Implement simplified NRA freelancer tax & mobile-money API reporting/remittance',
      'Offer targeted tax holidays for platforms & impact-sourcing firms meeting local youth/women/PWD hiring targets',
      'Provide tax credits for Sierra Leonean SMEs procuring services from local youth gig workers',
      'Grant import duty waivers/reductions on computers & quality smartphones for approved training programmes',
    ] as const,
    ppps: [
      { title: 'Demand-Driven Skills PPPs', body: 'Ministries of Education, DSTI & NYS provide framework and co-funding; platforms supply curricula, trainers, mentorship, and hiring pipelines.' },
      { title: 'Regional “Gig Hubs” / Digital Access Centers', body: 'GoSL provides space/subsidies, telcos supply discounted broadband, and NGOs/private partners manage hubs outside Freetown.' },
      { title: 'Joint Awareness & Ecosystem Campaigns', body: 'Collaborative campaigns legitimizing digital careers for families and educating local SMEs on hiring freelancers.' },
      { title: 'Tailored Gig Financial Products', body: 'Banks, microfinance institutions, and FinTechs offering device loans and working capital underwritten by platform earnings history.' },
      { title: 'Niche Market Pilot Funds', body: 'Co-funded competitions and pilots growing Krio media, regional AI annotation, eco-tourism, and local-content niches.' },
    ] as const,
    roadmap: [
      {
        step: '01',
        horizon: 'Short-Term',
        title: 'Legislate & Collaborate',
        cost: false,
        items: [
          'Amend the Wages & Industrial Relations Act for gig status and adapt Kenya’s NTSA fatigue cap (8h/day max, 4h lockout)',
          'Enact a Data Protection Act (informed by the 2016 Uber 57M-record breach) with algorithmic transparency',
          'Launch a simplified NRA freelancer tax tied to mobile-money APIs and flex NASSIT for irregular earnings',
          'Formalize public-private partnerships across ministries, telcos, and platforms',
        ],
      },
      {
        step: '02',
        horizon: 'Short-Term',
        title: 'Develop Skills',
        cost: false,
        items: [
          'Co-fund employer-led, portfolio-based skills partnerships across MBSSE, DSTI, NYS, and private platforms',
          'Expand existing urban hubs and open regional Gig Hubs outside Freetown',
          'Lower financial and transport barriers through stipends and device-loan schemes',
          'Enforce Universal Design for Learning accessibility for women and persons with disabilities',
        ],
      },
      {
        step: '03',
        horizon: 'Medium-Term',
        title: 'Invest in Infrastructure',
        cost: true,
        items: [
          'Cut mobile data burdens through segmented urban/rural broadband pricing and telco mast collocation',
          'Expand rural solar electrification and strengthen national grid reliability',
          'Reduce laptop, smartphone, and accessible PWD device costs via import duty waivers and earnings-backed FinTech loans',
        ],
      },
      {
        step: '04',
        horizon: 'Long-Term',
        title: 'Adaptability & Ongoing',
        cost: false,
        items: [
          'Run joint awareness campaigns normalizing digital careers for families and local SMEs',
          'Fund niche market pilots in Krio media, regional AI annotation, and eco-tourism',
          'Audit platform worker safety on an ongoing basis and update curricula as AI tools evolve',
        ],
      },
    ] as const,
    stakeholderGroups: [
      { group: 'Group 1', focus: 'Foundations, Power & Enforcement', points: ['Create short-term digital courses for youth', 'Treat digital infrastructure as paramount and reduce internet cost', 'Improve electricity supply', 'Formulate and enforce clear laws and regulations', 'Ensure digital platforms are user-friendly for easy transactions'] },
      { group: 'Group 2', focus: 'PWDs, Taxes, Telcos & SME Hub Loans', points: ['Provide accessible, customized, secure digital devices for PWDs', 'Minimize taxes levied on digital devices for affordability', 'Encourage SMEs to deliver affordable high-bandwidth internet; adopt segmented urban/rural pricing; enforce telco mast collocation', 'Provide zero/low-interest or long-term bank loans for SMEs building Digital Skill Hubs'] },
      { group: 'Group 3', focus: 'Rural Solar & Remote Hubs', points: ['Invest in solar energy to power electricity and internet connectivity in rural areas', 'Open more digital training hubs and platforms in rural and remote districts', 'Create an enabling investment climate for public-private digital connectivity'] },
      { group: 'Group 4', focus: 'Inclusion, Trainers & FinTech Rails', points: ['Guarantee meaningful participation for PWDs', 'Close the shortage of qualified trainers aligned with global trends', 'Solve core infrastructure deficits', 'Build swift and secure payment infrastructure for all FinTech companies'] },
    ] as const,
  },

  // Section 11 — Acronyms (PDF pp. 7–8) & References (PDF pp. 45–46)
  acronyms: [
    ['AI', 'Artificial Intelligence'], ['AU', 'African Union'], ['BPO', 'Business Process Outsourcing'],
    ['BYOD', 'Bring Your Own Device'], ['CAGR', 'Compound Annual Growth Rate'], ['CSO', 'Civil Society Organizations'],
    ['DFID', 'Department for International Development'], ['DSTI', 'Directorate of Science, Technology and Innovation'],
    ['ECOWAS', 'Economic Community of West African States'], ['ETU', 'Eastern Technical University'],
    ['FBC', 'Fourah Bay College'], ['GCP', 'Google Cloud Platform'], ['GDP', 'Gross Domestic Product'],
    ['GNI', 'Gross National Income'], ['GoSL', 'Government of Sierra Leone'], ['ICT', 'Information and Communication Technology'],
    ['ILO', 'International Labour Organization'], ['IMF', 'International Monetary Fund'],
    ['INGOs', 'International Non-Governmental Organizations'], ['IOM', 'International Organization for Migration'],
    ['IPAM', 'Institute of Public Administration and Management'], ['IT', 'Information Technology'],
    ['ITU', 'International Telecommunication Union'], ['KPIs', 'Key Performance Indicators'],
    ['KYC/AML', 'Know Your Customer / Anti-Money Laundering'], ['LCP', 'Local Content Policy'],
    ['LSAC', 'ECOWAS Labour and Social Affairs Commission'], ['MBSSE', 'Ministry of Basic and Senior Secondary Education'],
    ['NASSIT', 'National Social Security and Insurance Trust'], ['NatCA', 'National Communications Authority'],
    ['NEETs', 'Not in Education, Employment, or Training'], ['NGOs', 'Non-Governmental Organizations'],
    ['NHIF', 'National Health Insurance Fund'], ['NMA', 'National Minerals Agency'],
    ['NRA', 'National Revenue Authority'], ['NYS', 'National Youth Service'], ['OCR', 'Optical Character Recognition'],
    ['PCL', 'PCL International'], ['PLWD', 'Persons Living with Disabilities'], ['PPC', 'Pay-Per-Click'],
    ['PPPs', 'Public-Private Partnerships'], ['PWDs', 'Persons with Disabilities'], ['SaaS', 'Software as a Service'],
    ['SEM', 'Search Engine Marketing'], ['SEO', 'Search Engine Optimization'],
    ['SLDTP', 'Sierra Leone Digital Transformation Project'], ['SLePDA', 'Sierra Leone Persons with Disability Agency'],
    ['SMEs', 'Small and Medium-sized Enterprises'], ['SMM', 'Social Media Marketing'],
    ['UBI', 'Universal Basic Income'], ['UDL', 'Universal Design for Learning'],
    ['UI/UX', 'User Interface / User Experience'], ['UNCTAD', 'UN Conference on Trade and Development'],
    ['UNESCO', 'UN Educational, Scientific and Cultural Organization'], ['UNHCR', 'UN High Commissioner for Refugees'],
    ['UNICEF', "UN Children's Fund"], ['WB', 'World Bank'], ['WHO', 'World Health Organization'],
  ] as const,

  references: [
    'Abraham, K. G. and Taylor, S. K. (1996). Firms\' use of outside contractors: Theory and evidence. Journal of Labor Economics, 14(3), pp. 394–424.',
    'Acemoglu, D. and Restrepo, P. (2018). Artificial intelligence, automation, and work. National Bureau of Economic Research.',
    'Aloisi, A. (2016). Commodification of labour in the \'gig economy\': unpacking some legal precautions. Comparative Labor Law & Policy Journal, 37(3), pp. 421–453.',
    'Autor, D. H. (2015). Why are there still so many jobs? The history and future of workplace automation. Journal of Economic Perspectives, 29(3), pp. 3–30.',
    'Barrios, J. M. and Dufour, B. D. (2016). Dry times? The effect of ride-sharing services on alcohol-related traffic fatalities. Journal of Law and Economics, 59(2), pp. 325–351.',
    'Bessen, J. (2019). Automation and jobs: When technology boosts employment. Yale University Press.',
    'Brynjolfsson, E. and McAfee, A. (2014). The second machine age: Work, progress, and prosperity in a time of brilliant technologies. WW Norton & Company.',
    'Burning Glass Technologies (Various years). Reports on skills and the labor market.',
    'Casilli, A. A. (2019). Digital labor studies go global: Towards a decentering of research perspectives. International Journal of Communication, 13, pp. 5783–5801.',
    'CEDEFOP (Various years). Reports on skills and vocational training in Europe.',
    'Chen, M. A. (2012). The informal economy: Definitions, theories, and policies. WIEGO Working Paper (Urban Policies), No. 2.',
    'Cramer, J. and Krueger, A. B. (2016). Disruptive change in the taxi business: The case of Uber. American Economic Review, 106(5), pp. 177–182.',
    'Deloitte (2020). The future of work: Opportunity or threat?',
    'De Lannoy, A., et al. (2019). The labour market and inequality in South Africa: A review of the evidence. SALDRU, University of Cape Town.',
    'De Stefano, V. (2016). The rise of the "just-in-time workforce": On-demand work, crowd employment and labour law. Comparative Labor Law & Policy Journal, 37(3), pp. 471–503.',
    'Drahokoupil, J. and Domonkos, E. (2022). Digital labour platforms and the future of work: Towards decent work in the online world. ETUI Research Paper, 139.',
    'European Commission (Various years). Reports and publications on the impact of AI on the labour market.',
    'Ford, M. (2015). Rise of the robots: Technology and the threat of a jobless future. Basic Books.',
    'Foster, C. and Heeks, R. (2013). Conceptualising inclusive innovation: Modifying systems of innovation frameworks to understand diffusion to low-income markets. European Journal of Development Research, 25(3), pp. 333–355.',
    'Frey, C. B. and Osborne, M. A. (2013). The future of employment: How susceptible are jobs to computerisation? Technological Forecasting and Social Change, 114, pp. 254–280.',
    'Genesis Analytics (2019). Towards a digital workforce: Understanding the building blocks of Kenya\'s gig economy. Nairobi: MercyCorps.',
    'Gig Sector in The African Economy: Frameworks, Challenges and Prospects. SSRN Papers (abstract_id=4769988, accessed 10 April 2025).',
    'Graham, M., Hjorth, I. and Lehdonvirta, V. (2017). Digital labor and development: Transforming global value chains. Routledge.',
    'Hacker, J. S. (2002). The divided welfare state: The battle over social policy in the United States. Cambridge University Press.',
    'Hall, J. V. and Krueger, A. B. (2018). An analysis of the labor market for Uber\'s driver-partners in the United States. ILR Review, 71(5), pp. 1073–1103.',
    'Helsper, E. J. (2021). The digital disconnect: The social causes and consequences of digital inequalities. SAGE Publications.',
    'ILO (Various years). Reports and publications on non-standard employment in Africa. International Labour Organization.',
  ] as const,
} as const;

/**
 * Sierra Leone ID4D Diagnostic (World Bank, October 2025)
 *
 * Single source of truth for the `/library/digital-identity` interactive report,
 * the `/api/library/digital-identity` JSON endpoint, and `/llms-full.txt`.
 *
 * Source-faithful discipline:
 * - Every statistic, fee, institutional entry, legal status, and recommendation is
 *   drawn verbatim from the 79-page World Bank "Sierra Leone ID4D Diagnostic"
 *   (October 2025; consultations Sep–Dec 2024, missions Feb–Apr 2025, validation Apr 2025).
 * - Internal source discrepancies (gender counts p. 53 vs Annex 3 p. 79; missing Table 9
 *   priority cell for Rec 17; 40 Table 9 bullets vs 41 numbered §5 recommendations;
 *   three NIN/card coverage methodologies) are documented transparently.
 */

export type LegalStatus = 'full' | 'partial' | 'none' | 'no-amendment';

export interface IdHeadlineStat {
  readonly code: string;
  readonly key: string;
  readonly stat: string;
  readonly note: string;
  readonly tone: 'civic' | 'brass' | 'terracotta';
  readonly fillPct: number;
}

export interface AgeBracketRecord {
  readonly id: string;
  readonly label: string;
  readonly capture: string;
  readonly total: number;
  readonly female: number;
  readonly male: number;
}

export interface CoverageMethodology {
  readonly id: string;
  readonly source: string;
  readonly metric: string;
  readonly value: string;
  readonly basis: string;
  readonly note: string;
}

export interface HistoryMilestone {
  readonly year: string;
  readonly title: string;
  readonly detail: string;
}

export interface LegalIndicator {
  readonly code: string;
  readonly pillar:
    | 'Governance'
    | 'Data Protection'
    | 'Digital ID Security'
    | 'Inclusion & Accessibility'
    | 'Legal Enforcement';
  readonly practice: string;
  readonly status2016: Exclude<LegalStatus, 'no-amendment'>;
  readonly statusAmended: LegalStatus;
  readonly currentDetail: string;
  readonly amendmentDetail: string;
  readonly remainingGap: string;
}

export interface DraftRegulationSummary {
  readonly id: string;
  readonly name: string;
  readonly status: string;
  readonly summary: string;
  readonly highlights: ReadonlyArray<{ readonly articles: string; readonly detail: string }>;
  readonly limit: string;
}

export interface InstitutionEntry {
  readonly name: string;
  readonly group: 'Policy Makers' | 'Functional Users & System Providers' | 'Coordinating Entities';
  readonly role: string;
}

export interface JourneyStep {
  readonly step: string;
  readonly title: string;
  readonly detail: string;
  readonly wait: string;
  readonly cost?: string;
  readonly friction?: string;
}

export interface MosipPillar {
  readonly num: string;
  readonly title: string;
  readonly summary: string;
}

export interface PublicIdSystem {
  readonly code: string;
  readonly name: string;
  readonly agency: string;
  readonly category: 'Credential' | 'Public Platform';
  readonly integration: 'Live NCRA API' | 'Linked / Emerging' | 'Manual / Siloed';
  readonly scale: string;
  readonly detail: string;
  readonly risk: string;
}

export interface FeeItem {
  readonly service: string;
  readonly localFee: string;
  readonly usdApprox: string;
  readonly note: string;
  readonly barrier: 'none' | 'moderate' | 'high';
}

export interface SectorUseCase {
  readonly id: 'social-protection' | 'agriculture' | 'financial-services';
  readonly label: string;
  readonly eyebrow: string;
  readonly headline: string;
  readonly lede: string;
  readonly keyMetrics: ReadonlyArray<{ readonly stat: string; readonly label: string }>;
  readonly bottlenecks: ReadonlyArray<{ readonly area: string; readonly challenge: string }>;
  readonly momentum: string;
}

export interface RoadmapRecommendation {
  readonly num: number;
  readonly goalNum: 1 | 2 | 3 | 4;
  readonly goalTitle: string;
  readonly improvementArea: string;
  readonly text: string;
  readonly priority: 'High' | 'Medium' | 'Low' | 'Not specified';
  readonly timeframe: 'Immediate' | 'Medium-Term' | 'Long-Term' | 'Not specified';
}

export const digitalIdentityReport = {
  slug: 'digital-identity',
  eyebrow: 'World Bank · Identification for Development (ID4D) · Sierra Leone',
  programme: 'Government of Sierra Leone (MoCTI, NCRA & SLDTP)',
  title: 'Sierra Leone ID4D Diagnostic',
  date: 'October 2025',
  status: 'National ID ecosystem diagnostic',
  lede:
    'Sierra Leone has registered National Identification Numbers for nearly three-quarters of its 8.8 million people, yet only 5% hold a valid National ID card, 527,061 records are duplicates, and public agencies still struggle to verify citizens digitally.',

  // Section 01 — Cover Headline Metrics (pp. 2–3, 14, 33, 55, 79)
  headline: [
    {
      code: 'REG-01',
      key: 'NIN Coverage',
      stat: '73%',
      note: '6.42M citizen NINs of 8.79M population (Findex admin)',
      tone: 'civic',
      fillPct: 73,
    },
    {
      code: 'REG-02',
      key: 'Valid NID Cards',
      stat: '5%',
      note: '455,591 new biometric cards since Jan 2023; prior cards void',
      tone: 'terracotta',
      fillPct: 5,
    },
    {
      code: 'REG-03',
      key: 'Duplicate Records',
      stat: '527K',
      note: '527,061 duplicates worked manually by 3–4 NCRA staff',
      tone: 'terracotta',
      fillPct: 76,
    },
    {
      code: 'REG-04',
      key: 'Card Fee',
      stat: '145 nLe',
      note: 'US$ 6.33 (0.75% of GNI/capita) under 15-yr PPP concession',
      tone: 'brass',
      fillPct: 63,
    },
  ] as readonly IdHeadlineStat[],

  // Section 02 — Country Context & Annex 3 Raw NCRA 2024 Data (pp. 9–16, 33, 53, 79)
  context: {
    population2023: 8_791_092,
    populationFemale: 4_385_407,
    populationMale: 4_405_685,
    citizenNins: 6_423_448,
    totalRecords: 6_952_480,
    totalRecordsFemale: 3_555_857,
    totalRecordsMale: 3_396_623,
    duplicates: 527_061,
    nonCitizens: { total: 24_418, female: 7_612, male: 16_806 },
    nidCards: { total: 455_591, female: 207_306, male: 248_285 },
    ecowasCards: { total: 11_437, female: 3_589, male: 7_848 },
    structuralIndicators: [
      { stat: '8.8M', label: 'Population (2023)', note: '16 ethnolinguistic groups; 16 districts & 190 chiefdoms' },
      { stat: '49%', label: 'Adult Literacy', note: '2022 national literacy rate; forms remain English-only' },
      { stat: '56.8%', label: 'Poverty Rate', note: '2018 SLIHS; exceeds 75% in rural districts' },
      { stat: '12.7', label: 'Africa Infra Index', note: 'Out of 100 (2022), compared with South Africa at 81.7' },
      { stat: '19.9%', label: 'Mobile Internet', note: '19.88% mobile penetration (Q4 2024); 7% fixed broadband' },
      { stat: '25%', label: 'Smartphone Share', note: 'Only 1 in 4 of ~8M phones nationwide is a smartphone' },
    ],
    ageBrackets: [
      {
        id: 'age-5',
        label: 'Age 5',
        capture: 'Biodata only',
        total: 178_900,
        female: 88_524,
        male: 90_376,
      },
      {
        id: 'age-6-11',
        label: 'Ages 6–11',
        capture: 'Biodata + photo',
        total: 952_460,
        female: 475_857,
        male: 476_603,
      },
      {
        id: 'age-12-17',
        label: 'Ages 12–17',
        capture: 'Biodata + photo + biometrics',
        total: 1_083_902,
        female: 545_360,
        male: 538_542,
      },
      {
        id: 'age-18-63',
        label: 'Ages 18–63',
        capture: 'Adults · full biometrics',
        total: 4_345_671,
        female: 2_233_335,
        male: 2_112_336,
      },
      {
        id: 'age-64-plus',
        label: 'Ages 64+',
        capture: 'Retirement age · full biometrics',
        total: 391_546,
        female: 212_781,
        male: 178_765,
      },
    ] as readonly AgeBracketRecord[],
    methodologies: [
      {
        id: 'wb-findex-admin',
        source: 'World Bank Findex Admin (Primary)',
        metric: 'NIN Coverage',
        value: '73%',
        basis: '6,423,448 deduplicated citizen NINs ÷ 8,791,092 UN population (2023)',
        note: 'Global standard used throughout this diagnostic; excludes 527,061 duplicate records and non-citizens.',
      },
      {
        id: 'gosl-admin',
        source: 'Government of Sierra Leone (2025)',
        metric: 'NIN Enrollment',
        value: '95%',
        basis: 'NCRA administrative records ÷ 2021 mid-term census population',
        note: 'Higher percentage because the 2021 mid-term census denominator is smaller than 2023 UN population figures.',
      },
      {
        id: 'findex-survey',
        source: 'Global Findex Survey (2021)',
        metric: 'Physical Card Ownership (15+)',
        value: '61.5%',
        basis: 'Representative national survey of 1,000 citizens aged 15+ before 2023 card invalidation',
        note: 'Measured legacy cards prior to January 2023, when all old National ID cards were invalidated.',
      },
    ] as readonly CoverageMethodology[],
    genderNote:
      'Annex 3 raw NCRA 2024 data shows NIN registration is slightly female-majority (3,555,857 female / 51.1% vs. 3,396,623 male / 48.9%), contrasting with a prose estimate on p. 53. Paid physical cards, however, skew sharply male: 54.5% of National ID cards (248,285 M vs. 207,306 F) and 68.6% of ECOWAS cards (7,848 M vs. 3,589 F).',
    timeline: [
      { year: '2001', title: 'NASSIT Launches', detail: 'Social security cards become Sierra Leone’s most widely recognized functional government ID.' },
      { year: '2008', title: 'National Registration Secretariat', detail: 'Issued 475,000 free, non-biometric national ID cards — the first national ID drive.' },
      { year: '2012', title: 'Biometric Voter Roll', detail: 'National Electoral Commission captures 2.7M biometric voter registrations.' },
      { year: '2016', title: 'Civil Registration Act & 1st ID4D', detail: 'Establishes NCRA to unify civil registration and national identity under one legal mandate.' },
      { year: '2017–22', title: 'Mass NIN Campaigns', detail: 'Two mass registration campaigns and one validation drive scale NIN records past 6M — and introduce 500K+ duplicates.' },
      { year: '2022–23', title: 'PPP Card Concession & Reset', detail: '15-year ID printing concession signed; Smartmatic contract ended; all pre-2023 ID cards invalidated in January 2023.' },
      { year: '2023–25', title: 'MOSIP Pilot & I-CRVS Upgrade', detail: '1,000-record MOSIP pilot completed Feb 2024; MoCTI–NCRA Data Exchange MOU signed May 2024; open-source I-CRVS targeted for Q4 2025.' },
    ] as readonly HistoryMilestone[],
    id4dPrinciples: [
      'Ensure universal access for individuals, free from discrimination',
      'Remove barriers to access and use',
      'Establish a trusted — unique, secure, and accurate — identity',
      'Create a responsive and interoperable platform',
      'Use open standards and prevent vendor and technology lock-in',
      'Protect privacy and agency through system design',
      'Plan for financial and operational sustainability',
      'Safeguard data privacy, security, and user rights via comprehensive legal frameworks',
      'Establish clear institutional mandates and accountability',
      'Enforce legal and trust frameworks through independent oversight and adjudication',
    ] as readonly string[],
  },

  // Section 03 — Legal Gap Audit: Table 3 (p. 24) + Annex 2 (pp. 75–78) + Tables 1, 2, 4, 5 (pp. 20–27)
  legal: {
    summaryCounts: {
      total: 23,
      act2016: { full: 3, partial: 6, none: 14 },
      amended: { full: 6, partial: 3, none: 1, noAmendment: 13 },
    },
    indicators: [
      {
        code: 'L01',
        pillar: 'Governance',
        practice: 'Legal Mandate as ID Authority',
        status2016: 'full',
        statusAmended: 'full',
        currentDetail: 'NCRA is established as the central identity authority (Section 2).',
        amendmentDetail: 'Retains NCRA mandate and expands Board composition (Amendment to Section 3(2)).',
        remainingGap: '“Multipurpose” remains undefined in statute for digital credentials.',
      },
      {
        code: 'L02',
        pillar: 'Governance',
        practice: 'Independent Institutional Oversight',
        status2016: 'none',
        statusAmended: 'none',
        currentDetail: 'No independent oversight body exists to enforce data protection and privacy compliance.',
        amendmentDetail: 'Not addressed in proposed amendments.',
        remainingGap: 'Absence of external oversight increases risks of data misuse.',
      },
      {
        code: 'L03',
        pillar: 'Governance',
        practice: 'Multi-Stakeholder Representation on Governing Body',
        status2016: 'none',
        statusAmended: 'full',
        currentDetail: 'Board members are appointed by the President without multi-stakeholder seats (Section 3(2)).',
        amendmentDetail: 'Expands Board to add the Electoral Commission, Ministry of Information, and a Disability Rights Group (Amendment to Section 3(2)).',
        remainingGap: 'Requires parliamentary passage to take legal effect.',
      },
      {
        code: 'L04',
        pillar: 'Governance',
        practice: 'Rules for Revocation and Appeal',
        status2016: 'none',
        statusAmended: 'no-amendment',
        currentDetail: 'No clear rules on when or how identity credentials can be revoked.',
        amendmentDetail: 'No amendment proposed.',
        remainingGap: 'No defined process for challenging arbitrary revocation of identity credentials.',
      },
      {
        code: 'L05',
        pillar: 'Governance',
        practice: 'Flexibility for Periodic Legislative Review / Amendment',
        status2016: 'none',
        statusAmended: 'no-amendment',
        currentDetail: 'No provision explicitly allowing periodic review to keep pace with technology.',
        amendmentDetail: 'No amendment proposed.',
        remainingGap: 'Legal framework lacks scheduled technological review triggers.',
      },
      {
        code: 'L06',
        pillar: 'Data Protection',
        practice: 'Data Protection Law',
        status2016: 'partial',
        statusAmended: 'no-amendment',
        currentDetail: 'Mandates general data protection (Section 40) but lacks a dedicated data protection statute.',
        amendmentDetail: 'No amendment proposed in the CRA; relies on stalled Draft Data Protection Bill.',
        remainingGap: 'No comprehensive legal framework ensuring data privacy and enforceable security remedies.',
      },
      {
        code: 'L07',
        pillar: 'Data Protection',
        practice: 'Opt-in Consent Requirement / Opt-out Mechanism',
        status2016: 'none',
        statusAmended: 'no-amendment',
        currentDetail: 'Act mandates compulsory registration without requiring explicit consent (Section 14).',
        amendmentDetail: 'No amendment proposed.',
        remainingGap: 'No provision for opt-in or opt-out mechanisms regarding personal data processing.',
      },
      {
        code: 'L08',
        pillar: 'Data Protection',
        practice: 'User Rights',
        status2016: 'none',
        statusAmended: 'partial',
        currentDetail: 'No explicit provisions granting individuals access or correction rights.',
        amendmentDetail: 'Grants individuals the right to access, correct, and update personal records (Amendment to Section 41).',
        remainingGap: 'No clear correction workflow or processing timeframes; users cannot request deletion of personal data.',
      },
      {
        code: 'L09',
        pillar: 'Data Protection',
        practice: 'Breach Notification Requirements',
        status2016: 'partial',
        statusAmended: 'no-amendment',
        currentDetail: 'Section 53 of the 2021 Cybersecurity and Crime Act requires reporting cyber threats/attacks, indirectly covering some breach duties missing from the 2016 Act.',
        amendmentDetail: 'No amendment proposed.',
        remainingGap: 'No dedicated citizen-notification obligation for personal identity data breaches.',
      },
      {
        code: 'L10',
        pillar: 'Data Protection',
        practice: 'Data Minimization and Purpose Limitation',
        status2016: 'none',
        statusAmended: 'no-amendment',
        currentDetail: 'No explicit statutory limits on personal data collection and secondary processing.',
        amendmentDetail: 'No amendment proposed.',
        remainingGap: 'Potential for function creep where identity data is used beyond its intended purpose.',
      },
      {
        code: 'L11',
        pillar: 'Digital ID Security',
        practice: 'Encryption and Secure Storage',
        status2016: 'partial',
        statusAmended: 'no-amendment',
        currentDetail: 'Mandates data protection (Section 40) without specifying encryption standards.',
        amendmentDetail: 'No amendment proposed.',
        remainingGap: 'No legally binding cryptographic or storage standards for biometric and biographic records.',
      },
      {
        code: 'L12',
        pillar: 'Digital ID Security',
        practice: 'Authentication Standards',
        status2016: 'none',
        statusAmended: 'no-amendment',
        currentDetail: 'No provisions requiring multi-factor or tiered authentication standards.',
        amendmentDetail: 'No amendment proposed.',
        remainingGap: 'Relying parties lack statutory authentication assurance tiers.',
      },
      {
        code: 'L13',
        pillar: 'Digital ID Security',
        practice: 'Secure Data Sharing',
        status2016: 'partial',
        statusAmended: 'partial',
        currentDetail: 'Allows agency data exchange without binding security protocols (Section 41(2)).',
        amendmentDetail: 'Introduces clearer rules for secure data sharing with government institutions (Amendment to Section 39).',
        remainingGap: 'No international interoperability framework and no user control over third-party data sharing.',
      },
      {
        code: 'L14',
        pillar: 'Digital ID Security',
        practice: 'Responsibility for Security Failures / Breaches',
        status2016: 'partial',
        statusAmended: 'full',
        currentDetail: 'Covered under Section 65(1)(b) of the 2016 Act and Section 56 of the Cybersecurity and Crime Act.',
        amendmentDetail: 'Increases institutional and officer responsibilities (Amendment to Section 51).',
        remainingGap: 'Requires enactment and active enforcement.',
      },
      {
        code: 'L15',
        pillar: 'Digital ID Security',
        practice: 'Cybersecurity Governance',
        status2016: 'partial',
        statusAmended: 'no-amendment',
        currentDetail: 'Section 4 of the Cybersecurity and Crime Act creates a National Cybersecurity Advisory Council, which is not a proper compliance oversight body.',
        amendmentDetail: 'No amendment proposed.',
        remainingGap: 'No NCRA-specific cybersecurity compliance mechanisms or independent cyber regulator.',
      },
      {
        code: 'L16',
        pillar: 'Inclusion & Accessibility',
        practice: 'Recognition of Stateless Persons, Refugees, or Asylum Seekers',
        status2016: 'none',
        statusAmended: 'full',
        currentDetail: 'No explicit recognition of stateless persons, refugees, or asylum seekers.',
        amendmentDetail: 'Recognizes stateless persons and asylum seekers in the National Identity system (Amendment to Section 29).',
        remainingGap: 'Sierra Leone is also not party to the 1954 or 1961 Statelessness Conventions.',
      },
      {
        code: 'L17',
        pillar: 'Inclusion & Accessibility',
        practice: 'Fee Waivers, e.g., Low-Income Waivers',
        status2016: 'none',
        statusAmended: 'no-amendment',
        currentDetail: 'No statutory fee waivers for low-income or vulnerable individuals.',
        amendmentDetail: 'No amendment proposed.',
        remainingGap: 'Marginalized groups receive no guaranteed financial relief for ID or late-registration fees.',
      },
      {
        code: 'L18',
        pillar: 'Inclusion & Accessibility',
        practice: 'Simplified Registration in Case of Missing Documents',
        status2016: 'none',
        statusAmended: 'no-amendment',
        currentDetail: 'Act includes no alternative methods for verifying identity when birth certificates are missing.',
        amendmentDetail: 'No amendment proposed in the Act (partially addressed via draft Civil Registration Regulation Art. 8–10).',
        remainingGap: 'Individuals without formal breeder documents remain legally vulnerable to exclusion until regulations pass.',
      },
      {
        code: 'L19',
        pillar: 'Inclusion & Accessibility',
        practice: 'Legal Prohibitions Against Discrimination',
        status2016: 'none',
        statusAmended: 'no-amendment',
        currentDetail: 'No explicit anti-discrimination provisions in ID registration.',
        amendmentDetail: 'No amendment proposed.',
        remainingGap: 'Risk of discriminatory access to ID services remains unaddressed in statute.',
      },
      {
        code: 'L20',
        pillar: 'Legal Enforcement',
        practice: 'Accountability / Penalties for ID Fraud',
        status2016: 'full',
        statusAmended: 'full',
        currentDetail: 'Sets penalties for ID fraud and unauthorized record modifications (Section 65).',
        amendmentDetail: 'Increases fraud and tampering penalties (Amendment to Section 51).',
        remainingGap: 'Enforcement depends on cross-agency audit trails.',
      },
      {
        code: 'L21',
        pillar: 'Legal Enforcement',
        practice: 'Appeals and Redress Mechanisms',
        status2016: 'full',
        statusAmended: 'full',
        currentDetail: 'Administrative redress mechanism exists under Section 63.',
        amendmentDetail: 'Introduces a formal appeals pathway up to the High Court (Amendment to Section 50).',
        remainingGap: 'Operationalizing district appeals committees requires sustained funding.',
      },
      {
        code: 'L22',
        pillar: 'Legal Enforcement',
        practice: 'Oversight of Private Sector Use',
        status2016: 'none',
        statusAmended: 'no-amendment',
        currentDetail: 'No provisions regulating private sector involvement in National Identity management.',
        amendmentDetail: 'No amendment proposed.',
        remainingGap: 'No statutory accountability for private companies or vendors handling citizen ID data.',
      },
      {
        code: 'L23',
        pillar: 'Legal Enforcement',
        practice: 'Judicial Oversight',
        status2016: 'none',
        statusAmended: 'partial',
        currentDetail: 'No explicit judicial oversight mechanisms defined.',
        amendmentDetail: 'High Court gains formal appellate role under the new appeals mechanism (Amendment to Section 50).',
        remainingGap: 'Judicial review remains reactive (post-dispute) rather than covering systemic surveillance or data access.',
      },
    ] as readonly LegalIndicator[],
    draftRegulations: [
      {
        id: 'vital-stats',
        name: 'Vital Statistics Regulation',
        status: 'Draft (as of June 2025)',
        summary: 'Designates NCRA as sole publisher of official vital statistics from I-CRVS with anonymization and UN statistical independence rules.',
        highlights: [
          { articles: 'Art. 3–6 & 8', detail: 'Establishes professional independence, impartiality, data quality, and annual vital statistics publication.' },
          { articles: 'Art. 9–11', detail: 'Mandates disaggregated reporting (age, sex, marital status, education, cause of death) on monthly/quarterly/annual cycles.' },
          { articles: 'Art. 17, 19–22', detail: 'Requires anonymization before release, bars direct or indirect re-identification, and mandates technical safeguards.' },
        ],
        limit: 'Grants no explicit user rights or appeal channel to challenge inaccuracies without a Data Protection Act.',
      },
      {
        id: 'civil-reg',
        name: 'Civil Registration Regulation',
        status: 'Draft (as of June 2025)',
        summary: 'Operationalizes I-CRVS procedures across births, deaths, marriages, divorces, adoptions, and breakthroughs in disability and missing-document inclusion.',
        highlights: [
          { articles: 'Art. 6–10', detail: 'Requires interpreters & assistive tech for PWDs; accepts oral applications, affidavits, under-five cards, and community attestations.' },
          { articles: 'Art. 20–24 & 132', detail: 'Creates district-level appeals committees with High Court escalation and grants limited rights to view/correct records.' },
          { articles: 'Art. 25–110', detail: 'Covers 3-month birth window (with humanitarian exceptions), foundlings, verbal autopsies for deaths, and adoption registers.' },
          { articles: 'Art. 150–166', detail: 'Requires formal data-sharing agreements, error reporting by recipients, and confidentiality duties across MOIA & NCRA.' },
        ],
        limit: 'Procedural rather than rights-based; lacks enforceable citizen remedies for data breaches.',
      },
      {
        id: 'nin-nid',
        name: 'NIN & National Identity Card Regulation',
        status: 'Draft (as of June 2025)',
        summary: 'Formalizes the permanent, non-decodable NIN and National ID card lifecycle across public and private relying parties.',
        highlights: [
          { articles: 'Art. 1–7', detail: 'Defines NIN as permanent, valid 150 years, never reassigned after death, and non-decodable so personal data cannot be read from digits.' },
          { articles: 'Art. 9–14', detail: 'Mandates NIN use across public entities (passports, driver’s licenses); bans publishing NINs without legal basis or for direct marketing.' },
          { articles: 'Art. 18–29 & 35', detail: 'Optional cards for ages 5–17; mandatory at age 18; mandates photo, QR code, and fingerprints (with disability exemptions) + 1-month issuance SLA.' },
        ],
        limit: 'Still leaves private-sector oversight and independent regulatory supervision unresolved until broader laws pass.',
      },
    ] as readonly DraftRegulationSummary[],
    missingPillars: [
      {
        title: 'Stalled Draft Data Protection Bill',
        status: 'Drafted 2019 · Pending Parliament',
        detail: 'Responsibility bounced from MOIA to MoCTI to the Ministry of Information & Civic Education, delaying parliamentary review. An upcoming GDPR-modeled ECOWAS data privacy policy and EU/GIZ whole-of-government governance support offer interim scaffolding.',
      },
      {
        title: '2021 Cybersecurity and Crime Act',
        status: 'Criminal-only · Zero NCRA Standards',
        detail: 'Criminalizes fraud and unauthorized access, but imposes no proactive security standards on NCRA and establishes no formal coordination between NCRA and national cybersecurity authorities.',
      },
      {
        title: '2018 Electronic Transactions Act & No Interoperability Law',
        status: 'Lacks E-Signature & Sharing Rules',
        detail: 'Broadly recognizes e-signatures without defining signature tiers, PKI trust anchors, or digital ID e-commerce rules. No statute governs cross-agency data sharing.',
      },
    ],
    conventions: {
      ratified: [
        '1951 Refugee Convention',
        '1989 Convention on the Rights of the Child (CRC)',
        '1966 ICCPR',
        '1969 ICERD',
        '2001 Budapest Cybercrime Convention',
      ],
      notRatified: [
        '1954 & 1961 Statelessness Conventions',
        'Council of Europe Convention 108 / 108+ (Automated Personal Data)',
      ],
    },
    relatedLaws: [
      '2004 Local Government Act',
      '2012 Statistics Sierra Leone Act',
      '2013 Right of Access to Information Act',
      '2016 Constitution of Sierra Leone (Amendment) Act',
      '2016 National Civil Registration Act',
      '2016 National Social Security and Insurance Trust (Amendment) Act',
      '2016 Public Financial Management Act',
      '2016 Public Procurement Act',
      '2016 Sierra Leone Road Safety Authority (Amendment) Act',
      '2018 Electronic Transactions Act',
      '2019 Bank of Sierra Leone Act',
      '2020 Consumer Protection Act',
      '2021 Cybersecurity and Crime Act',
      '2022 National Payment Systems Act',
      '2022 National Telecommunications Authority Act',
      '2022 Public Elections Act',
      '2024 Anti-Money Laundering, CFT & Proliferation Financing Act',
      '2024 Finance Act',
    ] as readonly string[],
  },

  // Section 04 — Policy Stack & Institutional Ecosystem (Table 6 pp. 30–31, Table 7 p. 52)
  institutions: {
    list: [
      { name: 'Bank of Sierra Leone (BSL)', group: 'Policy Makers', role: 'Governs unique-identifier policy for commercial banks and mobile money providers (CDD/AML & fraud prevention).' },
      { name: 'Ministry of Communication, Technology, and Innovation (MoCTI)', group: 'Policy Makers', role: 'Leads digital transformation policy, Government Enterprise Architecture, Digital Government Bill, and cross-government ID coordination.' },
      { name: 'Ministry of Finance (MoF)', group: 'Policy Makers', role: 'Aligns national development financing for National ID rollout and related systems.' },
      { name: 'Ministry of Planning and Economic Development (MoPED)', group: 'Policy Makers', role: 'Aligns capital investments — including the ID ecosystem — with MTNDP (2024–2030) priorities.' },
      { name: 'Ministry of Transport and Aviation', group: 'Policy Makers', role: 'Sets transport safety policy including linking driver’s licenses and vehicle permits to National ID.' },
      { name: 'National Communications Authority (NatCA)', group: 'Policy Makers', role: 'Regulates the telecom sector, which uses National ID for SIM and customer identification.' },
      { name: 'Statistics Sierra Leone (StatSL)', group: 'Policy Makers', role: 'Sets policy for national and vital statistics derived from the CRVS system.' },

      { name: 'Ministry of Basic and Senior Secondary Education (MBSSE)', group: 'Functional Users & System Providers', role: 'Requires NIN and birth certificates for school enrollment.' },
      { name: 'Ministry of Employment, Labour and Social Security (MELSS)', group: 'Functional Users & System Providers', role: 'Manages social protection programmes and labour databases that can adopt NIN.' },
      { name: 'Ministry of Finance (Payroll / IFMIS)', group: 'Functional Users & System Providers', role: 'Uses NIN to manage public-servant and elected-official payroll and wage-bill integrity.' },
      { name: 'Ministry of Health (MoH)', group: 'Functional Users & System Providers', role: 'Records births and certifies causes of death feeding birth and death certificates.' },
      { name: 'Ministry of Internal Affairs (Immigration Dept.)', group: 'Functional Users & System Providers', role: 'Issues passports using NIN to verify citizen identities during application.' },
      { name: 'National Electoral Commission (NEC / ECSL)', group: 'Functional Users & System Providers', role: 'Registers voters and issues Voter ID cards verified against NIN.' },
      { name: 'National Revenue Authority (SLRA)', group: 'Functional Users & System Providers', role: 'Assesses and collects taxes; uses NIN as a unique taxpayer identifier.' },
      { name: 'National Social Security and Insurance Trust (NASSIT)', group: 'Functional Users & System Providers', role: 'Issues widely accepted NASSIT cards and manages social security records linked to NIN.' },
      { name: 'Statistics Sierra Leone (Data Production)', group: 'Functional Users & System Providers', role: 'Produces anonymized, summarized national demographic datasets from vital statistics.' },
      { name: 'Sierra Leone Road Safety Authority (SLRSA)', group: 'Functional Users & System Providers', role: 'Uses NIN via live NCRA API to issue driver’s licenses and vehicle permits.' },
      { name: 'Mobile Network Operators (MNOs)', group: 'Functional Users & System Providers', role: 'Accept NIN among approved IDs for SIM registration and mobile money onboarding.' },
      { name: 'Commercial Banks', group: 'Functional Users & System Providers', role: 'Accept NIN among approved IDs for bank account opening and eCDD.' },

      { name: 'Ministry of Social Welfare, Gender & Children’s Affairs', group: 'Coordinating Entities', role: 'Coordinates with NCRA and MoH to reach vulnerable groups, women, and youth.' },
      { name: 'Ministry of Local Government & Rural Development', group: 'Coordinating Entities', role: 'Coordinates with NCRA and MAFS to link land plots to owners’/residents’ NINs.' },
      { name: 'Ministry of Agriculture and Food Security (MAFS)', group: 'Coordinating Entities', role: 'Coordinates with NCRA to issue NINs via the Digital Farmer Registry and geolocated plots.' },
      { name: 'National Commission for Social Action (NaCSA)', group: 'Coordinating Entities', role: 'Coordinates NIN verification for social safety net beneficiary payments.' },
      { name: 'Office of the Administrator & Registrar General (OARG)', group: 'Coordinating Entities', role: 'Validates divorces and annulments reflected in the CRVS system.' },
      { name: 'Sierra Leone Police (SLP)', group: 'Coordinating Entities', role: 'Coordinates with NCRA to verify persons of interest and victims in civil and criminal cases.' },
      { name: 'Republic of Sierra Leone Armed Forces (RSLAF)', group: 'Coordinating Entities', role: 'Coordinates with NatCA on cybersecurity and informs NCRA on protocols.' },
      { name: 'Right to Access Information Commission (RAIC)', group: 'Coordinating Entities', role: 'Coordinates with NCRA so public-inquiry data is released properly anonymized.' },
    ] as readonly InstitutionEntry[],
    mousEstablished: [
      'Bank of Sierra Leone',
      'Centre for Global Health Research',
      'Electoral Commission for Sierra Leone',
      'Ministry of Agriculture and Food Security',
      'Ministry of Communication, Technology, and Innovation',
      'Ministry of Health',
      'Ministry of Labor',
      'National Commission for Social Action',
      'National Elections Watch',
      'National Social Security and Insurance Trust',
      'National Telecommunications Authority',
      'Sierra Leone Housing Corporation',
      'Sierra Leone Immigration Department',
      'Sierra Leone Police',
      'Sierra Leone Postal Services',
      'Sierra Leone Revenue Authority',
      'Sierra Leone Road Safety Authority',
      'Sierra Leone Students Loan Scheme',
      'Statistics Sierra Leone',
      'The Financial Intelligence Unit',
      'The Judiciary of the Republic of Sierra Leone',
    ] as readonly string[],
    mousPending: ['Ministry of Lands'] as readonly string[],
  },

  // Section 05 — CRVS & Dual Citizen Journeys (pp. 34–39, 43–46; Figs 2 & 3)
  journeys: {
    crvsStats: [
      { stat: '10%', label: 'Paper Archive Digitized', note: 'Records dating to late 1800s face water, insect, rodent & tampering risks' },
      { stat: '<5%', label: 'Connected Health Facilities', note: 'Only 58 of 1,200+ facilities have NCRA VIU desks; 1,633 tablets unlinked' },
      { stat: '<13%', label: 'Deaths Registered', note: '2–3 doctors/district hospital, low ICD-10/11 training, Oslo-hosted HMIS unlinked' },
      { stat: '3 wk–2 mo', label: 'Name-Change Backlog', note: 'Only NCRA Director General can sign changes — prompting citizens to re-register' },
    ],
    birthJourney: [
      {
        step: '1a–1d',
        title: 'Four Entry Scenarios',
        detail: 'Born at one of 58 NCRA-connected facilities (0–4 hrs); born at an unconnected facility (paper slip, up to 1 day); home birth / never registered at local NCRA office (within 90 days free); or lost/destroyed certificate requiring alternative proof.',
        wait: '0 hrs – 6 days (lost archive)',
        friction: '95%+ of health facilities lack NCRA desks; lost certificates trigger a 3–6 day manual search through fragile paper ledgers.',
      },
      {
        step: '2 / 3',
        title: 'Application or Certified Copy Request',
        detail: 'Parent, guardian, or applicant visits local NCRA office with supporting records and completes either a first-time birth certificate application or a replacement form.',
        wait: '0–4 hrs',
        friction: 'Single-officer manual entry with no second data checker causes frequent name and date-of-birth spelling errors.',
      },
      {
        step: '4',
        title: 'Penalty Fee Payment (If Late / Replacement)',
        detail: 'Free within 90 days of birth. Delayed (>90 days) or late (>1 year) registrations and replacements require paying SLRA cashier via cash, bank transfer, or mobile money.',
        wait: '0–1 hr',
        cost: 'Free (≤90d) · 20,000–50,000 Le late/delayed',
        friction: 'Mobile money options vary outside NCRA HQ; penalties discourage poor rural families from regularizing records.',
      },
      {
        step: '5',
        title: 'Print & Collect Certificate',
        detail: 'Birth certificate or certified copy is printed and handed to the applicant.',
        wait: 'Included once approved',
        cost: 'Included with registration',
      },
    ] as readonly JourneyStep[],
    nidJourney: [
      {
        step: '0',
        title: 'Obtain Birth Certificate (Prerequisite)',
        detail: 'Applicants arriving without a birth certificate (or passport, old ID, chief attestation, or JP affidavit) are sent to the Directorate of Births & Deaths first.',
        wait: '1 day – 6 months',
        friction: 'The single biggest upstream trap: missing birth records can stall an ID application for months.',
      },
      {
        step: '1',
        title: 'In-Person Application at NCRA Office',
        detail: 'No registration in absentia. Applicant visits one of 4 Freetown offices or a district office; officer enters paper or verbal answers into the NID database.',
        wait: '0–4 hrs',
        friction: 'Rural residents often face up to a full day of travel plus overnight stays to reach a district office.',
      },
      {
        step: '2a / 2b',
        title: 'Free NIN — Optional Paid Card',
        detail: 'NCRA creates a free NIN and receipt (Step 2a). Citizens wanting a physical National ID card pay the SLRA cashier desk (Step 2b).',
        wait: '0–1 hr',
        cost: 'NIN Free · Card 145 nLe ($6.33) · Non-national 2,005 nLe ($87.56)',
        friction: '93% of NIN holders stop at Step 2a and never buy the 145 nLe physical card.',
      },
      {
        step: '3',
        title: 'Biometrics & Photo Capture',
        detail: 'Officer captures all 10 fingerprints (ages 12+) and facial photo (ages 6+), issuing an 18-digit sequential application number.',
        wait: '0–1 hr',
        friction: 'Aging legacy Smartmatic VIU capture kits are failing after the 2022 contract exit.',
      },
      {
        step: '4',
        title: 'Mobile OTP Verification',
        detail: 'NCRA sends a One-Time Password to the applicant’s phone to verify biodata before transmitting to the central server.',
        wait: '0–1 hr',
        friction: 'Citizens without a phone must bring a phone owner who stays with them through the entire process.',
      },
      {
        step: '5',
        title: 'Central Printing & SMS Notice',
        detail: 'SMS confirms receipt within 72 hours. All cards are printed centrally in Freetown and shipped in weekly batches to district offices.',
        wait: '<72 hrs notice + weekly district batch',
        friction: 'Centralized printing prevents same-day issuance in districts; rural applicants must make a second journey.',
      },
      {
        step: '6',
        title: 'In-Person Card Pickup',
        detail: 'Applicant returns to the NCRA office with registration receipt and re-verifies identity via mobile OTP to collect the physical card.',
        wait: '0–1 hr',
        friction: 'Inactive SIMs recycled after 90 days can break pickup OTP verification.',
      },
    ] as readonly JourneyStep[],
  },

  // Section 06 — Technical Architecture, MOSIP Readiness & Security (pp. 39–43, 51–53; Box 5)
  architecture: {
    strengths: [
      { title: 'Tier 3 NCRA Data Center', detail: '99.982% uptime spec, multiple 4 TB servers, grid power + two 5,000L 150kV diesel generators, 24h military guard, biometric access, and weekly backups (instituted after a 2017 data-loss incident).' },
      { title: 'Capable In-House IT Cadre', detail: '170+ staff in Freetown, 90+ across Western Area, 5–20 per district office, plus 80 contractors building and maintaining core applications in-house.' },
      { title: 'Live Bilateral Verification API', detail: 'NCRA owns and operates an encrypted API serving MDAs via bilateral MOUs at 5 nLe (~US$ 0.20) per verification request, with field-scoped access planned in I-CRVS.' },
      { title: 'Validated MOSIP Pilot (Feb 2024)', detail: 'Cloud-hosted AWS pilot with IIITB migrated 500 existing records and enrolled 500 new citizens — validating pre-registration, offline/online sync, automated deduplication, vendor-neutral biometrics, and eSignet auth.' },
    ],
    vulnerabilities: [
      { title: 'No Disaster Recovery (DR) Site', detail: 'Single-site concentration leaves national identity continuity exposed without an off-site failover replica.' },
      { title: 'No National PKI / Root CA', detail: 'Without Public Key Infrastructure, digitally signed offline QR credentials and high-assurance e-signatures cannot be cryptographically verified.' },
      { title: 'Smartmatic Exit & Failing Kits', detail: 'Contract terminated in 2022 to end vendor lock-in, but data out-migration is incomplete and field VIU kits are deteriorating; report suggests temporary reactivation strictly for clean out-migration.' },
      { title: 'Manual Deduplication Bottleneck', detail: '527,061 duplicate records are worked via daily batch runs and just 3–4 human adjudicators; I-CRVS lacks funding for an automated deduplication module.' },
      { title: 'Unassessed Relying-Party Security', detail: 'Minimum cybersecurity requirements for API-connected agencies are unverified, and paper CRVS shelves remain exposed to physical loss and tampering.' },
    ],
    mosipPillars: [
      { num: '01', title: 'Technology Infrastructure', summary: 'Cloud-agnostic, containerized stack supporting on-prem & cloud, redundant connectivity, PKI integration, and offline auth for low-connectivity districts.' },
      { num: '02', title: 'Data Migration & Credential Issuance', summary: 'Secure migration of 6.95M NCRA records with integrity checks, standardized formats, and digitally signed QR credentials.' },
      { num: '03', title: 'Authentication & Verification', summary: 'Online verification (eCDD, social protection, finance) paired with offline digitally signed QR checks and consent-driven sharing.' },
      { num: '04', title: 'Security, Privacy & Data Protection', summary: 'Privacy-by-design, minimal data collection, encryption, user consent/opt-out controls, real-time monitoring, and grievance redress.' },
      { num: '05', title: 'Biometric Subsystem Readiness (ABIS)', summary: 'Audit NCRA’s ABIS for quality and open template compliance; deploy automated deduplication to resolve the 527K backlog.' },
      { num: '06', title: 'Interoperability & Service Enablement', summary: 'API-driven data exchange aligned with MoCTI’s May 2024 Government Data Exchange Layer across 20+ ministries.' },
      { num: '07', title: 'Governance & Policy Alignment', summary: 'Enforce user rights, opt-out provisions, independent institutional oversight, and formal dispute resolution.' },
      { num: '08', title: 'Technical & Operational Capacity', summary: 'Grow NCRA engineering capacity in security architecture, PKI, cloud/on-prem ops, MOSIP customization, QA, and biometric audits.' },
    ] as readonly MosipPillar[],
    mosipActionSteps: [
      'Conduct a formal MOSIP Technical Readiness Assessment.',
      'Develop target architecture and deploy scalable open-source infrastructure.',
      'Validate and upgrade the biometric database (ABIS) and clear duplicates.',
      'Migrate NCRA identity data with integrity verification.',
      'Deploy QR code, biometric, and offline authentication layers.',
      'Enable standardized API-based data exchange via MoCTI’s Data Exchange Layer.',
      'Build a dedicated internal engineering & operations team for long-term sustainability.',
    ] as readonly string[],
  },

  // Section 07 — Ten Public Identity Systems (§3.3 pp. 46–51, Box 6)
  publicSystems: [
    {
      code: 'SYS-01',
      name: 'Driver’s Licenses',
      agency: 'SLRSA',
      category: 'Credential',
      integration: 'Live NCRA API',
      scale: '17 decentralized sites · 1,110–1,700 Le digital bank payment',
      detail: 'Verifies applicant NIN in real time against NCRA’s API with encrypted logs and officer audit trails.',
      risk: 'Legacy duplicate licenses persist and formal revocation rules remain undefined.',
    },
    {
      code: 'SYS-02',
      name: 'Tax Administration (ITAS)',
      agency: 'SLRA',
      category: 'Public Platform',
      integration: 'Live NCRA API',
      scale: 'NIN mandatory for Taxpayer Identification Number (TIN)',
      detail: 'Runs live NCRA API verification checking full name, date of birth, and mother’s maiden name.',
      risk: 'Name spelling discrepancies between NCRA and tax records can stall registration.',
    },
    {
      code: 'SYS-03',
      name: 'NASSIT Cards',
      agency: 'NASSIT',
      category: 'Credential',
      integration: 'Linked / Emerging',
      scale: 'Most widely recognized gov ID · 6 fingerprints + 2 irises + AFIS',
      detail: 'API linkage with NCRA was recently established, though NIN is not yet NASSIT’s primary unique key.',
      risk: 'Parallel biometric enrollment duplicates effort across social security and national ID.',
    },
    {
      code: 'SYS-04',
      name: 'Voter ID Cards',
      agency: 'NEC / ECSL',
      category: 'Credential',
      integration: 'Linked / Emerging',
      scale: 'Free nationwide · accepts chief & community attestations',
      detail: 'Linked to NID registry; because it is free and accessible, ~40% of Tier 1 mobile money users rely on it instead of a National ID card.',
      risk: 'Not designed as a continuous multi-sector foundational credential between election cycles.',
    },
    {
      code: 'SYS-05',
      name: 'National Passports',
      agency: 'MOIA Immigration',
      category: 'Credential',
      integration: 'Manual / Siloed',
      scale: '400–500/day · Freetown-only · 4 approval officers · 3–4 wk waits',
      detail: '10 nLe paper form + physical jacket workflow with USD-pegged NatPage vendor fee; anecdotal reports of unofficial payments.',
      risk: 'Outsourced private vendor owns hardware/staff and citizen data ownership is legally unclear.',
    },
    {
      code: 'SYS-06',
      name: 'Labour Cards & LMIS',
      agency: 'MELSS',
      category: 'Credential',
      integration: 'Manual / Siloed',
      scale: 'Manual cards · Excel job board tracking 500K youth jobs',
      detail: 'Tracks domestic employment programmes without automated NIN authentication.',
      risk: 'Manual spreadsheets prevent de-duplicated beneficiary tracking across training and jobs.',
    },
    {
      code: 'SYS-07',
      name: 'Social Protection Registry (SPRINT)',
      agency: 'NaCSA',
      category: 'Public Platform',
      integration: 'Manual / Siloed',
      scale: '600K+ SSN beneficiaries since 2014 + 75K COVID households',
      detail: 'Household and beneficiary targeting registry for cash transfers; grievance module currently inactive.',
      risk: 'Lack of live NCRA/CRVS linkage prevents real-time death updates and forces CDD waivers for mobile money.',
    },
    {
      code: 'SYS-08',
      name: 'Child Protection & GBV (PRIMERO / GBvIMS)',
      agency: 'MoGCA',
      category: 'Public Platform',
      integration: 'Manual / Siloed',
      scale: 'Active in Kailahun, Bo & Western Area',
      detail: 'Tracks child-protection and gender-based violence cases; NIN entry is optional.',
      risk: 'Zero interoperability with NCRA or Sierra Leone Police slows protective case coordination.',
    },
    {
      code: 'SYS-09',
      name: 'Health Systems (DHIS2 & HMIS)',
      agency: 'MoH',
      category: 'Public Platform',
      integration: 'Manual / Siloed',
      scale: '1,200+ facilities · 1,633 unlinked tablets · Oslo-hosted DHIS2',
      detail: 'Facility data moves from handwritten books to chiefdom Excel sheets; EMR–NID integration is in early testing.',
      risk: 'Disconnected birth/death notifications keep death registration below 13% nationwide.',
    },
    {
      code: 'SYS-10',
      name: 'Government Payroll (IFMIS)',
      agency: 'Ministry of Finance',
      category: 'Public Platform',
      integration: 'Manual / Siloed',
      scale: 'National civil service & elected-official wage bill',
      detail: 'Runs manual monthly/quarterly NIN batch checks rather than automated API verification against NCRA and death records.',
      risk: 'Without automated live verification, systemic controls against ghost workers remain weak.',
    },
  ] as readonly PublicIdSystem[],

  // Section 08 — Fees, PPP Printing Concession & Exclusion Barriers (pp. 14, 53–55, 69–70)
  exclusion: {
    fees: [
      { service: 'Birth / Death Registration (≤90 days)', localFee: 'Free', usdApprox: '$0.00', note: 'CSOs recommend extending the free window to at least 1 year.', barrier: 'none' },
      { service: 'National Identification Number (NIN)', localFee: 'Free', usdApprox: '$0.00', note: 'Assigned free in person at NCRA offices; paper receipt only.', barrier: 'none' },
      { service: 'Late Birth / Death Registration (90d–12m)', localFee: '20,000 Le', usdApprox: '~$1.01', note: 'Functions as a penalty fee (old Leones as cited in PDF).', barrier: 'moderate' },
      { service: 'Delayed Registration (>1 year)', localFee: '50,000 Le', usdApprox: '~$2.53', note: 'Discourages poor rural families from regularizing missed births.', barrier: 'moderate' },
      { service: 'National ID Card (Citizen · 1st or Replacement)', localFee: '145 nLe', usdApprox: '$6.33', note: '0.75% of GNI per capita; driven by 15-yr PPP concession (30–70 split).', barrier: 'high' },
      { service: 'ECOWAS Biometric ID (Citizen)', localFee: '245 nLe', usdApprox: '$10.70', note: 'Only 11,437 issued nationwide (68.6% male).', barrier: 'high' },
      { service: 'ECOWAS ID (Non-Citizen)', localFee: '405 nLe', usdApprox: '$17.68', note: 'For ECOWAS nationals resident in Sierra Leone.', barrier: 'high' },
      { service: 'Non-National Resident ID', localFee: '2,005 nLe', usdApprox: '$87.56', note: 'For non-ECOWAS foreign residents.', barrier: 'high' },
      { service: 'NCRA Bilateral API Query (MDA)', localFee: '5 nLe / call', usdApprox: '~$0.20', note: 'Charged to government MDAs per bilateral verification request.', barrier: 'moderate' },
    ] as readonly FeeItem[],
    barriers: [
      {
        num: '01',
        title: 'Distance, Travel Time & Indirect Costs',
        stat: '16 districts · 4,549 km² avg',
        body: 'With services concentrated in Freetown and district capitals rather than 190 chiefdoms (~500 km² avg), rural citizens, new parents, and persons with disabilities face up to a full day’s travel plus overnight stays — twice when collecting printed cards. Current mobile kits mostly serve formal employers like embassies and security firms.',
      },
      {
        num: '02',
        title: '15-Year PPP Card Fee & Gender Gap',
        stat: '145 nLe · 45.5% F card share',
        body: 'A 2023 15-year printing concession (30–70 profit split) pushes full capital recovery onto citizen fees — contrary to global ID4D pricing practice. While women hold 51.1% of free NIN records, they hold only 45.5% of paid National ID cards and 31.4% of ECOWAS cards.',
      },
      {
        num: '03',
        title: 'Lost Breeder Documents & Civil-War Gaps',
        stat: 'Only 10% archives digitized',
        body: 'Many citizens lack birth certificates, exact birth years, or parents’ identifying details due to conflict loss and un-digitized paper ledgers — making the draft Civil Registration Regulation’s alternative-proof clauses (affidavits, under-five cards, community attestations) vital.',
      },
      {
        num: '04',
        title: 'Literacy, Language & Spelling Mismatches',
        stat: '49% adult literacy · 16 languages',
        body: 'English-only registration forms and single-officer transcription create spelling mismatches across agencies — blocking bank eCDD checks and trapping citizens in 3-week to 2-month HQ name-correction queues.',
      },
      {
        num: '05',
        title: 'Payment Friction & Thin Public Trust',
        stat: 'No Data Protection Act',
        body: 'Inconsistent mobile-money payment desks outside HQ add friction, while data mismatches, cybersecurity concerns, and fear of API “backdoor” access erode trust in sharing personal details.',
      },
    ],
  },

  // Section 09 — Priority Sector Use Cases (§4.1–4.3 pp. 56–64, Table 8)
  sectors: [
    {
      id: 'social-protection',
      label: 'Social Protection',
      eyebrow: 'Sector 01 · NaCSA & Social Safety Net',
      headline: 'Cash transfers still run largely analog — and beneficiaries lack the cards mobile money requires.',
      lede: 'Sierra Leone’s flagship Social Safety Net has reached over 600,000 extremely poor people since 2014 plus 75,000 informal-worker households during COVID-19. Without integrated NIN verification, NaCSA faces duplicate claims, manual volunteer data handling, and mobile-money KYC waivers.',
      keyMetrics: [
        { stat: '600K+', label: 'Extremely poor reached since 2014' },
        { stat: '75K', label: 'Informal COVID expansion households' },
        { stat: '<13%', label: 'Deaths registered (blocks benefit exit)' },
      ],
      bottlenecks: [
        { area: 'Targeting', challenge: 'SPRINT cannot cross-check comprehensive national databases because systems are not interoperable with NID.' },
        { area: 'Registration', challenge: 'Mostly analog intake accepting assorted IDs; no online self-registration; volunteers handle sensitive beneficiary data.' },
        { area: 'Payments & CDD', challenge: 'NaCSA must request Customer Due Diligence waivers for mobile-money payouts because vulnerable recipients lack NID cards; a planned voice-recognition e-voucher is unlinked to NID.' },
      ],
      momentum: 'Stakeholders emphasize “sanitizing” NCRA’s duplicate records and connecting death registration before automating full SPRINT–NID verification.',
    },
    {
      id: 'agriculture',
      label: 'Agriculture (Feed Salone)',
      eyebrow: 'Sector 02 · MAFS & Digital Farmer Registry',
      headline: 'More than half of Sierra Leone farms — yet only 30% of piloted farmers had a NIN and 60% lacked a phone.',
      lede: 'Feed Salone depends on reaching real farmers with fertilizer, seeds, extension services, and climate insurance. Paper lists and decennial censuses fail to uniquely link farmers to their plots, while shared phones distorted the 2022–2025 e-voucher pilot.',
      keyMetrics: [
        { stat: '>50%', label: 'Share of population farming' },
        { stat: '30%', label: 'Had a NIN in 50K MAFS–NCRA pilot' },
        { stat: '60%', label: 'Piloted farmers had no phone number' },
        { stat: '3.9M', label: 'Target scale for Digital Farmer Registry' },
      ],
      bottlenecks: [
        { area: 'Farmer Registry & Census', challenge: 'StatSL conducts agricultural censuses only every 10 years; naming conventions and customary land tenure make linking individuals to plots difficult.' },
        { area: 'Input E-Vouchers', challenge: '2022–2025 USSD OTP pilot reached 90,000+ farmers, but shared family/village phones created duplicate claims and exclusion.' },
      ],
      momentum: 'MAFS’s Digital Farmer Registry (launching end-2025, scaling toward 3.9M people) will pair NCRA NIN referrals with biometrics and geolocated plots — alongside UNCDF agri-insurance (2025) and AfriCell’s pay-over-time smartphone scheme.',
    },
    {
      id: 'financial-services',
      label: 'Digital Financial Services',
      eyebrow: 'Sector 03 · Banks, Mobile Money & Instant Switch',
      headline: 'Only 3 million of 8.8 million people are financially included, and 40% of mobile money users sit stuck in Tier 1.',
      lede: 'Sierra Leone’s national instant payments switch (scheduled end-2025) makes NIN mandatory, yet commercial banks and MNOs struggle to verify customers against NCRA records filled with “undefined” addresses and spelling mismatches.',
      keyMetrics: [
        { stat: '3M / 8.8M', label: 'Financially included citizens' },
        { stat: '23%', label: 'Ever made a digital payment' },
        { stat: '~40%', label: 'Mobile money users stuck in Tier 1' },
        { stat: '70%', label: 'Bank agents concentrated in Freetown' },
      ],
      bottlenecks: [
        { area: 'Remote Onboarding (eCDD)', challenge: 'Commercial bank API checks stall on mismatched names, phone numbers, and “undefined” street addresses in NCRA data; <1,000 branches/POS/ATMs and 700 agents sit 70% in Freetown.' },
        { area: 'Tier-1 Ceiling & Inclusion Gaps', challenge: 'An 8-point gender gap and 17-point urban–rural gap persist; ~40% of mobile money wallets stay in low-limit Tier 1 using Voter IDs rather than NINs.' },
        { area: 'SIM Recycling & Privacy Risk', challenge: 'Inactive SIMs are recycled after 90 days, breaking OTP authentication — while MNOs are drawn into 80–90% of criminal investigations with no Data Protection Act in place.' },
      ],
      momentum: 'Mandating NIN on the end-2025 national instant payments switch and cleaning NCRA’s API fields can unlock credit registries, tax integration, and higher-tier mobile wallets nationwide.',
    },
  ] as readonly SectorUseCase[],

  // Section 10 — Actionable Roadmap: All 41 Recommendations (Table 9 pp. 65–68 + §5.1–5.4 pp. 69–72)
  roadmap: {
    goals: [
      { num: 1 as const, short: 'Enabling Environment', title: 'Address constraints in the enabling environment', count: 10 },
      { num: 2 as const, short: 'Universal Access', title: 'Ensure universal access to birth registration and ID', count: 14 },
      { num: 3 as const, short: 'System Robustness', title: 'Strengthen robustness, resilience, and administration of CR and ID systems', count: 12 },
      { num: 4 as const, short: 'Interoperability & Auth', title: 'Expand and standardize interoperability and digital verification', count: 5 },
    ],
    sourceNote:
      'Numbering follows §5.1–5.4 (41 recommendations). Table 9 merges Recs 4 & 5 into one High/Immediate bullet and omits a Priority/Timeframe cell for Rec 17 — preserved here as “Not specified” rather than guessed.',
    recommendations: [
      // Goal 1 (Recs 1–10)
      { num: 1, goalNum: 1, goalTitle: 'Address constraints in the enabling environment', improvementArea: 'Complete 2016 Civil Registration Act Updates', text: 'Refine proposed ID legal updates to address remaining gaps with global good practices.', priority: 'High', timeframe: 'Immediate' },
      { num: 2, goalNum: 1, goalTitle: 'Address constraints in the enabling environment', improvementArea: 'Complete 2016 Civil Registration Act Updates', text: 'Adopt revised Civil Registration Act and proposed regulations (and Draft Data Protection Bill).', priority: 'High', timeframe: 'Immediate' },
      { num: 3, goalNum: 1, goalTitle: 'Address constraints in the enabling environment', improvementArea: 'Complete 2016 Civil Registration Act Updates', text: 'Adopt legal provisions to reduce or eliminate fees for late birth registration, lost/destroyed birth certificate replacement, record rectification, and vital-event copies.', priority: 'High', timeframe: 'Immediate' },
      { num: 4, goalNum: 1, goalTitle: 'Address constraints in the enabling environment', improvementArea: 'Strengthen cybersecurity, data protection & data sharing', text: 'Pass draft data protection legislation.', priority: 'High', timeframe: 'Immediate' },
      { num: 5, goalNum: 1, goalTitle: 'Address constraints in the enabling environment', improvementArea: 'Strengthen cybersecurity, data protection & data sharing', text: 'Implement Cybersecurity Act provisions and strengthen them with ID-specific regulations as necessary.', priority: 'High', timeframe: 'Immediate' },
      { num: 6, goalNum: 1, goalTitle: 'Address constraints in the enabling environment', improvementArea: 'Strengthen cybersecurity, data protection & data sharing', text: 'Implement a government-wide data classification framework.', priority: 'High', timeframe: 'Immediate' },
      { num: 7, goalNum: 1, goalTitle: 'Address constraints in the enabling environment', improvementArea: 'Strengthen cybersecurity, data protection & data sharing', text: 'Develop and implement data-sharing protocols or regulations for ID.', priority: 'High', timeframe: 'Medium-Term' },
      { num: 8, goalNum: 1, goalTitle: 'Address constraints in the enabling environment', improvementArea: 'Strengthen cybersecurity, data protection & data sharing', text: 'Develop minimum cybersecurity systems requirements for all relying parties.', priority: 'High', timeframe: 'Immediate' },
      { num: 9, goalNum: 1, goalTitle: 'Address constraints in the enabling environment', improvementArea: 'Improve whole-of-government coordination', text: 'MoCTI strengthens coordination by establishing an interministerial coordinating body for ID implementation and data sharing across sectors.', priority: 'High', timeframe: 'Immediate' },
      { num: 10, goalNum: 1, goalTitle: 'Address constraints in the enabling environment', improvementArea: 'Improve whole-of-government coordination', text: 'MoCTI conducts public consultations to identify bilateral ministerial coordination areas that grow NIN coverage and public-service use.', priority: 'Medium', timeframe: 'Immediate' },

      // Goal 2 (Recs 11–24)
      { num: 11, goalNum: 2, goalTitle: 'Ensure universal access to birth registration and ID', improvementArea: 'Reduce geographic and literacy barriers', text: 'Re-implement “catch-up” registration programmes in schools so schools can register children and distribute certificates or parents can complete simplified registration at school.', priority: 'High', timeframe: 'Immediate' },
      { num: 12, goalNum: 2, goalTitle: 'Ensure universal access to birth registration and ID', improvementArea: 'Reduce geographic and literacy barriers', text: 'Explore co-location partnerships and routine registration clinics with relying parties at government facilities outside Freetown.', priority: 'High', timeframe: 'Medium-Term' },
      { num: 13, goalNum: 2, goalTitle: 'Ensure universal access to birth registration and ID', improvementArea: 'Reduce geographic and literacy barriers', text: 'Make select ID and civil registration services available at chiefdom and ward levels per the 2016 Civil Registration Act.', priority: 'Medium', timeframe: 'Long-Term' },
      { num: 14, goalNum: 2, goalTitle: 'Ensure universal access to birth registration and ID', improvementArea: 'Reduce geographic and literacy barriers', text: 'Develop mobile registration programmes for hard-to-reach, displaced, and nomadic persons by adding and deploying mobile units.', priority: 'High', timeframe: 'Immediate' },
      { num: 15, goalNum: 2, goalTitle: 'Ensure universal access to birth registration and ID', improvementArea: 'Reduce geographic and literacy barriers', text: 'Expand the number of health facilities connected to the National Identity system (currently only 58 of 1,200+).', priority: 'Medium', timeframe: 'Medium-Term' },
      { num: 16, goalNum: 2, goalTitle: 'Ensure universal access to birth registration and ID', improvementArea: 'Reduce geographic and literacy barriers', text: 'Develop decentralized birth and death registration strategies, including training and authorizing community health workers and midwives to register births and certify cause of death.', priority: 'High', timeframe: 'Medium-Term' },
      { num: 17, goalNum: 2, goalTitle: 'Ensure universal access to birth registration and ID', improvementArea: 'Reduce geographic and literacy barriers', text: 'Provide services for people with low literacy and those speaking local languages.', priority: 'Not specified', timeframe: 'Not specified' },
      { num: 18, goalNum: 2, goalTitle: 'Ensure universal access to birth registration and ID', improvementArea: 'Reduce financial barriers to access', text: 'Conduct a revenue-model study for (1) NCRA’s ID, CRVS, and authentication fees and (2) reevaluation of the 15-year ID printing concession’s pricing structure to support inclusive pricing.', priority: 'High', timeframe: 'Immediate' },
      { num: 19, goalNum: 2, goalTitle: 'Ensure universal access to birth registration and ID', improvementArea: 'Reduce financial barriers to access', text: 'Revise fee structures based on the revenue-model study findings.', priority: 'High', timeframe: 'Medium-Term' },
      { num: 20, goalNum: 2, goalTitle: 'Ensure universal access to birth registration and ID', improvementArea: 'Reduce financial barriers to access', text: 'Ensure mobile money payment is universally available at all NCRA facilities.', priority: 'High', timeframe: 'Immediate' },
      { num: 21, goalNum: 2, goalTitle: 'Ensure universal access to birth registration and ID', improvementArea: 'Increase awareness and trust', text: 'Implement a dedicated citizen feedback mechanism to improve user experience and prioritize future services.', priority: 'High', timeframe: 'Immediate' },
      { num: 22, goalNum: 2, goalTitle: 'Ensure universal access to birth registration and ID', improvementArea: 'Increase awareness and trust', text: 'Create awareness campaigns on the importance of birth registration targeted toward communities and demographic groups with the lowest rates.', priority: 'High', timeframe: 'Immediate' },
      { num: 23, goalNum: 2, goalTitle: 'Ensure universal access to birth registration and ID', improvementArea: 'Increase awareness and trust', text: 'Provide dedicated support for marginalized and vulnerable groups navigating the registration process.', priority: 'High', timeframe: 'Immediate' },
      { num: 24, goalNum: 2, goalTitle: 'Ensure universal access to birth registration and ID', improvementArea: 'Increase awareness and trust', text: 'MoCTI and NCRA collaboratively drive NIN enrollment through practical sectoral use cases.', priority: 'High', timeframe: 'Medium-Term' },

      // Goal 3 (Recs 25–36)
      { num: 25, goalNum: 3, goalTitle: 'Strengthen robustness, resilience, and administration of CR and ID systems', improvementArea: 'Finalize upgrades to I-CRVS system', text: 'Complete data migration from the legacy CRVS system into I-CRVS.', priority: 'High', timeframe: 'Immediate' },
      { num: 26, goalNum: 3, goalTitle: 'Strengthen robustness, resilience, and administration of CR and ID systems', improvementArea: 'Finalize upgrades to I-CRVS system', text: 'Seek dedicated funding for digitization of the paper-based CRVS archive (currently 10% digitized).', priority: 'Medium', timeframe: 'Long-Term' },
      { num: 27, goalNum: 3, goalTitle: 'Strengthen robustness, resilience, and administration of CR and ID systems', improvementArea: 'Finalize upgrades to I-CRVS system', text: 'Ensure the National ID system can recognize scanned versions of vital documents such as birth certificates.', priority: 'High', timeframe: 'Immediate' },
      { num: 28, goalNum: 3, goalTitle: 'Strengthen robustness, resilience, and administration of CR and ID systems', improvementArea: 'Commission & develop open-source digital ID', text: 'Complete a technical readiness assessment to support MOSIP development.', priority: 'Medium', timeframe: 'Immediate' },
      { num: 29, goalNum: 3, goalTitle: 'Strengthen robustness, resilience, and administration of CR and ID systems', improvementArea: 'Commission & develop open-source digital ID', text: 'Consider temporary re-activation of the service contract with the legacy ID provider (Smartmatic) to ensure complete citizen data out-migration and integrity.', priority: 'High', timeframe: 'Immediate' },
      { num: 30, goalNum: 3, goalTitle: 'Strengthen robustness, resilience, and administration of CR and ID systems', improvementArea: 'Commission & develop open-source digital ID', text: 'Conduct a pre-feasibility study for an open-source digital ID system, refining technical specifications into preliminary bidding documents.', priority: 'High', timeframe: 'Immediate' },
      { num: 31, goalNum: 3, goalTitle: 'Strengthen robustness, resilience, and administration of CR and ID systems', improvementArea: 'Commission & develop open-source digital ID', text: 'Determine cybersecurity and authentication requirements for the open-source digital ID system.', priority: 'High', timeframe: 'Immediate' },
      { num: 32, goalNum: 3, goalTitle: 'Strengthen robustness, resilience, and administration of CR and ID systems', improvementArea: 'Commission & develop open-source digital ID', text: 'Accompany system upgrades with case management and grievance redress systems and protocols.', priority: 'Medium', timeframe: 'Medium-Term' },
      { num: 33, goalNum: 3, goalTitle: 'Strengthen robustness, resilience, and administration of CR and ID systems', improvementArea: 'Long-term NCRA capacity building', text: 'Streamline user-facing business processes from citizen feedback (including second data checkers) and enable relying parties to submit record-update requests on behalf of citizens.', priority: 'Medium', timeframe: 'Medium-Term' },
      { num: 34, goalNum: 3, goalTitle: 'Strengthen robustness, resilience, and administration of CR and ID systems', improvementArea: 'Long-term NCRA capacity building', text: 'Develop and launch an internal NCRA capacity-building strategy.', priority: 'Medium', timeframe: 'Medium-Term' },
      { num: 35, goalNum: 3, goalTitle: 'Strengthen robustness, resilience, and administration of CR and ID systems', improvementArea: 'Long-term NCRA capacity building', text: 'Strengthen NCRA leadership through training and coaching.', priority: 'Medium', timeframe: 'Medium-Term' },
      { num: 36, goalNum: 3, goalTitle: 'Strengthen robustness, resilience, and administration of CR and ID systems', improvementArea: 'Long-term NCRA capacity building', text: 'Improve technical capabilities of NCRA’s IT and other relevant cadres to build and maintain the ID system.', priority: 'High', timeframe: 'Medium-Term' },

      // Goal 4 (Recs 37–41)
      { num: 37, goalNum: 4, goalTitle: 'Expand and standardize interoperability and digital verification', improvementArea: 'Strengthen authentication services', text: 'Prioritize digital verification use cases and coordinate with agencies to streamline other government ID credentials.', priority: 'Medium', timeframe: 'Medium-Term' },
      { num: 38, goalNum: 4, goalTitle: 'Expand and standardize interoperability and digital verification', improvementArea: 'Strengthen authentication services', text: 'Develop tiered authentication approaches based on demand, end use, and security requirements.', priority: 'High', timeframe: 'Medium-Term' },
      { num: 39, goalNum: 4, goalTitle: 'Expand and standardize interoperability and digital verification', improvementArea: 'Strengthen authentication services', text: 'Evaluate the feasibility of introducing a national Public Key Infrastructure (PKI).', priority: 'Low', timeframe: 'Long-Term' },
      { num: 40, goalNum: 4, goalTitle: 'Expand and standardize interoperability and digital verification', improvementArea: 'Government-wide interoperability standards', text: 'Develop and implement a government-wide change management strategy for National Identity system interoperability.', priority: 'High', timeframe: 'Immediate' },
      { num: 41, goalNum: 4, goalTitle: 'Expand and standardize interoperability and digital verification', improvementArea: 'Government-wide interoperability standards', text: 'Coordinate government, private sector, and civil society regularly — via an interministerial body led by MoCTI — around a shared vision for whole-of-government digital ID.', priority: 'High', timeframe: 'Immediate' },
    ] as readonly RoadmapRecommendation[],
  },

  // Reference Appendix — 39 Acronyms (p. 6, with canonical NCRA/MoCTI spellings) & 10 References (p. 73)
  acronyms: [
    ['AFIS', 'Automated Fingerprint Identification System'],
    ['API', 'Application Programming Interface'],
    ['BSL', 'Bank of Sierra Leone (Central Bank of Sierra Leone)'],
    ['CDD', 'Customer Due Diligence'],
    ['CRVS', 'Civil Registration and Vital Statistics'],
    ['DHIS2', 'District Health Information System'],
    ['ECOWAS', 'Economic Community of West African States'],
    ['EU', 'European Union'],
    ['GBvIMS', 'Gender-Based Violence Information Management System'],
    ['GDPR', 'General Data Protection Regulation'],
    ['GoSL', 'Government of Sierra Leone'],
    ['HMIS', 'Health Management Information System'],
    ['ID', 'Identification'],
    ['ID4D', 'Identification for Development'],
    ['IFMIS', 'Integrated Financial Management Information System'],
    ['IT', 'Information Technology'],
    ['ITAS', 'Integrated Tax Administration System'],
    ['MAFS', 'Ministry of Agriculture and Food Security'],
    ['MDAs', 'Ministries, Departments, and Agencies'],
    ['MNO', 'Mobile Network Operator'],
    ['MoCTI', 'Ministry of Communication, Technology, and Innovation'],
    ['MoH', 'Ministry of Health'],
    ['MOIA', 'Ministry of Internal Affairs'],
    ['MOSIP', 'Modular Open Source Identity Platform'],
    ['MOU', 'Memorandum of Understanding'],
    ['MTNDP', 'Medium-Term National Development Plan'],
    ['NaCSA', 'National Commission for Social Action'],
    ['NASSIT', 'National Social Security and Insurance Trust'],
    ['NCRA', 'National Civil Registration Authority'],
    ['NID', 'National Identification'],
    ['NIN', 'National Identity Number'],
    ['OARG', 'Office of the Administrator and Registrar General'],
    ['OTP', 'One-Time Password'],
    ['PKI', 'Public Key Infrastructure'],
    ['PRIMERO', 'Child Protection Information Management System'],
    ['SLRA', 'Sierra Leone Revenue Authority'],
    ['SLRSA', 'Sierra Leone Road Safety Authority'],
    ['SPRINT', 'Social Protection Registry for Integrated National Targeting'],
    ['VIUs', 'Voter Identification Units'],
  ] as ReadonlyArray<readonly [string, string]>,

  references: [
    'Clark, J., Metz, A., and Casher, C. (2022). ID4D Global Dataset 2021: Global ID Coverage Estimates. Washington, DC: World Bank.',
    'Government of Sierra Leone (2024). Medium-Term National Development Plan 2024–2030. Freetown: Ministry of Planning and Economic Development (MoPED).',
    'Government of Sierra Leone (2024). 2024–2027 National Electronic Government Strategy.',
    'IMF (2022). Article IV Consultation and Fifth Review Under the Extended Credit Facility Arrangement — Sierra Leone. IMF Country Report No. 22/259.',
    'Statistics Sierra Leone (2019). Sierra Leone Integrated Household Survey (SLIHS) Report 2018.',
    'UNICEF and NCRA (2019). Comprehensive Country Assessment of the Civil Registration and Vital Statistics and Identity Management Systems in Sierra Leone.',
    'World Bank (2016). ID4D Country Diagnostic: Sierra Leone. Washington, DC: World Bank.',
    'World Bank (2019). ID4D Practitioner’s Guide: Version 1.0 (October 2019). Washington, DC: World Bank.',
    'World Bank Group (2020). Sierra Leone Digital Economy Assessment. Washington, DC: World Bank (CC BY 3.0 IGO).',
    'World Bank (2022). Federated Ecosystems for Digital ID: Current Approaches and Lessons. Washington, DC: World Bank.',
  ] as readonly string[],

  colophon: {
    authors: 'Kirstin Conti, Satyajit Suri, and Hyea Won Lee (World Bank Digital Unit & ID4D)',
    counterparts:
      'Ministry of Communication, Technology, and Innovation (MoCTI), National Civil Registration Authority (NCRA), and Sierra Leone Digital Transformation Project (SLDTP)',
    timeline: 'Technical consultations Sep–Dec 2024; World Bank missions Feb–Apr 2025; stakeholder validation Apr 2025; diagnostic dated Oct 2025',
    disclaimer:
      'Staff paper findings and interpretations are those of the authors and do not necessarily represent the views of the World Bank, its Board of Executive Directors, or the governments they represent.',
  },
} as const;

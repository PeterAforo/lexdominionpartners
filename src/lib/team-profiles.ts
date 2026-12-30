export interface TeamProfile {
  id: string
  name: string
  slug: string
  title: string
  email?: string | null
  phone?: string | null
  specialty?: string | null
  bio?: string | null
  image?: string | null
  education?: string | null
  barAdmissions?: string | null
  languages?: string | null
  order?: number
  isActive: boolean
}

// Staff profiles sourced from docs/profiles
export const staffProfiles: TeamProfile[] = [
  {
    id: 'amanda-osei-duah',
    name: 'Amanda Osei Duah',
    slug: 'amanda-osei-duah',
    title: 'Associate',
    specialty: 'Property, Matrimonial, Commercial & Technology Law',
    bio: `Amanda Osei Duah is a Barrister and Solicitor of the Supreme Court of Ghana and was called to the bar in 2020. Her areas of interest are Property law, Matrimonial causes, Commercial law, Technology law and Legal research.

Post her qualification in 2020, she worked as an Associate at Ampofo, Oppong & Associates in Accra. She also works as a paralegal with the US-based law firm of Hurt317 in Indianapolis, where she handles personal injury cases for clients. She undertook her pupillage with Beacon Law Consult in 2021.

Prior to her qualification, she interned in the legal department of First Atlantic Bank, the Law Training Institute and at the District Court, Adenta.`,
    education: 'LLM in Information Technology Law, University of Ghana (2024) | LLB, University of London (2016) | B.A. English and Religious Studies, KNUST (2013)',
    barAdmissions: 'Supreme Court of Ghana (2020)',
    order: 1,
    isActive: true,
  },
  {
    id: 'edem-nukuku-dika',
    name: 'Edem Nukuku Dika',
    slug: 'edem-nukuku-dika',
    title: 'Associate',
    specialty: 'Land & Property, Commercial Litigation & Arbitration',
    bio: `Edem Nukuku Dika is a lawyer with interest in Land and Property Law, Commercial Litigation, Arbitration and Criminal Law Practice.

Apart from obtaining his LLB and Qualifying Certificate in Law (QCL), he also holds a Bachelor of Arts in Psychology and a Master of Science (MSc) in Education and Leadership. With work experience in communications and education, Edem's pursuit of legal practice is built around keen advocacy skills, legal research and drafting.

Edem is also carving a niche in International Commercial Dispute Resolution and International Arbitration.`,
    education: 'LLB | Qualifying Certificate in Law (QCL) | B.A. Psychology | MSc Education and Leadership',
    barAdmissions: 'Ghana Bar',
    order: 2,
    isActive: true,
  },
  {
    id: 'di-bless-owusu',
    name: 'Di-Bless Owusu',
    slug: 'di-bless-owusu',
    title: 'Associate',
    specialty: 'Civil & Criminal Litigation, Corporate & Commercial Law',
    bio: `Di-Bless Owusu is an Associate at Lex Dominion Partners. Her areas of focus include civil litigation, criminal litigation, corporate and commercial law, and property and land law.

In the course of her practice, Di-Bless advises on and represents clients in contentious civil, commercial, and land-related disputes. She also supports corporate clients on commercial transactions and regulatory compliance, with experience drafting commercial instruments.

Di-Bless graduated from the Kwame Nkrumah University of Science and Technology (KNUST) with an LLB in 2022. She completed her Professional Law Course at the Ghana School of Law and was called to the Ghana Bar in 2024. She is a member of the Ghana Bar Association.`,
    education: 'LLB, KNUST (2022) | Professional Law Course, Ghana School of Law',
    barAdmissions: 'Ghana Bar (2024) | Ghana Bar Association',
    order: 3,
    isActive: true,
  },
  {
    id: 'edinam-naa-ayeley-akotey',
    name: 'Edinam Naa Ayeley Akotey',
    slug: 'edinam-naa-ayeley-akotey',
    title: 'Associate',
    specialty: 'Corporate & Commercial Law, Compliance & Dispute Resolution',
    bio: `Edinam Naa Ayeley Akotey Esq. is an Associate at Lex Dominion & Partners and a Barrister and Solicitor of the Supreme Court of Ghana. Her practice covers Corporate and Commercial Law, Contract Drafting, Due Diligence, Regulatory Compliance, Dispute Resolution and Matrimonial Matters.

Before joining the firm, Naa Ayeley worked at Opoku Agyei & Co, where she drafted demand letters, conducted legal research and handled matrimonial proceedings. She also served as a pupil in the Legal Department of the Ghana Revenue Authority, where she drafted and reviewed agreements and litigation documents and worked on customs matters, including criminal and enforcement matters and investigations into stolen and intercepted vehicles. She also prepared training materials for customs officers on forfeiture, seizure and auctioning.

Earlier experience at the Judicial Service of Ghana, the Legal Aid Commission and the Social Security and National Insurance Trust, along with her national service at Standard Chartered Bank, gives her a sound understanding of both advisory work and court proceedings.

Clients value her thorough research, precise drafting and practical, solutions-focused approach.`,
    education: 'LLM Corporate and Commercial Law, University of Ghana, Legon | LLB, Central University | Qualifying Certificate in Law, Ghana School of Law',
    barAdmissions: 'Supreme Court of Ghana',
    order: 4,
    isActive: true,
  },
  {
    id: 'sydney-antonio',
    name: 'Sydney Antonio',
    slug: 'sydney-antonio',
    title: 'Associate',
    specialty: 'Corporate & Commercial, Property, Oil & Gas and Sports Law',
    bio: `Sydney Antonio is a personable and analytical legal practitioner with a keen eye for detail and a strong commitment to delivering practical and effective legal solutions. His approach to legal practice is characterised by sound legal reasoning, meticulous drafting and a thorough appreciation of his clients' needs and objectives.

Sydney is a Barrister and Solicitor of the Supreme Court of Ghana and an alumnus of Achimota School. His professional experience spans both private legal practice and the corporate sector. He has worked with Freshfields Law Consult, Del Group Ghana and Power Distribution Services Ghana Limited, and previously undertook an internship with Bentsi-Enchill, Letsa & Ankomah. These experiences have afforded him valuable exposure to litigation, corporate transactions, regulatory matters and commercial legal advisory services.

Sydney's practice interests encompass Corporate and Commercial Law, Land Law & Property Law, Sports Law, Oil and Gas Law and Family Law. He is particularly passionate about navigating complex legal issues and developing tailored, commercially sound solutions that protect and advance the interests of his clients.

Outside of his professional life, he enjoys football, reading, and movies.`,
    education: 'LL.M. Oil and Gas Law, University of Ghana School of Law | LL.B., University of Ghana | Achimota School',
    barAdmissions: 'Supreme Court of Ghana',
    order: 5,
    isActive: true,
  },
]

// Shared factual records, canonical links, proceedings, statistics, and conference metadata
// Single source of truth for easy solo-AI maintenance.

export const CONTACT = {
  email: 'heatpipethailand@hotmail.com',
  conferencePhoneDisplay: '+66 81 258 0181',
  conferencePhoneHref: 'tel:+66812580181',
  conferenceContactPerson: 'Dr. Nattarat Chutwiboonkun',
  conferenceContactPersonTh: 'ดร.ณัฐรัตน์ ฉัตรวิบูลกุล',
  website: 'https://www.heatpipethailand.org',
  mapsEmbedUrl:
    'https://maps-api-ssl.google.com/maps?hl=en-US&ll=18.799342,98.986692&output=embed&q=18.799431,98.986372&z=17',
  mapsOpenUrl: 'https://maps.google.com/?q=18.799431,98.986372',
  coordinates: '18.799431, 98.986372',
} as const;

export const FLAGSHIP_2027 = {
  stiswb: {
    acronym: 'STISWB 2027',
    edition: '19th',
    editionTh: 'ครั้งที่ 19',
    year: 2027,
    datesEn: '16–19 June 2027',
    datesTh: '16–19 มิถุนายน 2027',
    venueEn: 'Kumamoto-jo Hall, Kumamoto, Japan',
    venueTh: 'Kumamoto-jo Hall, เมืองคุมาโมโตะ ประเทศญี่ปุ่น',
    url: 'https://stiswb.org',
    feeEn: 'Registration fee 21,000 THB per person (excludes airfare and hotel)',
    feeTh: 'ค่าลงทะเบียน 21,000 บาทต่อคน (ไม่รวมตั๋วเครื่องบินและที่พัก)',
  },
  hsStiswb: {
    acronym: 'HS-STISWB 2027',
    edition: '3rd',
    editionTh: 'ครั้งที่ 3',
    year: 2027,
    datesEn: '16–19 June 2027',
    datesTh: '16–19 มิถุนายน 2027',
    venueEn: 'Kumamoto-jo Hall, Kumamoto, Japan',
    venueTh: 'Kumamoto-jo Hall, เมืองคุมาโมโตะ ประเทศญี่ปุ่น',
    url: 'https://hs.stiswb.org',
    feeEn: 'Registration fee 21,000 THB per person (excludes airfare and hotel)',
    feeTh: 'ค่าลงทะเบียน 21,000 บาทต่อคน (ไม่รวมตั๋วเครื่องบินและที่พัก)',
  },
} as const;

// Canonical Executive Committee & Honorary Members (verified academic titles & bilingual EN/TH names)
export const HONORARY_MEMBERS = [
  {
    name: 'Prof. Emeritus Dr. Pradit Terdtoon',
    nameTh: 'ศาสตราจารย์เกียรติคุณ ดร.ประดิษฐ์ เทอดทูล',
    honorEn: 'Professor Emeritus in Mechanical Engineering, Chiang Mai University',
    honorTh: 'ศาสตราจารย์เกียรติคุณ สาขาวิชาวิศวกรรมเครื่องกล มหาวิทยาลัยเชียงใหม่',
    expertiseEn: 'Expert in Heat Pipe Engineering',
    expertiseTh: 'ผู้เชี่ยวชาญด้านวิศวกรรมท่อความร้อน',
  },
  {
    name: 'Prof. Dr. Budsaba Kanoksilapatham',
    nameTh: 'ศาสตราจารย์ ดร.บุษบา กนกศิลปธรรม',
    honorEn:
      'Associate Fellow of the Royal Society of Thailand (Academy of Arts, Literary Arts — Western Foreign Languages and Literatures)',
    honorTh:
      'ภาคีสมาชิก ประเภทวิชาวรรณศิลป์ สาขาวิชาภาษาและวรรณคดีต่างประเทศตะวันตก สำนักศิลปกรรม ราชบัณฑิตยสภา',
    expertiseEn: 'Expert in Technical English for Engineering',
    expertiseTh: 'ผู้เชี่ยวชาญด้านภาษาอังกฤษเชิงเทคนิคสำหรับวิศวกรรม',
  },
] as const;

export const EXECUTIVE_BOARD = [
  {
    no: 1,
    name: 'Assoc. Prof. Dr. Nitipong Soponpongpipat',
    nameTh: 'รศ.ดร.นิติพงศ์ โสภณพงศ์พิพัฒน์',
    roleEn: 'President',
    roleTh: 'นายกสมาคม',
    lead: true,
  },
  {
    no: 2,
    name: 'Assoc. Prof. Dr. Pracha Yuenyongkul',
    nameTh: 'รศ.ดร.ประชา ยืนยงกุล',
    roleEn: 'Vice President 1',
    roleTh: 'อุปนายกคนที่ 1',
    lead: false,
  },
  {
    no: 3,
    name: 'Assoc. Prof. Dr. Piyanun Charoensawan',
    nameTh: 'รศ.ดร.ปิยะนันท์ เจริญสวรรค์',
    roleEn: 'Vice President 2',
    roleTh: 'อุปนายกคนที่ 2',
    lead: false,
  },
  {
    no: 4,
    name: 'Assoc. Prof. Dr. Phrut Sakulchangsatjatai',
    nameTh: 'รศ.ดร.พฤทธ์ สกุลช่างสัจจะทัย',
    roleEn: 'Vice President 3',
    roleTh: 'อุปนายกคนที่ 3',
    lead: false,
  },
  {
    no: 5,
    name: 'Asst. Prof. Dr. Khridsadakhon Booddachan',
    nameTh: 'ผศ.ดร.กฤษฎากร บุดดาจันทร์',
    roleEn: 'Vice President 4',
    roleTh: 'อุปนายกคนที่ 4',
    lead: false,
  },
  {
    no: 6,
    name: 'Asst. Prof. Dr. Nattawut Tharawadee',
    nameTh: 'ผศ.ดร.ณัฐวุฒิ ธาราวดี',
    roleEn: 'Vice President 5',
    roleTh: 'อุปนายกคนที่ 5',
    lead: false,
  },
  {
    no: 7,
    name: 'Dr. Nat Thuchayapong',
    nameTh: 'อ.ดร.ณัฐ ธัชยะพงษ์',
    roleEn: 'Committee Member (Protocol)',
    roleTh: 'กรรมการฝ่ายปฏิคม',
    lead: false,
  },
  {
    no: 8,
    name: 'Dr. Thanat Kadpradit',
    nameTh: 'ดร.ถนัด เกษประดิษฐ',
    roleEn: 'Committee Member (Public Relations)',
    roleTh: 'กรรมการฝ่ายประชาสัมพันธ์',
    lead: false,
  },
  {
    no: 9,
    name: 'Asst. Prof. (Acting Sub Lt.) Surapin Promdaen',
    nameTh: 'ผศ. ว่าที่ ร.ท.สุรพิน พรมแดน',
    roleEn: 'Committee Member (Registrar)',
    roleTh: 'กรรมการฝ่ายนายทะเบียน',
    lead: false,
  },
  {
    no: 10,
    name: 'Assoc. Prof. Dr. Niti Kammuang-lue',
    nameTh: 'รศ.ดร.นิติ คำเมืองลือ',
    roleEn: 'Committee Member (Treasurer)',
    roleTh: 'กรรมการฝ่ายเหรัญญิก',
    lead: false,
  },
  {
    no: 11,
    name: 'Asst. Prof. Dr. Weeranut Intagun',
    nameTh: 'ผศ.ดร.วีระนุช อินทะกันฑ์',
    roleEn: 'Committee Member (Secretary)',
    roleTh: 'กรรมการและเลขานุการ',
    lead: false,
  },
] as const;

// Deduplicated STISWB 2026 Committees (canonical bilingual names applied, duplicate Dr. Thanad removed)
export const STISWB_2026_COMMITTEES = {
  international: [
    { name: 'Prof. Hirotaka Nakai', nameTh: 'Prof. Hirotaka Nakai', affiliation: 'Inter-University Research Institute Corporation High Energy Accelerator Research Organization (KEK), Japan', affiliationTh: 'องค์กรวิจัยเครื่องเร่งอนุภาคพลังงานสูง (KEK) ประเทศญี่ปุ่น' },
    { name: 'Prof. Peng Zhang', nameTh: 'Prof. Peng Zhang', affiliation: 'Shanghai Jiao Tong University, China', affiliationTh: 'Shanghai Jiao Tong University ประเทศจีน' },
    { name: 'Asst. Prof. J.W. Lou', nameTh: 'Asst. Prof. J.W. Lou', affiliation: 'Tsinghua University, Beijing, China', affiliationTh: 'Tsinghua University ปักกิ่ง ประเทศจีน' },
    { name: 'Prof. Dr. Aliakbar Akbarzadeh', nameTh: 'Prof. Dr. Aliakbar Akbarzadeh', affiliation: 'Mechanical and Manufacturing Engineering, RMIT University, Australia', affiliationTh: 'RMIT University ประเทศออสเตรเลีย' },
    { name: 'Prof. Dr. Masahide Murakami', nameTh: 'Prof. Dr. Masahide Murakami', affiliation: 'University of Tsukuba, Japan', affiliationTh: 'University of Tsukuba ประเทศญี่ปุ่น' },
    { name: 'Assoc. Prof. Dr. Kimura Nobuhiro', nameTh: 'Assoc. Prof. Dr. Kimura Nobuhiro', affiliation: 'Cryogenics Science Center / KEK, Japan', affiliationTh: 'Cryogenics Science Center / KEK ประเทศญี่ปุ่น' },
    { name: 'Prof. Emeritus Dr. Pradit Terdtoon', nameTh: 'ศาสตราจารย์เกียรติคุณ ดร.ประดิษฐ์ เทอดทูล', affiliation: 'Chiang Mai University, Thailand', affiliationTh: 'มหาวิทยาลัยเชียงใหม่ ประเทศไทย' },
    { name: 'Assoc. Prof. Dr. Nitipong Soponpongpipat', nameTh: 'รศ.ดร.นิติพงศ์ โสภณพงศ์พิพัฒน์', affiliation: 'Heat Pipe and Heat System Association (HPA), Thailand', affiliationTh: 'สมาคมท่อความร้อนและระบบความร้อน ประเทศไทย' },
  ],
  local: [
    { name: 'Assoc. Prof. Dr. Piyanun Charoensawan', nameTh: 'รศ.ดร.ปิยะนันท์ เจริญสวรรค์', affiliation: 'Heat Pipe and Heat System Association (HPA), Thailand', affiliationTh: 'สมาคมท่อความร้อนและระบบความร้อน ประเทศไทย' },
    { name: 'Dr. Thanat Kadpradit', nameTh: 'ดร.ถนัด เกษประดิษฐ', affiliation: 'Heat Pipe and Heat System Association (HPA), Thailand', affiliationTh: 'สมาคมท่อความร้อนและระบบความร้อน ประเทศไทย' },
    { name: 'Asst. Prof. Dr. Nattawut Tharawadee', nameTh: 'ผศ.ดร.ณัฐวุฒิ ธาราวดี', affiliation: 'Heat Pipe and Heat System Association (HPA), Thailand', affiliationTh: 'สมาคมท่อความร้อนและระบบความร้อน ประเทศไทย' },
    { name: 'Asst. Prof. Dr. Weeranut Intagun', nameTh: 'ผศ.ดร.วีระนุช อินทะกันฑ์', affiliation: 'Heat Pipe and Heat System Association (HPA), Thailand', affiliationTh: 'สมาคมท่อความร้อนและระบบความร้อน ประเทศไทย' },
    { name: 'Dr. Nat Thuchayapong', nameTh: 'อ.ดร.ณัฐ ธัชยะพงษ์', affiliation: 'Heat Pipe and Heat System Association (HPA), Thailand', affiliationTh: 'สมาคมท่อความร้อนและระบบความร้อน ประเทศไทย' },
    { name: 'Dr. Paisan Comsawang', nameTh: 'อ.ดร.ไพศาล คำสว่าง', affiliation: 'Heat Pipe and Heat System Association (HPA), Thailand', affiliationTh: 'สมาคมท่อความร้อนและระบบความร้อน ประเทศไทย' },
    { name: 'Dr. Nattarat Chutwiboonkun', nameTh: 'ดร.ณัฐรัตน์ ฉัตรวิบูลกุล', affiliation: 'Heat Pipe and Heat System Association (HPA), Thailand', affiliationTh: 'สมาคมท่อความร้อนและระบบความร้อน ประเทศไทย' },
  ],
} as const;

export interface ConferenceTopic {
  code: string;
  en: string;
  th: string;
  category: 'energy' | 'mechanical' | 'electrical' | 'bio-chem' | 'management-it';
  noteEn?: string;
  noteTh?: string;
  addedIn?: number;
}

export const STISWB_TOPICS: ConferenceTopic[] = [
  { code: 'ETM', en: 'Energy Technology and Management', th: 'เทคโนโลยีและการจัดการพลังงาน', category: 'energy' },
  { code: 'CVE', en: 'Civil Engineering and Management', th: 'วิศวกรรมโยธาและการบริหารงานก่อสร้าง', category: 'mechanical' },
  { code: 'MEE', en: 'Mechanical Engineering', th: 'วิศวกรรมเครื่องกล', category: 'mechanical' },
  { code: 'EEM', en: 'Electrical, Electronics and Mechatronics Engineering', th: 'วิศวกรรมไฟฟ้า อิเล็กทรอนิกส์ และเมคคาทรอนิกส์', category: 'electrical' },
  { code: 'ABE', en: 'Agricultural, Biological and Food Engineering', th: 'วิศวกรรมเกษตร ชีวภาพ และอาหาร', category: 'bio-chem' },
  { code: 'CPE', en: 'Chemical and Petroleum Engineering', th: 'วิศวกรรมเคมีและปิโตรเลียม', category: 'bio-chem' },
  { code: 'MTE', en: 'Materials Engineering', th: 'วิศวกรรมวัสดุ', category: 'mechanical' },
  { code: 'EVE', en: 'Environmental Engineering and Management', th: 'วิศวกรรมและการจัดการสิ่งแวดล้อม', category: 'energy' },
  { code: 'IME', en: 'Industrial and Manufacturing Engineering', th: 'วิศวกรรมอุตสาหการและการผลิต', category: 'mechanical' },
  { code: 'ATE', en: 'Automotive Engineering', th: 'วิศวกรรมยานยนต์', category: 'mechanical' },
  { code: 'CSE', en: 'Computer and Software Engineering', th: 'วิศวกรรมคอมพิวเตอร์และซอฟต์แวร์', category: 'management-it' },
  { code: 'TSE', en: 'Transport Engineering', th: 'วิศวกรรมขนส่ง', category: 'management-it' },
  { code: 'EBM', en: 'Engineering Business Management', th: 'การจัดการธุรกิจวิศวกรรม', category: 'management-it' },
  { code: 'APS', en: 'Applied Science and Innovation', th: 'วิทยาศาสตร์ประยุกต์และนวัตกรรม', category: 'energy' },
  { code: 'ITS', en: 'Innovation and Technology', th: 'นวัตกรรมและเทคโนโลยี', category: 'management-it' },
  {
    code: 'KMR',
    en: 'Knowledge Management and Routine-to-Research*',
    th: 'การจัดการความรู้และงานวิจัยจากงานประจำ*',
    category: 'management-it',
    noteEn: '* For institutional and support staff (scheduled in a dedicated session).',
    noteTh: '* สำหรับบุคลากรสายสนับสนุนและเจ้าหน้าที่หน่วยงาน (แยกเป็น Session เฉพาะ)',
    addedIn: 2027,
  },
];

export interface ProceedingItem {
  id: string;
  series: 'STISWB' | 'HS-STISWB';
  edition: string;
  year: number;
  date: string;
  venue: string;
  country: string;
  host: string;
  label: string;
  url: string | null;
}

// Complete deduplicated & corrected Proceedings Archive (15 verified Drive PDFs + 5 editions without PDFs)
export const PROCEEDINGS_ARCHIVE: ProceedingItem[] = [
  {
    id: 'hs-2026',
    series: 'HS-STISWB',
    edition: '2nd HS-STISWB',
    year: 2026,
    date: '14–17 June 2026',
    venue: 'Tsukuba International Congress Center, Tsukuba, Japan',
    country: 'Japan',
    host: 'Heat Pipe and Heat System Association (HPA), Thailand',
    label: '2nd HS-STISWB Proceeding (2026)',
    url: 'https://drive.google.com/file/d/1L0J1CNkNlj3_IdS_9c4DlGOTpYueOwrs/view?usp=drive_link',
  },
  {
    id: 'stiswb-18',
    series: 'STISWB',
    edition: 'STISWB XVIII',
    year: 2026,
    date: '14–17 June 2026',
    venue: 'Tsukuba International Congress Center, Tsukuba, Japan',
    country: 'Japan',
    host: 'Heat Pipe and Heat System Association (HPA), Thailand',
    label: 'STISWB XVIII Proceeding',
    url: null,
  },
  {
    id: 'hs-2025',
    series: 'HS-STISWB',
    edition: '1st HS-STISWB',
    year: 2025,
    date: '20–23 July 2025',
    venue: 'Taoyuan and Taipei, Taiwan',
    country: 'Taiwan',
    host: 'Heat Pipe and Heat System Association (HPA), Thailand',
    label: '1st HS-STISWB Proceeding (2025)',
    url: 'https://drive.google.com/file/d/1OnZ54l8ApUsMeKnKLRKjjvivMd9OjNEz/view?usp=drivesdk',
  },
  {
    id: 'stiswb-17',
    series: 'STISWB',
    edition: 'STISWB XVII',
    year: 2025,
    date: '20–23 July 2025',
    venue: 'Taoyuan and Taipei, Taiwan',
    country: 'Taiwan',
    host: 'Heat Pipe and Heat System Association (HPA), Thailand',
    label: 'STISWB XVII Proceeding',
    url: 'https://drive.google.com/file/d/1Uc1KmJIMQJnISmYcwZXKaT_K9l6vO1tb/view?usp=drive_link',
  },
  {
    id: 'stiswb-16',
    series: 'STISWB',
    edition: 'STISWB XVI',
    year: 2024,
    date: '14–17 August 2024',
    venue: 'Nha Trang, Vietnam',
    country: 'Vietnam',
    host: 'Heat Pipe and Heat System Association (HPA), Thailand',
    label: 'STISWB XVI Proceeding',
    url: 'https://drive.google.com/file/d/1iDxblVSXYzvzbZX3TxZ8Gh-3ksrCvYxg/view?usp=drive_link',
  },
  {
    id: 'stiswb-15',
    series: 'STISWB',
    edition: 'STISWB XV',
    year: 2023,
    date: '8–10 August 2023',
    venue: 'Luang Prabang, Lao PDR',
    country: 'Laos',
    host: 'Faculty of Engineering, Mahasarakham University (MSU), Thailand',
    label: 'STISWB XV Proceeding',
    url: null,
  },
  {
    id: 'stiswb-14',
    series: 'STISWB',
    edition: 'STISWB XIV',
    year: 2022,
    date: '17–20 August 2022',
    venue: 'Pakse, Laos',
    country: 'Laos',
    host: 'Faculty of Engineering, Mahasarakham University (MSU), Thailand',
    label: 'STISWB XIV Proceeding',
    url: null,
  },
  {
    id: 'stiswb-13',
    series: 'STISWB',
    edition: 'STISWB XIII',
    year: 2021,
    date: '18 September 2021',
    venue: 'Online, Thailand',
    country: 'Thailand (Online)',
    host: 'Heat Pipe Laboratory Alumni, Thailand',
    label: 'STISWB XIII Proceeding',
    url: 'https://drive.google.com/file/d/14BFCi4Uligu1hVeF47iknL5hvoSXD3dr/view?usp=sharing',
  },
  {
    id: 'stiswb-12',
    series: 'STISWB',
    edition: 'STISWB XII',
    year: 2020,
    date: '24 July 2020',
    venue: 'Online, Thailand',
    country: 'Thailand (Online)',
    host: 'STISWB Organization Committee',
    label: 'STISWB XII Proceeding',
    url: null,
  },
  {
    id: 'stiswb-11',
    series: 'STISWB',
    edition: 'STISWB XI',
    year: 2019,
    date: '29 July – 1 August 2019',
    venue: 'Universiti Teknologi Malaysia, Malaysia – Singapore',
    country: 'Malaysia & Singapore',
    host: 'Rajamangala University of Technology Isan (RMUTI), Khon Kaen Campus, Thailand',
    label: 'STISWB XI Proceeding',
    url: null,
  },
  {
    id: 'stiswb-10',
    series: 'STISWB',
    edition: 'STISWB X',
    year: 2018,
    date: '11–13 August 2018',
    venue: 'Don Chan Palace Hotel & Convention, Vientiane, Laos',
    country: 'Laos',
    host: 'Rajamangala University of Technology Phra Nakhon (RMUTP), Thailand',
    label: 'STISWB X Proceeding',
    url: 'https://drive.google.com/file/d/1LU8S14CMCEWpJe0-pZa0M_VDlXsLsA5E/view?usp=drive_link',
  },
  {
    id: 'stiswb-9',
    series: 'STISWB',
    edition: 'STISWB IX',
    year: 2017,
    date: '26–28 June 2017',
    venue: 'Kunming University of Science and Technology, Kunming, China',
    country: 'China',
    host: 'Rajamangala University of Technology Lanna (RMUTL), Thailand',
    label: 'STISWB IX Proceeding',
    url: 'https://drive.google.com/file/d/1HCbGpObCzLy-ldpNp2xaVnsoGbU62V9B/view?usp=drive_link',
  },
  {
    id: 'stiswb-8',
    series: 'STISWB',
    edition: 'STISWB VIII',
    year: 2016,
    date: '15–17 June 2016',
    venue: 'Yangon, Myanmar',
    country: 'Myanmar',
    host: 'Silpakorn University (SU), Thailand',
    label: 'STISWB VIII Proceeding',
    url: 'https://drive.google.com/file/d/1FipgYh5fh8zM1uqsxVl2DJ2WUh27x4eK/view?usp=drive_link',
  },
  {
    id: 'stiswb-7',
    series: 'STISWB',
    edition: 'STISWB VII',
    year: 2015,
    date: '30 July – 2 August 2015',
    venue: 'Nakhon Pathom, Thailand',
    country: 'Thailand',
    host: 'Silpakorn University (SU), Thailand',
    label: 'STISWB VII Proceeding',
    url: 'https://drive.google.com/file/d/1vt-dXVLpOAQg9p3xTVuZIiJNc7nJORmH/view?usp=drive_link',
  },
  {
    id: 'stiswb-6',
    series: 'STISWB',
    edition: 'STISWB VI',
    year: 2014,
    date: '28–30 August 2014',
    venue: 'Apsara Angkor Resort & Conference, Siem Reap, Cambodia',
    country: 'Cambodia',
    host: 'Rajamangala University of Technology Isan (RMUTI), Khon Kaen Campus, Thailand',
    label: 'STISWB VI Proceeding',
    url: 'https://drive.google.com/file/d/1dqN92WNjWLEyxrMKaTwXR6KFRO7Ofs5E/view?usp=drive_link',
  },
  {
    id: 'stiswb-5',
    series: 'STISWB',
    edition: 'STISWB V',
    year: 2013,
    date: '4–6 September 2013',
    venue: 'The Grand Luang Prabang Hotel & Resort, Luang Prabang, Laos',
    country: 'Laos',
    host: 'Mahasarakham University (MSU), Thailand',
    label: 'STISWB V Proceeding',
    url: 'https://drive.google.com/file/d/1o6NV5eC5oQCgJN8E5yEOtlFKjJkGwOHL/view?usp=drive_link',
  },
  {
    id: 'stiswb-4',
    series: 'STISWB',
    edition: 'STISWB IV',
    year: 2012,
    date: '10–12 August 2012',
    venue: 'The Zign Hotel, Pattaya, Thailand',
    country: 'Thailand',
    host: "King Mongkut's University of Technology North Bangkok (KMUTNB), Thailand",
    label: 'STISWB IV Proceeding',
    url: 'https://drive.google.com/file/d/13UTJx_GIA59kwYDdYh4EF8Ky30pia8-W/view?usp=sharing',
  },
  {
    id: 'stiswb-3',
    series: 'STISWB',
    edition: 'STISWB III',
    year: 2011,
    date: '12–15 August 2011',
    venue: 'The University of Danang, Vietnam',
    country: 'Vietnam',
    host: 'Silpakorn University (SU), Thailand',
    label: 'STISWB III Proceeding',
    url: 'https://drive.google.com/file/d/13UQrfKke8V5VPmIDLPJcbgxFftZAPJyI/view?usp=sharing',
  },
  {
    id: 'stiswb-2',
    series: 'STISWB',
    edition: 'STISWB II',
    year: 2010,
    date: '12–15 August 2010',
    venue: 'Quang Binh University, Vietnam',
    country: 'Vietnam',
    host: 'Mahasarakham University (MSU), Thailand',
    label: 'STISWB II Proceeding',
    url: 'https://drive.google.com/file/d/1fLtn8TnM2FwN_qQO1Rk2eP-CU0fypPzN/view?usp=sharing',
  },
  {
    id: 'stiswb-1',
    series: 'STISWB',
    edition: 'STISWB I',
    year: 2009,
    date: '23–24 July 2009',
    venue: 'Pullman Raja Orchid Hotel, Khon Kaen, Thailand',
    country: 'Thailand',
    host: 'Khon Kaen University (KKU), Thailand',
    label: 'STISWB I Proceeding',
    url: 'https://drive.google.com/file/d/1A2mZMGHVxqLQkyLrJAGp5hiWt0nv8L88/view?usp=sharing',
  },
];

export interface StatisticsPoint {
  edition: string;
  year: number;
  location: string;
  shortLabel: string;
  papers: number | null;
  note?: string;
}

export const STISWB_STATISTICS: StatisticsPoint[] = [
  { edition: 'STISWB I', year: 2009, location: 'Khon Kaen, Thailand', shortLabel: '2009 TH', papers: 171 },
  { edition: 'STISWB II', year: 2010, location: 'Quang Binh, Vietnam', shortLabel: '2010 VN', papers: 57 },
  { edition: 'STISWB III', year: 2011, location: 'Danang, Vietnam', shortLabel: '2011 VN', papers: 42 },
  { edition: 'STISWB IV', year: 2012, location: 'Pattaya, Thailand', shortLabel: '2012 TH', papers: 47 },
  { edition: 'STISWB V', year: 2013, location: 'Luang Prabang, Laos', shortLabel: '2013 LA', papers: 111 },
  { edition: 'STISWB VI', year: 2014, location: 'Siem Reap, Cambodia', shortLabel: '2014 KH', papers: 143 },
  { edition: 'STISWB VII', year: 2015, location: 'Nakhon Pathom, Thailand', shortLabel: '2015 TH', papers: 65 },
  { edition: 'STISWB VIII', year: 2016, location: 'Yangon, Myanmar', shortLabel: '2016 MM', papers: 81 },
  { edition: 'STISWB IX', year: 2017, location: 'Kunming, China', shortLabel: '2017 CN', papers: 140 },
  { edition: 'STISWB X', year: 2018, location: 'Vientiane, Laos', shortLabel: '2018 LA', papers: 110 },
  { edition: 'STISWB XI', year: 2019, location: 'Malaysia–Singapore', shortLabel: '2019 MY/SG', papers: 177 },
  { edition: 'STISWB XII', year: 2020, location: 'Online, Thailand', shortLabel: '2020 Online', papers: 57 },
  { edition: 'STISWB XIII', year: 2021, location: 'Online, Thailand', shortLabel: '2021 Online', papers: 18, note: 'COVID-19 Pandemic' },
  { edition: 'STISWB XIV', year: 2022, location: 'Pakse, Laos', shortLabel: '2022 LA', papers: 44 },
  { edition: 'STISWB XV', year: 2023, location: 'Luang Prabang, Laos', shortLabel: '2023 LA', papers: 57 },
  { edition: 'STISWB XVI', year: 2024, location: 'Nha Trang, Vietnam', shortLabel: '2024 VN', papers: 90 },
  { edition: 'STISWB XVII', year: 2025, location: 'Taoyuan & Taipei, Taiwan', shortLabel: '2025 TW', papers: 56 },
  { edition: 'STISWB XVIII', year: 2026, location: 'Tsukuba, Japan', shortLabel: '2026 JP', papers: null, note: 'In process' },
];

export const EXTERNAL_LINKS = {
  rmutiFlagHandover: 'https://www.eng.rmuti.ac.th/2019/?p=7392',
  iejJournal: 'http://www.rericjournal.ait.ac.th/index.php/reric',
  epochalWebsite: 'https://www.epochal.or.jp/en/',
  epochalMap: 'https://maps.app.goo.gl/Jfq8WRkQ1ThUHpFy5',
  stiswb2026Flyer: 'https://drive.google.com/file/d/19uLIKeiQ3VkZKeA2EFGKcgi06-0ux8yU/view?usp=sharing',
  stiswb2026Guide: 'https://drive.google.com/file/d/1NTp2FFoTTq91zgICDHNjj-fcraKPQVpO/view?usp=sharing',
  stiswb2026TemplateDocx: 'https://docs.google.com/document/d/1Gh2rnnSsdHqIu3sf7A3kX9NgTfTg4gnB/edit?usp=sharing&ouid=113301285397339864782&rtpof=true&sd=true',
  stiswb2026TemplatePdf: 'https://drive.google.com/file/d/1jOBSa-b9-DdXpdz9siNYQokxGKbVDcB1/view?usp=sharing',
  stiswb2026EasyChair: 'https://easychair.org/cfp/STISWB2026',
  stiswb2026ReviewersForm: 'https://docs.google.com/forms/d/e/1FAIpQLSc7y7qmiwMjA2W6Urpxo2Vl0_r21l-afDhEJ8rJrJj4J-Iyew/viewform?usp=sharing&ouid=113301285397339864782',
  stiswb2026RegForm: 'https://forms.gle/kUv8gmDmWm1wAPqW6',
  hs2026EasyChair: 'https://easychair.org/cfp/HS-STISWB2026',
  hs2026Guide: 'https://drive.google.com/file/d/1uXvG9JPlzUkgT4Gp3iQJKukK31zYXkqp/view?usp=sharing',
  hs2026TemplateDocx: 'https://docs.google.com/document/d/1AlNNyDtVxLNt1sB5-HRGpUrGs6fK42SX/edit?usp=sharing&ouid=113301285397339864782&rtpof=true&sd=true',
  hs2026TemplatePdf: 'https://drive.google.com/file/d/1l0ADjHAXwIQJ0zCu0K376L8uuxNAqd0Q/view?usp=sharing',
  stiswb2025Guidelines: 'https://drive.google.com/file/d/1G5luz25SyO3CGzM8dy_p-Xz7xWpaQkgN/view?usp=drivesdk',
  stiswb2025TemplatesFolder: 'https://drive.google.com/drive/folders/10qiwJAIBMGi2ErKlszLGscOwPl1GxIcX?usp=sharing',
  stiswb2025EasyChair: 'https://easychair.org/cfp/STISWB2025',
  stiswb2025RegForm: 'https://forms.gle/Ybs9GLg7LHbmqnhy9',
  stiswb2025SchedulePdf: 'https://drive.google.com/file/d/1Snrc3S12pieq2SzjK1Pzzza8mJ5qFaMD/view?usp=sharing',
  stemCityManualPdf: 'https://drive.google.com/file/d/1Dw_5aRx9h_d2lAkHzNgJ5nB-2Hc-nA29/view?usp=sharing',
  stemCityCardsPdf: 'https://drive.google.com/file/d/1hSHGtPz54bTnAZDJunWNWV677oEn1aBe/view?usp=sharing',
} as const;

// Verified Thai & International Academic Partner Network (sourced from HPA records, ASSCA 2026, & STISWB)
export const PARTNER_INSTITUTIONS = {
  thailand: [
    { abbr: 'CMU', en: 'Chiang Mai University', th: 'มหาวิทยาลัยเชียงใหม่' },
    { abbr: 'SU', en: 'Silpakorn University', th: 'มหาวิทยาลัยศิลปากร' },
    { abbr: 'MSU', en: 'Mahasarakham University', th: 'มหาวิทยาลัยมหาสารคาม' },
    { abbr: 'KKU', en: 'Khon Kaen University', th: 'มหาวิทยาลัยขอนแก่น' },
    { abbr: 'KMUTNB', en: "King Mongkut's University of Technology North Bangkok", th: 'มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ' },
    { abbr: 'NU', en: 'Naresuan University', th: 'มหาวิทยาลัยนเรศวร' },
    { abbr: 'RMUTL', en: 'Rajamangala University of Technology Lanna', th: 'มหาวิทยาลัยเทคโนโลยีราชมงคลล้านนา' },
    { abbr: 'RMUTI', en: 'Rajamangala University of Technology Isan', th: 'มหาวิทยาลัยเทคโนโลยีราชมงคลอีสาน' },
    { abbr: 'RMUTP', en: 'Rajamangala University of Technology Phra Nakhon', th: 'มหาวิทยาลัยเทคโนโลยีราชมงคลพระนคร' },
    { abbr: 'SLRI', en: 'Synchrotron Light Research Institute (Public Organization)', th: 'สถาบันวิจัยแสงซินโครตรอน (องค์การมหาชน)' },
    { abbr: 'AIT', en: 'Asian Institute of Technology (RERIC / IEJ)', th: 'สถาบันเทคโนโลยีแห่งเอเชีย (RERIC / IEJ)' },
  ],
  international: [
    { country: 'Japan', en: 'High Energy Accelerator Research Organization (KEK)', th: 'สถาบันวิจัยเครื่องเร่งอนุภาคพลังงานสูง (KEK) ญี่ปุ่น' },
    { country: 'Japan', en: 'University of Tsukuba', th: 'มหาวิทยาลัยสึคุบะ ประเทศญี่ปุ่น' },
    { country: 'Japan', en: 'Kumamoto University', th: 'มหาวิทยาลัยคุมาโมโตะ ประเทศญี่ปุ่น' },
    { country: 'South Korea', en: 'Korea University (Sejong Campus)', th: 'มหาวิทยาลัยเกาหลี (วิทยาเขตเซจง) เกาหลีใต้' },
    { country: 'Australia', en: 'RMIT University', th: 'มหาวิทยาลัย RMIT ประเทศออสเตรเลีย' },
    { country: 'China', en: 'Shanghai Jiao Tong University', th: 'มหาวิทยาลัยเซี่ยงไฮ้เจียวทง ประเทศจีน' },
    { country: 'China', en: 'Tsinghua University', th: 'มหาวิทยาลัยชิงหวา ประเทศจีน' },
    { country: 'Taiwan', en: 'Tamkang University', th: 'มหาวิทยาลัยตั้นเจียง ไต้หวัน' },
  ],
} as const;

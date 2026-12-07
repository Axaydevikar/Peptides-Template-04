import vialUnlabeled from '../assets/vial-unlabeled.png';

export interface NavItem {
  index: string;
  label: string;
  href: string;
  width: number;
}

export interface ResearchArea {
  index: string;
  title: string;
  compounds: string;
  countLabel: string;
  image?: string;
}

export interface Product {
  id: string;
  number: string;
  category: string;
  name: string;
  detail: string;
  price: number;
  priceLabel: string;
  image: string;
}

export interface QualityStep {
  index: string;
  title: string;
  description: string;
}

export interface CoaLot {
  lot: string;
  date: string;
  purity: string;
  status: 'Current' | 'Previous';
  compound: string;
}

export interface BundleTier {
  discount: string;
  minVials: number;
  title: string;
  description: string;
  tag: string;
}

export interface FaqItem {
  index: string;
  question: string;
  answer: string;
}

export const NAV_ITEMS: NavItem[] = [
  { index: '01', label: 'Shop', href: '#products', width: 150 },
  { index: '02', label: 'COA Library', href: '#coa', width: 190 },
  { index: '03', label: 'Bundles', href: '#bundles', width: 150 },
  { index: '04', label: 'About', href: '#quality', width: 150 },
  { index: '05', label: 'Contact', href: '#footer', width: 150 },
];

export const HERO_STATS = [
  { value: '52', label: 'compounds listed' },
  { value: '100%', label: 'lab-tested before listing' },
  { value: '2 PM', label: 'EST same-day dispatch' },
  { value: '$250', label: 'free tracked shipping' },
];

export const TRUST_ITEMS = [
  'HPLC',
  'MS identity',
  'USP <85>',
  'USP <233>',
  'Published COAs',
  'Xpresspost',
  'Ontario',
];

export const RESEARCH_AREAS: ResearchArea[] = [
  {
    index: '01',
    title: 'Metabolic Research',
    compounds: 'Retatrutide, Tirzepatide, GLP-1 (S), Cagrilintide.',
    countLabel: '14 products',
    image: vialUnlabeled,
  },
  {
    index: '02',
    title: 'Cellular Research',
    compounds: 'BPC-157, TB-500, SS-31, Thymosin Alpha-1.',
    countLabel: '9 products',
  },
  {
    index: '03',
    title: 'Secretagogue Research',
    compounds: 'CJC-1295, Ipamorelin, Sermorelin, Tesamorelin.',
    countLabel: '8 products',
  },
  {
    index: '04',
    title: 'Neuro Research',
    compounds: 'Semax, Selank, Pinealon, DSIP.',
    countLabel: '8 products',
  },
  {
    index: '05',
    title: 'Dermal Research',
    compounds: 'GHK-Cu and melanocortin peptides.',
    countLabel: '4 products',
  },
  {
    index: '06',
    title: 'Geroscience & Blends',
    compounds: 'NAD+, Glutathione, VIP and blends.',
    countLabel: '5 products',
  },
];

export const BEST_SELLERS: Product[] = [
  {
    id: 'retatrutide-50',
    number: 'No. 01',
    category: 'Metabolic',
    name: 'Retatrutide',
    detail: '50mg · $5.80/mg',
    price: 290,
    priceLabel: '$290.00',
    image: vialUnlabeled,
  },
  {
    id: 'cjc-1295-ipamorelin',
    number: 'No. 02',
    category: 'Secretagogue',
    name: 'CJC-1295 + Ipamorelin',
    detail: '5mg / 5mg blend',
    price: 75,
    priceLabel: '$75.00',
    image: vialUnlabeled,
  },
  {
    id: 'glp-1-s',
    number: 'No. 03',
    category: 'Metabolic',
    name: 'GLP-1 (S)',
    detail: '10mg · $8.00/mg',
    price: 80,
    priceLabel: '$80.00',
    image: vialUnlabeled,
  },
  {
    id: 'ss-31',
    number: 'No. 04',
    category: 'Cellular',
    name: 'SS-31',
    detail: '10mg · $7.00/mg',
    price: 70,
    priceLabel: '$70.00',
    image: vialUnlabeled,
  },
  {
    id: 'thymosin-alpha-1',
    number: 'No. 05',
    category: 'Cellular',
    name: 'Thymosin Alpha-1',
    detail: '5mg · $12.00/mg',
    price: 59.99,
    priceLabel: '$59.99',
    image: vialUnlabeled,
  },
  {
    id: 'cagrilintide',
    number: 'No. 06',
    category: 'Metabolic',
    name: 'Cagrilintide',
    detail: '10mg · $9.50/mg',
    price: 95,
    priceLabel: '$95.00',
    image: vialUnlabeled,
  },
  {
    id: 'semax-selank',
    number: 'No. 07',
    category: 'Neuro',
    name: 'Semax / Selank',
    detail: '10mg / 10mg blend',
    price: 80,
    priceLabel: '$80.00',
    image: vialUnlabeled,
  },
  {
    id: '5-amino-1mq',
    number: 'No. 08',
    category: 'Metabolic',
    name: '5-Amino-1MQ',
    detail: '50mg · $4.00/mg',
    price: 199.99,
    priceLabel: '$199.99',
    image: vialUnlabeled,
  },
];

export const QUALITY_STEPS: QualityStep[] = [
  {
    index: '01',
    title: 'Sourced from vetted manufacturers',
    description:
      'Synthesis partners are chosen for consistency, and every production run gets its own lot number.',
  },
  {
    index: '02',
    title: 'Tested by an independent lab',
    description:
      'HPLC purity and mass spec identity on every lot, plus endotoxin and heavy-metal screens.',
  },
  {
    index: '03',
    title: 'Certificate published',
    description:
      'Results go into the public COA library before the product is listed. Untested products are not sold.',
  },
  {
    index: '04',
    title: 'Labelled and logged',
    description:
      'The lot number is printed on every vial, so each one traces back to its report.',
  },
  {
    index: '05',
    title: 'Dispatched the same day',
    description:
      'Paid before 2 PM EST? It is packed in plain packaging in Ontario and ships by Xpresspost.',
  },
];

export const COA_LOTS: CoaLot[] = [
  {
    lot: 'NXP-RETA-02',
    date: 'Sep 26, 2026',
    purity: '99.63%',
    status: 'Current',
    compound: 'Retatrutide 10mg · HPLC purity',
  },
  {
    lot: 'NP-RETA-02',
    date: 'Aug 6, 2026',
    purity: '99.23%',
    status: 'Previous',
    compound: 'Retatrutide 10mg · HPLC purity',
  },
];

export const STATS_CELLS = [
  { value: '52', label: 'Compounds and lab supplies in stock' },
  { value: '100%', label: 'Lab-tested before listing' },
  { value: '2 PM', label: 'EST same-day dispatch cut-off' },
  { value: '5.0', label: 'Retatrutide rating, verified reviews' },
];

export const BUNDLE_TIERS: BundleTier[] = [
  {
    discount: '5%',
    minVials: 3,
    title: '3+ vials',
    description: 'Off every vial in the cart, applied at checkout.',
    tag: 'Starter',
  },
  {
    discount: '10%',
    minVials: 5,
    title: '5+ vials',
    description: 'Off every vial in the cart, applied at checkout.',
    tag: 'Popular',
  },
  {
    discount: '20%',
    minVials: 10,
    title: '10+ vials',
    description: 'Off every vial in the cart, applied at checkout.',
    tag: 'Best value',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    index: '01',
    question: 'Do you provide COAs?',
    answer:
      'Yes. Every product page carries a Product Quality Summary, and batch Certificates of Analysis are published in the COA Library.',
  },
  {
    index: '02',
    question: 'What is the return policy?',
    answer:
      'Due to the nature of the products, all sales are final and returns are not accepted. If you have a quality concern, email support@yourbrand.com and we will make it right.',
  },
  {
    index: '03',
    question: 'Where do you ship?',
    answer:
      'Canada only, by Canada Post Xpresspost, to ensure safe, discreet delivery. PO Boxes and FlexDelivery addresses are accepted. We do not ship outside Canada.',
  },
  {
    index: '04',
    question: 'When will I get my order?',
    answer:
      'Most orders ship the same business day when paid before 2 PM EST. GTA: 1–2 business days. Major urban centres: 2–3. Rural and remote: 3–5. Delays are possible.',
  },
  {
    index: '05',
    question: 'How do you verify product quality?',
    answer:
      'Every product is lab-tested before it is listed. Untested products are not sold: No Tested = Not Listed.',
  },
  {
    index: '06',
    question: 'What form will my product arrive in?',
    answer:
      'Lyophilized (freeze-dried) powder, unless noted otherwise on the product page.',
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: 'Shop',
    links: [
      { label: 'All products', href: '#products' },
      { label: 'Bundles', href: '#bundles' },
      { label: 'Laboratory supplies', href: '#products' },
      { label: 'COA library', href: '#coa' },
    ],
  },
  {
    heading: 'Support',
    links: [
      { label: 'FAQ', href: '#faq' },
      { label: 'Shipping', href: '#faq' },
      { label: 'Track order', href: '#footer' },
      { label: 'Contact', href: '#footer' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '#quality' },
      { label: 'Quality', href: '#quality' },
      { label: 'Rewards', href: '#bundles' },
      { label: 'Terms', href: '#footer' },
    ],
  },
];

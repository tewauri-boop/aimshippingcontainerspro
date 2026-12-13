import {
  BlogArticle,
  CategoryId,
  CategorySeoMeta,
  CategorySlug,
  ContainerProduct,
  DepotLocation,
  FaqItem,
  OrderRecord,
  PaymentMethod,
  SubcategoryId,
} from '../types';

export const BUSINESS_INFO = {
  brandName: 'AIM SHIPPING CONTAINERS PRO',
  shortMark: 'AIM',
  holderName: 'Louise Spackman',
  abn: '52 861 734 813',
  abnLookupUrl: 'https://abr.business.gov.au/ABN/View?abn=52861734813',
  streetAddress: '8 Neil Ct, Tootgarook VIC 3941',
  tagline:
    'New one-trip & mini shipping containers, rental hire, forklift attachments, transportable buildings, and container homes delivered Australia-wide.',
  email: 'aimshippingcontainerproau@gmail.com',
  whatsappDisplay: '+61 401 667 279',
  whatsappDigits: '61401667279',
  hqLocation: '8 Neil Ct, Tootgarook VIC 3941, Australia',
  foundedDate: '8 January 2025',
  country: 'Australia',
  currency: 'AUD',
  paymentMethods: ['Bank Transfer', 'PayID', 'BTC', 'USDT'] as PaymentMethod[],
  depots: [
    'Melbourne (VIC)',
    'Brisbane (QLD)',
    'Sydney (NSW)',
    'Adelaide (SA)',
    'Perth (WA)',
  ] as DepotLocation[],
  web3formsKey:
    (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_WEB3FORMS_KEY || '',
};

export const HERO_IMAGE = '/src/assets/images/hero_container_depot_1796595526684.jpg';

export const AUSTRALIAN_SEO_KEYWORDS: string[] = [
  'shipping containers for sale australia',
  'shipping containers for sale near me',
  'sea containers for sale australia',
  'sea container prices australia',
  'shipping container prices australia',
  'shipping container cost',
  'buy shipping containers australia',
  'buying a shipping container australia',
  'purchase shipping container',
  'new shipping containers for sale',
  'one trip shipping containers australia',
  'cargo shipping containers for sale',
  'shipping container sales australia',
  'shipping container transport australia',
  'tilt tray container delivery',
  'side loader container delivery',
  'msc container ship schedule',
  'shipping containers for sale perth',
  'shipping containers for sale perth wa',
  'buy sea container perth',
  'shipping containers fremantle',
  'shipping containers bunbury',
  'shipping containers kalgoorlie',
  'shipping containers for sale melbourne',
  'buy shipping container melbourne',
  'shipping containers for sale victoria',
  'shipping containers for sale bendigo',
  'shipping containers geelong',
  'shipping containers ballarat',
  'shipping containers for sale brisbane',
  'buy shipping container brisbane',
  'shipping containers for sale qld',
  '20ft shipping container for sale qld',
  'shipping containers for sale gold coast',
  'shipping containers for sale sunshine coast',
  'shipping containers for sale toowoomba',
  'shipping containers for sale townsville',
  'shipping container for sale mackay',
  'shipping containers for sale cairns',
  'shipping containers rockhampton',
  'shipping containers bundaberg',
  'shipping containers for sale sydney',
  'shipping containers for sale nsw',
  'shipping containers for sale newcastle',
  'shipping containers wollongong',
  'shipping containers central coast',
  'shipping containers canberra',
  'shipping containers act',
  'shipping containers for sale adelaide',
  'buy shipping container adelaide',
  'shipping containers for sale south australia',
  'shipping containers darwin',
  'shipping containers alice springs',
  'shipping containers for sale tasmania',
  'shipping containers hobart',
  'shipping containers launceston',
  '5ft mini container site storage shed',
  '5ft shipping container for sale australia',
  '5ft site storage container perth',
  'mini steel tool shed container',
  '9ft mini container with door and window',
  '9ft shipping container office perth',
  '9ft portable site container australia',
  '10ft shipping containers for sale',
  '10ft shipping container for sale australia',
  '10ft storage container australia',
  'small shipping containers australia',
  '12ft mini container with roller door',
  '12ft shipping container for sale australia',
  '12ft storage container perth',
  'roller door shipping container for sale',
  'mini storage container with roller door',
  '20ft shipping container for sale',
  '20ft new shipping container price australia',
  '20ft sea container perth melbourne brisbane sydney',
  '40ft shipping container for sale',
  '40 foot shipping containers for sale',
  'buy 40 foot shipping containers',
  '40ft high cube shipping container australia',
  '40ft shipping container price australia',
  'shipping container rental australia',
  'shipping container hire australia',
  'shipping containers for hire',
  'shipping container hire perth melbourne brisbane sydney adelaide',
  'cheap shipping container hire',
  'short term storage container rental',
  'container homes australia',
  'affordable container homes australia',
  'cheap container homes australia',
  'shipping container houses',
  'cargo shipping container house',
  'shipping container homes perth',
  'shipping container homes melbourne sydney brisbane adelaide',
  'shipping container granny flat australia',
  'container granny flat prices australia',
  '20ft container cabin price australia',
  '40ft container home for sale australia',
  'tiny home shipping container australia',
  'forklift attachments for sale australia',
  'forklift container loading ramp perth',
  'container loading ramp 6000kg 8000kg australia',
  'forklift tyne extensions slippers australia',
  'forklift crane',
  'forklift crane jib attachment australia',
  'forklift safety man cage work platform',
  'forklift tipping bin skip australia',
  'forklift magnetic yard sweeper',
  'transportable buildings for sale australia',
  'transportable buildings for sale perth',
  'transportable buildings for sale melbourne',
  'transportable buildings for sale brisbane',
  'transportable buildings for sale sydney',
  'transportable buildings for sale adelaide',
  'portable site office for sale australia',
  'transportable office site',
  'demountable site office australia',
  'transportable office crib room',
  'folding portable building flat pack office',
  'double transportable toilet unit',
  'portable toilet block for sale australia',
  'site ablution block australia',
  'glass front sales office pod',
  'portable display suite pod australia',
  'mining donga accommodation australia',
  'donga for sale perth qld australia',
  'relocatable buildings australia',
];

export interface AustralianDeliveryRegion {
  id: string;
  regionLabel: string;
  citiesCovered: string;
  dispatchDepot: DepotLocation;
  transportWindow: string;
  highlightCopy: string;
}

export const AUSTRALIAN_DELIVERY_REGIONS: AustralianDeliveryRegion[] = [
  {
    id: 'vic-melb',
    regionLabel: 'Victoria (Melbourne, Geelong & Bendigo)',
    citiesCovered: 'Melbourne, Tootgarook, Geelong, Bendigo, Ballarat & Regional Victoria',
    dispatchDepot: 'Melbourne (VIC)',
    transportWindow: '1–3 business days',
    highlightCopy:
      'Direct sales for new one-trip & mini shipping containers, sea containers, forklift ramps, and transportable offices across Melbourne, Geelong, Bendigo & Victoria.',
  },
  {
    id: 'qld-brisbane-se',
    regionLabel: 'South East Queensland (Brisbane & Gold Coast)',
    citiesCovered: 'Brisbane, Gold Coast, Sunshine Coast, Ipswich & Toowoomba (QLD)',
    dispatchDepot: 'Brisbane (QLD)',
    transportWindow: '1–3 business days',
    highlightCopy:
      'Buy 20ft & 40ft new shipping containers, container homes, dongas & transportable buildings in Brisbane, Gold Coast, Sunshine Coast, Toowoomba & QLD.',
  },
  {
    id: 'qld-north',
    regionLabel: 'North & Central Queensland',
    citiesCovered: 'Townsville, Mackay, Rockhampton, Bundaberg & Cairns (QLD)',
    dispatchDepot: 'Brisbane (QLD)',
    transportWindow: '3–6 business days',
    highlightCopy:
      'Cyclone-rated new one-trip, 40ft high cube & transportable site units dispatched for Townsville, Mackay, Rockhampton & Cairns.',
  },
  {
    id: 'nsw-act',
    regionLabel: 'New South Wales & Canberra (ACT)',
    citiesCovered: 'Sydney, Newcastle, Wollongong, Central Coast & Canberra (ACT)',
    dispatchDepot: 'Sydney (NSW)',
    transportWindow: '1–4 business days',
    highlightCopy:
      'Full NSW & Canberra delivery for 5ft, 9ft, 10ft, 12ft, 20ft & 40ft new sea containers, granny flats, and portable site offices.',
  },
  {
    id: 'wa-perth',
    regionLabel: 'Western Australia (Perth WA & Regional)',
    citiesCovered: 'Perth, Fremantle, Bunbury, Kalgoorlie, Geraldton & Regional WA',
    dispatchDepot: 'Perth (WA)',
    transportWindow: '1–4 business days',
    highlightCopy:
      'Perth WA depot stock ready for mining dongas, farm storage, mini site sheds, forklift attachments, and Perth container homes & granny flats.',
  },
  {
    id: 'sa-nt-tas',
    regionLabel: 'SA, Darwin (NT) & Tasmania',
    citiesCovered: 'Adelaide, South Australia, Darwin, Alice Springs (NT), Hobart & Launceston (TAS)',
    dispatchDepot: 'Adelaide (SA)',
    transportWindow: '2–7 business days',
    highlightCopy:
      'Buy shipping containers in Adelaide & South Australia with coordinated tilt-tray & linehaul transport to Darwin, Alice Springs, Hobart & Launceston.',
  },
];

export const CATEGORY_SEO_DIRECTORY: CategorySeoMeta[] = [
  {
    slug: 'new-shipping-containers',
    path: '/new-shipping-containers',
    label: 'New Shipping Containers',
    targetKeywords:
      'new shipping containers for sale australia, sea containers for sale australia, one-trip shipping containers, shipping container sales perth melbourne sydney brisbane adelaide',
    priceSummary: '10ft $4,900 · 20ft $5,500 · 40ft HC $7,500 (inc. GST)',
    seoTitle: 'New Shipping Containers for Sale Australia | One-Trip 10ft, 20ft & 40ft',
    seoDescription:
      'Buy new shipping containers for sale across Melbourne, Brisbane, Sydney, Perth & Adelaide. One-trip 10ft $4,900, 20ft $5,500, and 40ft high cube $7,500 AUD inc. GST.',
    introCopy:
      'New one-trip cargo shipping containers for sale Australia-wide. Single-voyage Corten steel units aligned with Australian port container ship schedules—10ft $4,900, 20ft $5,500, and 40ft High Cube $7,500 AUD inc. GST.',
    image: '/assets/aistudio/20ft2_d9bfdd7f.jpeg',
    imageAlt: 'New one-trip 20ft beige steel shipping container CICU 769575 in Australian depot yard',
  },
  {
    slug: '5ft-mini-containers',
    path: '/5ft-mini-containers',
    label: '5ft Mini Containers',
    targetKeywords:
      '5ft mini container site storage shed, 5ft shipping container for sale australia, mini steel tool shed container, compact site lockup perth melbourne sydney brisbane',
    priceSummary: 'Site Storage / Shed · $2,200 inc. GST',
    seoTitle: '5ft Mini Container – Site Storage / Shed $2,200 inc. GST',
    seoDescription:
      'Heavy-duty 5ft Mini Container Site Storage / Shed ($2,200 AUD inc. GST) with double cargo doors, welded steel lockbox, marine plywood floor & forklift pockets across Perth, Melbourne, Brisbane, Sydney & Adelaide.',
    introCopy:
      'Ultra-compact 5ft Mini Container engineered for jobsite tool lockup, tight backyard shed storage, and equipment yards — $2,200 AUD inc. GST. Features Corten corrugated steel walls, double cargo doors with welded security lockbox, air vents, dark marine plywood flooring, and integrated base forklift pockets.',
    image: '/assets/aistudio/5ft1_6ef10a8c.jpeg',
    imageAlt: '5ft Mini Container Site Storage Shed LYP5-10222 with double cargo doors and welded lockbox',
  },
  {
    slug: '9ft-mini-containers',
    path: '/9ft-mini-containers',
    label: '9ft Mini Containers',
    targetKeywords:
      '9ft mini container with door and window, 9ft shipping container for sale australia, mini site office container, portable gatehouse container perth melbourne brisbane sydney',
    priceSummary: 'Door & Window · $4,500 inc. GST',
    seoTitle: 'New 9ft Mini Container with Door & Window $4,500 inc. GST',
    seoDescription:
      'New 9ft Mini Container ($4,500 AUD inc. GST) with personnel access door, security-barred sliding glass window, twin cargo end doors, marine plywood floor & forklift pockets across Perth, Melbourne, Brisbane, Sydney & Adelaide.',
    introCopy:
      'New 9ft Mini Container fitted with a lockable personnel access door, security-grilled sliding glass window, and twin full-end cargo doors (13 m³ capacity) — $4,500 AUD inc. GST. Built with sand beige Corten corrugated steel walls, white painted interior, dark marine plywood floor, and side/end forklift pockets.',
    image: '/assets/aistudio/9ft1_e6eb9942.jpeg',
    imageAlt:
      'New 9ft mini container GMPU 906209 with side personnel door, barred sliding window, cargo doors, and forklift pockets',
  },
  {
    slug: '10ft-shipping-containers',
    path: '/10ft-shipping-containers',
    label: '10ft Containers',
    targetKeywords:
      '10ft shipping containers for sale australia, 10ft sea container for sale, small shipping containers perth melbourne brisbane sydney adelaide, 10ft storage container hire',
    priceSummary: 'New $4,900 inc. GST · Hire from $22/wk (ex GST)',
    seoTitle: '10ft Shipping Containers for Sale Australia | $4,900 inc GST',
    seoDescription:
      'Compact 10ft small shipping containers for sale for tight driveways and urban storage across Australia. New one-trip $4,900 AUD inc. GST, or hire from $22/wk ex GST.',
    introCopy:
      'Small shipping containers built for tight driveways, urban backyards, and site tool lockups. New 10ft one-trip containers at $4,900 inc. GST plus weekly rental from $22/wk ex GST.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_03.47.49_857f4d5a.jpeg',
    imageAlt: 'Sand beige 10ft small corrugated steel storage container with double cargo doors and steel lockbox',
  },
  {
    slug: '12ft-mini-containers',
    path: '/12ft-mini-containers',
    label: '12ft Mini Containers',
    targetKeywords:
      '12ft mini container with roller door, 12ft shipping container for sale australia, 12ft storage container perth melbourne brisbane sydney, roller door shipping container',
    priceSummary: 'New 12ft Roller Door $5,200 inc. GST',
    seoTitle: 'New 12ft Mini Container with Roller Door for Sale Australia | $5,200 inc GST',
    seoDescription:
      'Buy a brand-new 12ft Mini Container with full-width roller door for $5,200 inc. GST. Heavy-duty corrugated steel, marine plywood floor, and front/rear forklift pockets across Perth, Melbourne, Brisbane, Sydney & Adelaide.',
    introCopy:
      'New 12ft Mini Container with easy-lift corrugated steel roller door at A$5,200 inc. GST. Compact residential & trade footprint with front and rear forklift pockets, corner crane lugs, and dark marine plywood flooring ready for immediate dispatch.',
    image: '/assets/aistudio/12ft1_f83205ba.jpeg',
    imageAlt: 'New 12ft mini container LYP12-11303 with white roller door and front forklift pockets',
  },
  {
    slug: '20ft-shipping-containers',
    path: '/20ft-shipping-containers',
    label: '20ft Containers',
    targetKeywords:
      '20ft shipping container for sale australia, 20ft shipping container for sale qld perth melbourne sydney adelaide, 20ft sea container price, buy 20ft container, shipping container cost',
    priceSummary: 'New $5,500 inc. GST · Hire from $27/wk (ex GST)',
    seoTitle: '20ft Shipping Container for Sale Australia & QLD | $5,500 inc GST',
    seoDescription:
      'Compare 20ft shipping container prices to buy in QLD, VIC, NSW, SA & WA. New one-trip 20ft at $5,500 AUD inc. GST, or hire from $27/wk ex GST.',
    introCopy:
      'Australia’s benchmark 6m shipping container for sale across QLD, Victoria, NSW, WA, and SA. New one-trip 20ft at $5,500 inc. GST and weekly rental from $27/wk excl. GST.',
    image: '/assets/aistudio/20ft1_933b04b0.jpeg',
    imageAlt: '20ft General Purpose new one-trip container CICU 769623 with galvanized locking bars and lockbox',
  },
  {
    slug: '40ft-shipping-containers',
    path: '/40ft-shipping-containers',
    label: '40ft Containers',
    targetKeywords:
      '40ft shipping container for sale australia, 40 foot shipping containers for sale, buy 40 foot shipping containers perth melbourne sydney brisbane adelaide, 40ft high cube container price',
    priceSummary: 'New 40ft HC $7,500 inc. GST · Hire from $42/wk (ex GST)',
    seoTitle: '40ft & 40 Foot High Cube Shipping Containers for Sale Australia | $7,500 inc GST',
    seoDescription:
      'Buy 40 foot shipping containers and 40ft new high cube containers in Australia. New 40ft High Cube $7,500 AUD inc. GST or hire from $42/wk ex GST.',
    introCopy:
      'High-volume 12.19m 40 foot high cube shipping containers for sale across all Australian depots. New 40ft High Cube $7,500 inc. GST plus weekly rental from $42/wk ex GST.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_03.42.12_70a9018b.jpeg',
    imageAlt: 'Beige 40ft New High Cube shipping container with personnel door and forklift pockets in depot yard',
  },
  {
    slug: 'container-homes',
    path: '/container-homes',
    label: 'Container Homes',
    targetKeywords:
      'container homes australia, affordable container homes australia, cheap container homes australia, shipping container houses, shipping container homes perth melbourne brisbane sydney adelaide, shipping container granny flat australia, 20ft 40ft container cabin',
    priceSummary: 'From $19,900 inc. GST (20ft Cabin $19,900 · 40ft Home $29,900)',
    seoTitle: 'Container Homes, Granny Flats & Cabins Australia | From $19,900 inc GST',
    seoDescription:
      'Australia\'s most affordable shipping container homes, granny flats & insulated cabins: 20ft Cabin from $19,900 inc. GST and full 40ft 1-Bedroom Timber-Lined Home $29,900 inc. GST.',
    introCopy:
      'Australia\'s most affordable turnkey shipping container homes, granny flats, tiny homes, and insulated cabins delivered across Perth, Melbourne, Brisbane, Sydney, Adelaide, and regional Australia. 20ft Container Cabins from $19,900 inc. GST and complete 40ft 1-Bedroom Timber-Lined Container Homes for $29,900 inc. GST.',
    image: '/assets/aistudio/conhome6_b1db76f0.jpg',
    imageAlt:
      'Matte-white 40ft corrugated shipping container home exterior featuring two black-framed sliding glass patio doors, central entry door, and carriage wall lights',
  },
  {
    slug: 'shipping-container-hire',
    path: '/shipping-container-hire',
    label: 'Container Hire & Rental',
    targetKeywords:
      'shipping container hire australia, shipping container rental australia, shipping container hire perth melbourne brisbane sydney adelaide, cheap container rental, rent storage container',
    priceSummary: '10ft from $22/wk · 20ft from $27/wk · 40ft from $42/wk (ex GST)',
    seoTitle: 'Shipping Container Hire & Rental Australia | $22–$42/wk Ex GST',
    seoDescription:
      'Flexible shipping container hire and shipping container rental across Australia. Rent 10ft from $22/week, 20ft from $27/week, and 40ft from $42/week, all ex GST.',
    introCopy:
      'Flexible short- and long-term shipping container hire and rental across Australia. Rent clean, wind & watertight storage containers: 10ft from $22/week, 20ft from $27/week, and 40ft from $42/week, all ex GST.',
    image: '/assets/aistudio/cont_rentals_6bbce8eb.jpeg',
    imageAlt: 'Stacked sand-beige 10ft, 20ft and 40ft shipping containers lined in Australian rental depot yard',
  },
  {
    slug: 'forklift-attachments-for-sale',
    path: '/forklift-attachments-for-sale',
    label: 'Forklift Attachments',
    targetKeywords:
      'forklift attachments for sale australia, forklift crane, container loading ramp perth melbourne brisbane sydney, forklift tyne extensions slippers, forklift crane jib, forklift safety man cage, forklift tipping bin, forklift magnetic sweeper',
    priceSummary: 'Sweepers $249 · Slippers $385+ · Ramps $990+ · Forklift Crane $1,200 (inc. GST)',
    seoTitle: 'Forklift Attachments, Forklift Cranes & Container Ramps Australia',
    seoDescription:
      'Heavy-duty forklift attachments for sale Australia-wide: Forklift Crane ($1,200 inc. GST), container loading ramps ($990–$2,750), tyne extension slippers ($385–$829), crane jibs ($600–$2,200), safety man cages ($990), tipping bins ($1,299) & sweepers ($249).',
    introCopy:
      'Heavy-duty forklift attachments, forklift cranes ($1,200 inc. GST), and shipping container loading ramps stocked in Perth WA, Melbourne, Brisbane, Sydney & Adelaide: 6000kg–8000kg container ramps, tyne extensions, telescopic forklift cranes, spreader beams, man cages, and 1000kg tipping bins (AUD inc. GST).',
    image: '/assets/aistudio/forklift2_1ef4a368.jpeg',
    imageAlt: 'Galvanised telescopic forklift crane jib attachment mounted on forklift tynes with red swivel hook',
  },
  {
    slug: 'transportable-buildings-for-sale',
    path: '/transportable-buildings-for-sale',
    label: 'Transportable Buildings',
    targetKeywords:
      'transportable buildings for sale australia, transportable buildings for sale perth melbourne brisbane sydney adelaide, donga for sale, portable site office, glass front sales office pod, crib room, mining donga accommodation, double transportable toilet unit, folding flat pack office, demountable buildings',
    priceSummary:
      'Double Toilet $5,500 · Folding $6,200–$10,500 · Office Site $7,500 · Glass Pods $16,500 (inc. GST)',
    seoTitle:
      'Transportable Buildings, Site Offices, Double Toilets, Pods & Dongas Australia',
    seoDescription:
      'Buy transportable buildings across Perth WA, Melbourne, Brisbane, Sydney, Adelaide, Darwin & regional Australia: double transportable toilet units ($5,500), folding & insulated transportable offices ($6,200–$10,500), transportable office site ($7,500), glass-front sales office pods ($16,500) & dongas ($13,750–$18,990) inc. GST.',
    introCopy:
      'Insulated transportable buildings, folding & insulated transportable site offices ($6,200–$10,500), glazed office site cabins ($7,500), double transportable toilet units ($5,500), glass-front sales office pods ($16,500), and mining dongas delivered Australia-wide (all AUD inc. GST).',
    image: '/assets/aistudio/office1_04ca21ed.jpeg',
    imageAlt:
      'Charcoal steel framed Transportable Office Site cabin with insulated white panels and full-height sliding glass doors',
  },
];

export function isCategorySlug(value: string): value is CategorySlug {
  return CATEGORY_SEO_DIRECTORY.some((c) => c.slug === value);
}

export interface CategoryTreeItem {
  id: CategoryId;
  label: string;
  description: string;
  startingPriceAud: number;
  subcategories: {
    id: SubcategoryId;
    label: string;
    shortDesc: string;
  }[];
}

export const SHOP_TAXONOMY: CategoryTreeItem[] = [
  {
    id: 'new-containers',
    label: 'New Shipping Containers',
    description:
      'One-trip cargo & mini shipping containers for sale Australia-wide: 5ft Mini ($2,200 inc. GST), 9ft Door & Window ($4,500 inc. GST), 10ft New ($4,900 inc. GST), 12ft Roller Door ($5,200 inc. GST), 20ft New ($5,500 inc. GST), and 40ft High Cube ($7,500 inc. GST).',
    startingPriceAud: 2200,
    subcategories: [
      { id: '5ft-new', label: '5ft Mini Site Storage / Shed ($2,200)', shortDesc: 'Double-door lockup shed inc. GST' },
      { id: '9ft-new', label: '9ft Mini w/ Door & Window ($4,500)', shortDesc: 'PA door + barred window + cargo doors inc. GST' },
      { id: '10ft-new', label: '10ft New ($4,900 inc. GST)', shortDesc: 'Small storage container' },
      { id: '12ft-new', label: '12ft Mini Roller Door ($5,200)', shortDesc: 'New mini container w/ roller door inc. GST' },
      { id: '20ft-new', label: '20ft New ($5,500 inc. GST)', shortDesc: 'One-trip 20ft container inc. GST' },
      { id: '40ft-new', label: '40ft High Cube ($7,500 inc. GST)', shortDesc: 'Extra-height 12.19m High Cube storage' },
    ],
  },
  {
    id: 'container-homes',
    label: 'Container Homes, Granny Flats & Cabins ($19,900+)',
    description:
      'Australia\'s most affordable turnkey shipping container homes, granny flats & cabins: 20ft Cabin $19,900 inc. GST and complete 40ft 1-Bedroom Timber-Lined Home $29,900 inc. GST.',
    startingPriceAud: 19900,
    subcategories: [
      {
        id: 'container-homes-custom',
        label: 'Container Homes & Granny Flats ($19,900–$29,900)',
        shortDesc: '20ft Cabins $19,900 & 40ft 1-Bed Homes $29,900 inc. GST',
      },
    ],
  },
  {
    id: 'container-hire',
    label: 'Container Hire & Rental (Weekly Ex GST)',
    description:
      'Shipping container rental & hire: 10ft from $22/wk, 20ft from $27/wk, and 40ft from $42/wk ex GST.',
    startingPriceAud: 22,
    subcategories: [
      {
        id: 'hire-units',
        label: '10ft, 20ft & 40ft Weekly Hire / Rental',
        shortDesc: '$22/wk, $27/wk & $42/wk ex GST',
      },
    ],
  },
  {
    id: 'forklift-attachments',
    label: 'Forklift Attachments & Container Ramps (Inc. GST)',
    description:
      'Container loading ramps (6000kg $990 to 8000kg $2,750), tyne extension slippers ($385–$829), Forklift Crane ($1,200), crane jibs & spreader beams ($600–$2,200), safety man cages ($990), tipping bins ($1,299) & magnetic sweepers ($249).',
    startingPriceAud: 249,
    subcategories: [
      {
        id: 'forklift-ramps-slippers',
        label: 'Container Ramps ($990+) & Tyne Slippers ($385+)',
        shortDesc: '6000kg–8000kg ramps & 1.6m–2.1m+ fork slippers',
      },
      {
        id: 'forklift-jibs-spreaders',
        label: 'Forklift Crane ($1,200), Jibs ($600+) & Spreader Beams ($2,200)',
        shortDesc: 'Tilting telescopic crane, towball jibs & 9000kg beams',
      },
      {
        id: 'forklift-cages-bins',
        label: 'Safety Man Cages ($990), Tipping Bins ($1,299) & Sweepers ($249)',
        shortDesc: 'AS-compliant work cages, skip bins & linkage hitches',
      },
    ],
  },
  {
    id: 'transportable-buildings',
    label: 'Transportable Buildings, Site Offices & Dongas (Inc. GST)',
    description:
      'Double transportable toilet units ($5,500), folding & insulated site offices ($6,200–$10,500), glazed office site cabins ($7,500), glass-front sales office pods ($16,500) & dongas ($13,750–$18,990) inc. GST.',
    startingPriceAud: 5500,
    subcategories: [
      {
        id: 'transportable-offices-pods',
        label: 'Folding ($6,200–$10,500), Office Site ($7,500) & Glass Pods ($16,500)',
        shortDesc: 'Folding offices, glazed cabins & rounded glass-front pods',
      },
      {
        id: 'transportable-ablution-donga',
        label: 'Double Toilet Units ($5,500) & Accommodation Dongas ($13,750+)',
        shortDesc: 'Twin-cubicle pre-plumbed toilet units & kitchenette cabins',
      },
    ],
  },
];

export const CONTAINER_PRODUCTS: ContainerProduct[] = [
  {
    id: 'prod-20ft-new',
    slug: '20ft-new-shipping-container',
    name: '20ft New One-Trip Container',
    sku: 'AIM-20GP-NEW',
    categoryId: 'new-containers',
    categoryLabel: 'New Shipping Containers',
    categorySlugs: ['new-shipping-containers', '20ft-shipping-containers'],
    subcategoryId: '20ft-new',
    subcategoryLabel: '20ft New ($5,500 inc. GST)',
    priceAud: 5500,
    priceLabelOverride: 'AUD inc. GST',
    sizeFt: 20,
    tag: 'One-Trip · $5,500 inc. GST',
    featured: true,
    shortDescription:
      '20ft New One-Trip shipping container for A$5,500 (inc. GST). New one-trip cargo container across Melbourne, Brisbane QLD, Sydney, Adelaide & Perth WA.',
    fullDescription:
      'Ideal when buying a new 20ft shipping container in QLD, Victoria, NSW, SA, or Perth WA at A$5,500 inc. GST. Arrives off international shipping lines on a single cargo trip with factory steel lockbox, easy-open doors, and 28mm marine plywood floor.',
    image: '/assets/aistudio/20ft1_933b04b0.jpeg',
    imageAlt: 'New one-trip 20ft beige corrugated steel shipping container CICU 769623 with galvanized door gear and lockbox',
    gallery: [
      {
        src: '/assets/aistudio/20ft1_933b04b0.jpeg',
        alt: 'Front and side exterior view of 20ft new one-trip shipping container with lockbox and weight markings',
      },
      {
        src: '/assets/aistudio/20ft2_d9bfdd7f.jpeg',
        alt: 'Full-length exterior view of 20ft new one-trip shipping container CICU 769575 showing doors and lockbox',
      },
      {
        src: '/assets/aistudio/20ft3_a0a96e4c.jpeg',
        alt: 'Clean bright white painted corrugated steel interior and roof tie-down rings of 20ft new container',
      },
    ],
    depots: ['Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)', 'Perth (WA)'],
    variants: [
      {
        id: '20ft-new-gp',
        label: '20ft New One-Trip Standard (2.59m High)',
        condition: 'New One-Trip',
        priceAud: 5500,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '6,058 × 2,438 × 2,591 mm',
      internalDimensions: '5,898 × 2,352 × 2,393 mm',
      doorOpening: '2,340 × 2,280 mm',
      tareWeight: '2,100 kg',
      maxPayload: '28,380 kg (30,480 kg Max Gross)',
      cubicCapacity: '33.2 m³',
      flooring: '28mm Marine Grade Plywood',
      steelGrade: 'SPA-H Corten Anti-Corrosive Steel',
      lockBox: 'Factory Welded Steel Lockbox',
    },
  },
  {
    id: 'prod-40ft-hc-new',
    slug: '40ft-new-high-cube-container',
    name: '40ft New High Cube Container',
    sku: 'AIM-40HC-NEW',
    categoryId: 'new-containers',
    categoryLabel: 'New Shipping Containers',
    categorySlugs: ['new-shipping-containers', '40ft-shipping-containers'],
    subcategoryId: '40ft-new',
    subcategoryLabel: '40ft High Cube ($7,500 inc. GST)',
    priceAud: 7500,
    priceLabelOverride: 'AUD inc. GST',
    sizeFt: 40,
    tag: 'One-Trip · $7,500 inc. GST',
    featured: true,
    shortDescription:
      '40ft New High Cube Container (2.90m high) for A$7,500 (inc. GST) with personnel access door, interior LED ceiling lighting, double cargo doors, and forklift pockets.',
    fullDescription:
      'Flagship 40ft New High Cube Container in Australia at A$7,500 inc. GST with a generous 76.4 m³ capacity. Finished in clean light beige steel inside and out, featuring a keyed steel personnel access (PA) door, exterior electrical box, twin linear ceiling lights down the full length, heavy-duty coated floor, rear double cargo doors, and base forklift pockets.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_03.42.12_70a9018b.jpeg',
    imageAlt:
      'Beige 40ft New High Cube container exterior showing personnel access door, lever handle, exterior switch box, and base forklift pockets',
    gallery: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_03.42.12_70a9018b.jpeg',
        alt: 'Front-left 3/4 exterior view of 40ft New High Cube container showing personnel door, exterior junction box, and base forklift pockets',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_03.42.12__1__883d8e94.jpeg',
        alt: 'Front-right 3/4 exterior view of 40ft New High Cube container in depot yard with personnel door and corner castings',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_03.42.13_8698b481.jpeg',
        alt: 'Interior full-length view of 40ft New High Cube container showing twin ceiling LED batten lights, painted steel walls, floor, and rear double cargo doors',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_03.47.49__1__535aa88c.jpeg',
        alt: '40ft New High Cube container positioned on tilt-tray delivery trailer ready for nationwide Australian dispatch',
      },
    ],
    depots: ['Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)', 'Perth (WA)'],
    variants: [
      {
        id: '40ft-new-hc-std',
        label: '40ft New High Cube Container (PA Door, Lighting & Cargo Doors)',
        condition: 'New One-Trip',
        priceAud: 7500,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '12,192 × 2,438 × 2,896 mm',
      internalDimensions: '12,032 × 2,352 × 2,698 mm',
      doorOpening: 'Keyed PA Entry Door + Rear Double Cargo Doors',
      tareWeight: '3,940 kg',
      maxPayload: '28,560 kg',
      cubicCapacity: '76.4 m³',
      flooring: 'Heavy-Duty Coated Commercial Container Floor',
      steelGrade: 'SPA-H Corrugated Corten Steel',
      lockBox: 'Keyed Lever Lockset + Base Forklift Pockets',
    },
    specOverrides: [
      { label: 'Price (AUD Inc. GST)', value: '$7,500 inc. GST (Ex-Depot Dispatch)' },
      { label: 'Doors & Access', value: 'Keyed Steel Personnel Access Door + Full End Double Cargo Doors' },
      { label: 'Lighting & Finish', value: 'Twin Linear Ceiling Batten Lights + Bright White/Beige Interior' },
      { label: 'Handling & Lift', value: 'ISO Corner Castings + Built-In Base Forklift Pockets' },
    ],
  },
  {
    id: 'prod-10ft-new',
    slug: '10ft-new-shipping-container',
    name: '10ft New One-Trip Container',
    sku: 'AIM-10GP-NEW',
    categoryId: 'new-containers',
    categoryLabel: 'New Shipping Containers',
    categorySlugs: ['new-shipping-containers', '10ft-shipping-containers'],
    subcategoryId: '10ft-new',
    subcategoryLabel: '10ft New ($4,900 inc. GST)',
    priceAud: 4900,
    priceLabelOverride: 'AUD inc. GST',
    sizeFt: 10,
    tag: 'Small Container · $4,900 inc. GST',
    featured: true,
    shortDescription:
      '10ft New One-Trip shipping container for A$4,900 (inc. GST). Small storage shipping container with factory lockbox and forklift pockets.',
    fullDescription:
      'Dedicated factory-built 10ft small shipping container for sale in Australia at A$4,900 inc. GST. Ideal for tight residential driveways, Bendigo/Melbourne alleys, Brisbane urban blocks, and site tool lockups.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_03.47.49_857f4d5a.jpeg',
    imageAlt: 'Sand beige 10ft corrugated steel shipping container MWLU 350004 with double cargo doors, locking bars, and steel lockbox',
    depots: ['Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)', 'Perth (WA)'],
    variants: [
      {
        id: '10ft-new-gp',
        label: '10ft New One-Trip Small Storage Container',
        condition: 'New One-Trip',
        priceAud: 4900,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '2,991 × 2,438 × 2,591 mm',
      internalDimensions: '2,831 × 2,350 × 2,390 mm',
      doorOpening: '2,340 × 2,280 mm',
      tareWeight: '1,300 kg',
      maxPayload: '8,860 kg',
      cubicCapacity: '15.9 m³',
      flooring: '28mm Marine Grade Plywood',
      steelGrade: 'SPA-H Corten Steel',
      lockBox: 'Factory Heavy-Duty Steel Lockbox',
    },
  },
  {
    id: 'prod-12ft-roller-door',
    slug: '12ft-new-mini-container-roller-door',
    name: 'New 12ft Mini Container with Roller Door',
    sku: 'AIM-12MINI-RD',
    categoryId: 'new-containers',
    categoryLabel: '12ft Mini Containers',
    categorySlugs: ['12ft-mini-containers', 'new-shipping-containers'],
    subcategoryId: '12ft-new',
    subcategoryLabel: '12ft Mini Roller Door ($5,200)',
    priceAud: 5200,
    priceLabelOverride: 'AUD inc. GST',
    sizeFt: 12,
    tag: 'New · Roller Door · $5,200 inc GST',
    featured: true,
    shortDescription:
      'New 12ft Mini Container with Roller Door for A$5,200 inc. GST. Features front & rear forklift pockets, corner lifting lugs, internal lashing rings, and marine plywood floor.',
    fullDescription:
      'Compact new 12ft mini storage container fitted with a full-width corrugated roller door (Unit stencil LYP12-11303). Built with heavy-duty Corten steel corrugated walls, bright white painted interior, dark marine plywood floor, twin front internal tie-down rings, ventilation louver, and integrated forklift pockets on both front and rear ends for effortless yard positioning.',
    image: '/assets/aistudio/12ft1_f83205ba.jpeg',
    imageAlt:
      'New 12ft mini container LYP12-11303 exterior front-right 3/4 view showing white roller door and forklift pockets',
    gallery: [
      {
        src: '/assets/aistudio/12ft1_f83205ba.jpeg',
        alt: 'Front-right 3/4 view of new 12ft mini container LYP12-11303 with closed white roller door and front forklift pockets',
      },
      {
        src: '/assets/aistudio/12ft2_515f7da8.jpeg',
        alt: 'Front-left 3/4 view of new 12ft mini container LYP12-11303 showing roller door lift handles and side wall',
      },
      {
        src: '/assets/aistudio/12ft3_f424d764.jpeg',
        alt: 'Front view with roller door open showing clean white painted corrugated steel interior, dark marine plywood floor, and tie-down rings',
      },
      {
        src: '/assets/aistudio/12ft4_85f2ce91.jpeg',
        alt: 'Rear-right 3/4 view of new 12ft mini container showing corrugated steel wall, vent louver, and rear forklift pockets',
      },
      {
        src: '/assets/aistudio/12ft5_468a9352.jpeg',
        alt: 'Rear-left 3/4 view of new 12ft mini container showing beige corrugated steel body, corner castings, and rear forklift pockets',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: '12ft-new-roller-door-std',
        label: 'New 12ft Mini Container with Roller Door (Beige / White Interior)',
        condition: 'New One-Trip',
        priceAud: 5200,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '3,658 × 2,438 × 2,591 mm',
      internalDimensions: '3,498 × 2,350 × 2,390 mm',
      doorOpening: 'Full-Width Steel Roller Shutter (Twin Lift Handles)',
      tareWeight: '1,480 kg',
      maxPayload: '10,520 kg',
      cubicCapacity: '19.6 m³',
      flooring: '28mm Dark Marine Plywood + Front Tie-Down Rings',
      steelGrade: 'SPA-H Corten Anti-Corrosive Steel (Sand Beige)',
      lockBox: 'Key-Lockable Roller Shutter + Front & Rear Forklift Pockets',
    },
  },
  {
    id: 'prod-5ft-mini-shed',
    slug: '5ft-mini-container-site-storage-shed',
    name: '5ft Mini Container – Site Storage / Shed',
    sku: 'AIM-5MINI-SHED',
    categoryId: 'new-containers',
    categoryLabel: '5ft Mini Containers',
    categorySlugs: ['5ft-mini-containers', 'new-shipping-containers'],
    subcategoryId: '5ft-new',
    subcategoryLabel: '5ft Mini Site Storage / Shed ($2,200)',
    priceAud: 2200,
    priceLabelOverride: 'AUD inc. GST',
    sizeFt: 5,
    tag: 'Site Storage / Shed · $2,200 inc. GST',
    featured: true,
    shortDescription:
      '5ft Mini Container – Site Storage / Shed (Unit LYP5-10222) at A$2,200 (inc. GST). Weatherproof Corten steel site shed with twin cargo doors, welded lockbox, marine ply floor & forklift pockets.',
    fullDescription:
      'Purpose-built 5ft Mini Container for tight residential driveways, backyard sheds, and mobile jobsite tool security (Unit stencil LYP5-10222). Constructed from heavy-duty light grey corrugated steel with twin lockable cargo doors, welded anti-tamper steel lockbox, rubber weather gaskets, side ventilation louvers, dark marine plywood floor, corner lifting castings, and built-in base forklift pockets.',
    image: '/assets/aistudio/5ft1_6ef10a8c.jpeg',
    imageAlt:
      '5ft Mini Container Site Storage Shed LYP5-10222 front closed double cargo doors with welded steel lockbox and forklift pockets',
    gallery: [
      {
        src: '/assets/aistudio/5ft1_6ef10a8c.jpeg',
        alt: 'Front view of 5ft Mini Container Site Storage Shed LYP5-10222 showing closed double cargo doors, twin locking bars, welded lockbox, and forklift pockets',
      },
      {
        src: '/assets/aistudio/5ft2_2b4b0d72.jpeg',
        alt: 'Rear and side 3/4 exterior view of 5ft Mini Container showing corrugated steel panels, ventilation louver, and corner lifting castings',
      },
      {
        src: '/assets/aistudio/5ft3_d604731b.jpeg',
        alt: 'Front open-door view of 5ft Mini Container revealing light grey corrugated steel interior, dark marine plywood flooring, and base forklift pockets',
      },
      {
        src: '/assets/aistudio/5ft4_f003a82f.jpeg',
        alt: 'Side 3/4 view of 5ft Mini Container LYP5-10222 with door opened showing heavy hinges, lockbox, vent, and side forklift pockets',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: '5ft-mini-site-shed',
        label: '5ft Mini Container – Site Storage / Shed (Double Cargo Doors)',
        condition: 'New One-Trip',
        priceAud: 2200,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: 'Approx. 1,524 × 1,600 × 1,900 mm (5ft Cube)',
      internalDimensions: 'Clean Corrugated Steel Tool & Shed Bay',
      doorOpening: 'Full-Width Twin Steel Cargo Doors + Welded Lockbox',
      tareWeight: 'Approx. 580 kg',
      maxPayload: 'Heavy Site Equipment & Tool Storage Rated',
      cubicCapacity: '4.6 m³',
      flooring: '28mm Heavy-Duty Dark Marine Plywood',
      steelGrade: 'SPA-H Corten Corrugated Steel (Light Grey)',
      lockBox: 'Factory Welded Steel Lockbox + Twin Forklift Pockets',
    },
  },
  {
    id: 'prod-9ft-door-window',
    slug: '9ft-new-mini-container-door-and-window',
    name: 'New 9ft Mini Container with Door and Window',
    sku: 'AIM-9MINI-DW',
    categoryId: 'new-containers',
    categoryLabel: '9ft Mini Containers',
    categorySlugs: ['9ft-mini-containers', 'new-shipping-containers'],
    subcategoryId: '9ft-new',
    subcategoryLabel: '9ft Mini w/ Door & Window ($4,500)',
    priceAud: 4500,
    priceLabelOverride: 'AUD inc. GST',
    sizeFt: 9,
    tag: 'New · Door & Window · $4,500 inc. GST',
    featured: true,
    shortDescription:
      'New 9ft Mini Container with Door and Window (Unit GMPU 906209 2 · 13 m³) at A$4,500 (inc. GST). Includes lockable side PA door, barred sliding glass window, twin cargo end doors & forklift pockets.',
    fullDescription:
      'Versatile brand-new 9ft Mini Container (Unit stencil GMPU 906209 [2]) configured with both a lockable steel personnel access door (supplied with keys) and a security-barred sliding window alongside full double cargo doors at the front end. Finished in sand beige Corten corrugated steel with a clean white interior, dark marine plywood floor, 3,000 kg payload rating (3,900 kg max gross / 900 kg tare), ventilation louver, and integrated forklift pockets on both the side wall and end sill.',
    image: '/assets/aistudio/9ft1_e6eb9942.jpeg',
    imageAlt:
      'New 9ft mini container GMPU 906209 exterior view showing side personnel door, security-grilled sliding window, and cargo doors',
    gallery: [
      {
        src: '/assets/aistudio/9ft1_e6eb9942.jpeg',
        alt: 'Side-front 3/4 view of new 9ft mini container GMPU 906209 highlighting the steel personnel door, security-barred sliding glass window, and cargo end',
      },
      {
        src: '/assets/aistudio/9ft5_67791c02.jpeg',
        alt: 'Front-right 3/4 view of 9ft mini container GMPU 906209 showing closed twin cargo doors, welded lockbox, factory payload markings (13 m³), and side window',
      },
      {
        src: '/assets/aistudio/9ft2_7b7c4183.jpeg',
        alt: 'Front open cargo door interior view showing white corrugated steel walls, dark marine plywood floor, interior personnel door, barred window, and front forklift pockets',
      },
      {
        src: '/assets/aistudio/9ft6_c8cc181b.jpeg',
        alt: 'Interior view through open side personnel access door with lockset and keys revealing clean corrugated bay and dark plywood flooring',
      },
      {
        src: '/assets/aistudio/9ft4_ccacb4d7.jpeg',
        alt: 'Side exterior view of 9ft mini container GMPU 906209 with front cargo door folded open showing vent louver and CSC compliance plate',
      },
      {
        src: '/assets/aistudio/9ft3_1db3274e.jpeg',
        alt: 'Opposite corrugated steel side wall view of 9ft mini container GMPU 906209 showing corner castings and twin side forklift pockets',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: '9ft-new-door-window-std',
        label: 'New 9ft Mini Container with PA Door, Security Window & Cargo Doors',
        condition: 'New One-Trip',
        priceAud: 4500,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: 'Approx. 2,740 × 2,200 × 2,260 mm (9ft Unit)',
      internalDimensions: '2,580 × 2,110 × 2,060 mm',
      doorOpening: 'Side Steel PA Door + Twin End Cargo Doors + Security-Barred Sliding Window',
      tareWeight: '900 kg (1,980 lb)',
      maxPayload: '3,000 kg (3,900 kg Max Gross)',
      cubicCapacity: '13.0 m³ (460 cu.ft)',
      flooring: '28mm Heavy-Duty Dark Marine Plywood',
      steelGrade: 'SPA-H Corten Corrugated Steel (Sand Beige / White Interior)',
      lockBox: 'Keyed PA Door Lockset + Cargo Door Welded Lockbox + Forklift Pockets',
    },
  },
  {
    id: 'prod-container-home',
    slug: 'container-homes-granny-flat-cabin-australia',
    name: 'Container Homes, Granny Flats & Cabins',
    sku: 'AIM-HOME-40',
    categoryId: 'container-homes',
    categoryLabel: 'Container Homes',
    categorySlugs: ['container-homes'],
    subcategoryId: 'container-homes-custom',
    subcategoryLabel: 'Most Affordable AU Price · From $19,900 inc. GST',
    priceAud: 19900,
    priceLabelOverride: 'From (AUD inc. GST)',
    tag: 'From $19,900 inc. GST',
    featured: true,
    shortDescription:
      'Australia\'s most affordable shipping container homes, granny flats & cabins: 20ft Studio Cabin A$19,900 inc. GST & complete 40ft 1-Bedroom Timber-Lined Container Home A$29,900 inc. GST.',
    fullDescription:
      'Engineered as the most affordable complete container homes, granny flats, and cabins in Australia (AUD inc. GST). Exterior finished in crisp white corrugated ISO steel with two black-framed sliding glass patio doors, central panelled entry door with frosted window, and four matte-black wall sconces. Interior lined floor-to-ceiling in knotty tongue-and-groove pine with waterproof plank flooring, L-shaped matte-black shaker kitchen (butcher-block benchtops, stainless refrigerator, 4-burner electric range/oven, overhead microwave hood, stainless sink & pull-down mixer), recessed hallway laundry nook with stacked front-load washer & dryer, full ensuite bathroom (curved corner glass shower, toilet, vanity & heater), dual split-system AC units, ceiling fans, LED downlights, and private bedroom with 4-door bi-fold wardrobe.',
    image: '/assets/aistudio/conhome6_b1db76f0.jpg',
    imageAlt:
      'Matte-white 40ft shipping container home exterior with dual black sliding glass patio doors, black central entry door, and exterior sconces',
    gallery: [
      {
        src: '/assets/aistudio/conhome6_b1db76f0.jpg',
        alt: 'Front exterior elevation of white 40ft corrugated container home with twin black sliding patio doors, central entry door, and four wall sconces',
      },
      {
        src: '/assets/aistudio/conhome10_465aa2f6.jpg',
        alt: 'Open-plan living room looking toward peninsula kitchen bench, black entry door, ceiling fan, LED downlights, and wide patio slider',
      },
      {
        src: '/assets/aistudio/conhome8_3616ccd7.jpg',
        alt: 'Sunlit living zone with dual sliding glass doors, wall-mounted split-system air conditioner, timber-plank flooring, and knotty-pine lining',
      },
      {
        src: '/assets/aistudio/conhome2_cc0d7c08.jpg',
        alt: 'Wide interior view across living area, matte-black kitchen peninsula, and central hallway corridor lined in pine',
      },
      {
        src: '/assets/aistudio/conhome3_0fe95689.jpg',
        alt: 'Full kitchen elevation with stainless fridge/freezer, matte-black shaker cabinetry, stainless microwave rangehood, 4-burner electric oven, sink, and butcher-block counter',
      },
      {
        src: '/assets/aistudio/conhome1_9a799fb5.jpg',
        alt: 'Kitchen perspective showing solid butcher-block breakfast bar, stainless steel fridge, gooseneck mixer tap, and panelled front entry door',
      },
      {
        src: '/assets/aistudio/conhome4_a1bedd7c.jpg',
        alt: 'Kitchen and hallway perspective highlighting flush LED ceiling lighting, tall stainless refrigerator, and pine tongue-and-groove interior',
      },
      {
        src: '/assets/aistudio/conhome5_d39863ad.jpg',
        alt: 'Kitchen looking toward living room end patio doors, overhead split-system air conditioner, ceiling fan, and large sliding window wall',
      },
      {
        src: '/assets/aistudio/conhome7_26b7419c.jpg',
        alt: 'Close-up of L-shaped butcher-block timber benchtops, 4-burner electric cooktop & oven, stainless sink w/ gooseneck tap, and black shaker cabinets',
      },
      {
        src: '/assets/aistudio/conhome11_7bd6fcb3.jpg',
        alt: 'Central pine-lined hallway showing recessed laundry alcove with stacked front-load washer and dryer',
      },
      {
        src: '/assets/aistudio/conhome16_4a884070.jpg',
        alt: 'Full bathroom featuring curved-glass corner shower enclosure, dual-flush ceramic toilet, compact timber vanity basin, and electric baseboard heater',
      },
      {
        src: '/assets/aistudio/conhome12_43bfdea2.jpg',
        alt: 'Private bedroom suite fitted with split-system air conditioner, ceiling fan, recessed LED lighting, and sliding glass patio door',
      },
      {
        src: '/assets/aistudio/conhome13_74c911e6.jpg',
        alt: 'Private bedroom looking toward built-in 4-panel knotty-pine bi-fold wardrobe closet, hallway doorway, and patio slider',
      },
      {
        src: '/assets/aistudio/conhome9_2ca1605c.jpg',
        alt: '3D architectural floorplan render illustrating Bedroom, Wardrobe, Bathroom, Laundry Hall, L-Shaped Kitchen, and Living Room',
      },
      {
        src: '/assets/aistudio/conhome17_34007508.jpg',
        alt: '2D dimensioned floorplan (Total 272 sq. ft / ~25.3 m²) showing Bedroom 12ft3 x 7ft1, Bath 5ft10 x 4ft4, Hall 9ft1 x 7ft1, Kitchen 8ft3 x 7ft1, Living 8ft5 x 7ft1',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'home-20ft-cabin',
        label: '20ft Container Cabin / Granny Flat (Pine-Lined, Bath & Kitchenette)',
        condition: 'Container Home',
        priceAud: 19900,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'home-40ft-tiny',
        label: '40ft 1-Bedroom Timber-Lined Container Home (Kitchen, Laundry, Bath & Split AC)',
        condition: 'Container Home',
        priceAud: 29900,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '6,058 / 12,192 × 2,438 × 2,896 mm (20ft / 40ft HC)',
      internalDimensions: '272 sq. ft (~25.3 m²) 1-Bed Floorplan (40ft) · 136 sq. ft (20ft)',
      doorOpening: '2 × Sliding Glass Patio Doors + Central Frosted Steel Entry Door',
      tareWeight: '3,400 kg (20ft) – 5,800 kg (40ft Fitout)',
      maxPayload: 'Full Structural ISO Corten Steel Frame w/ Thermal Insulation',
      cubicCapacity: 'Bedroom + Full Bath + Laundry + L-Kitchen + Living Room',
      flooring: 'Waterproof Hybrid Light Oak Plank Flooring',
      steelGrade: 'White Painted Corten Steel + Full Knotty-Pine Tongue & Groove',
      lockBox: 'Keyed Patio Sliders & Deadlocked Architectural Entry Door',
    },
    specOverrides: [
      {
        label: 'Australia\'s Best Price (Inc. GST)',
        value: '20ft Cabin / Granny Flat $19,900 · 40ft 1-Bed Home $29,900 (inc. GST)',
      },
      {
        label: '40ft Room Dimensions (272 sq. ft)',
        value: 'Bedroom 12\'3"×7\'1" · Bath 5\'10"×4\'4" · Hall 9\'1"×7\'1" · Kitchen 8\'3"×7\'1" · Living 8\'5"×7\'1"',
      },
      {
        label: 'Kitchen & Laundry Appliances',
        value: 'Stainless Fridge, 4-Burner Stove/Oven, Microwave Hood, Sink & Stacked Washer/Dryer Nook',
      },
      {
        label: 'Climate, Timber & Bathroom',
        value: 'Full Knotty-Pine Interior, Dual Split-System AC, Ceiling Fans & Curved Glass Shower',
      },
    ],
  },
  {
    id: 'prod-hire-10ft',
    slug: '10ft-shipping-container-hire',
    name: '10ft Storage Container Hire & Rental',
    sku: 'AIM-HIRE-10FT',
    categoryId: 'container-hire',
    categoryLabel: 'Container Hire',
    categorySlugs: ['shipping-container-hire', '10ft-shipping-containers'],
    subcategoryId: 'hire-units',
    subcategoryLabel: 'Weekly Hire · From $22/wk ex GST',
    priceAud: 22,
    priceUnitSuffix: '/ week ex GST',
    sizeFt: 10,
    tag: 'Rental · $22/wk ex GST',
    featured: false,
    shortDescription:
      '10ft shipping container rental & hire from A$22 per week (ex GST) for residential renovations, driveways, and small site tool lockups.',
    fullDescription:
      'Flexible short- and long-term shipping container rental across Australia starting from A$22 per week ex GST. Delivered via tilt-tray with steel security lockbox fitted.',
    image: '/assets/aistudio/cont_rentals_6bbce8eb.jpeg',
    imageAlt: '10ft storage containers lined in Australian rental depot yard ready for hire dispatch',
    depots: ['Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)', 'Perth (WA)'],
    variants: [
      {
        id: 'hire-10ft-std',
        label: '10ft Storage Container Hire (Weekly Rate)',
        condition: 'Container Hire',
        priceAud: 22,
        priceSuffix: '/ week ex GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '2,991 × 2,438 × 2,591 mm',
      internalDimensions: '2,831 × 2,350 × 2,390 mm',
      doorOpening: '2,340 × 2,280 mm',
      tareWeight: '1,300 kg',
      maxPayload: '8,860 kg',
      cubicCapacity: '15.9 m³',
      flooring: '28mm Marine Grade Plywood',
      steelGrade: 'Wind & Watertight Corten Steel',
      lockBox: 'Steel Security Lockbox Fitted',
    },
  },
  {
    id: 'prod-hire-20ft',
    slug: '20ft-shipping-container-hire',
    name: '20ft Site & Storage Container Hire & Rental',
    sku: 'AIM-HIRE-20FT',
    categoryId: 'container-hire',
    categoryLabel: 'Container Hire',
    categorySlugs: ['shipping-container-hire', '20ft-shipping-containers'],
    subcategoryId: 'hire-units',
    subcategoryLabel: 'Weekly Hire · From $27/wk ex GST',
    priceAud: 27,
    priceUnitSuffix: '/ week ex GST',
    sizeFt: 20,
    tag: 'Rental · $27/wk ex GST',
    featured: true,
    shortDescription:
      'Rent a 20ft shipping container from A$27 per week (ex GST) for home moves, retail overflow, or commercial construction sites Australia-wide.',
    fullDescription:
      'Australia’s go-to 20ft shipping container rental for home moves, retail overflow, and commercial sites from A$27 per week ex GST. Flexible minimum terms and fast depot dispatch.',
    image: '/assets/aistudio/cont_rentals_6bbce8eb.jpeg',
    imageAlt: '20ft site storage containers available for weekly rental in Australian depot yard',
    depots: ['Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)', 'Perth (WA)'],
    variants: [
      {
        id: 'hire-20ft-std',
        label: '20ft Site / Storage Container Hire (Weekly Rate)',
        condition: 'Container Hire',
        priceAud: 27,
        priceSuffix: '/ week ex GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '6,058 × 2,438 × 2,591 mm',
      internalDimensions: '5,898 × 2,352 × 2,393 mm',
      doorOpening: '2,340 × 2,280 mm',
      tareWeight: '2,230 kg',
      maxPayload: '28,250 kg',
      cubicCapacity: '33.2 m³',
      flooring: '28mm Marine Grade Plywood',
      steelGrade: 'Wind & Watertight Corten Steel',
      lockBox: 'Steel Security Lockbox Fitted',
    },
  },
  {
    id: 'prod-hire-40ft',
    slug: '40ft-shipping-container-hire',
    name: '40ft Bulk Storage Container Hire & Rental',
    sku: 'AIM-HIRE-40FT',
    categoryId: 'container-hire',
    categoryLabel: 'Container Hire',
    categorySlugs: ['shipping-container-hire', '40ft-shipping-containers'],
    subcategoryId: 'hire-units',
    subcategoryLabel: 'Weekly Hire · From $42/wk ex GST',
    priceAud: 42,
    priceUnitSuffix: '/ week ex GST',
    sizeFt: 40,
    tag: 'Rental · $42/wk ex GST',
    featured: false,
    shortDescription:
      '40ft shipping container rental from A$42 per week (ex GST) for seasonal warehousing, farm machinery, or civil engineering projects.',
    fullDescription:
      'High-capacity 40ft shipping container hire from A$42 per week ex GST with nationwide side-loader transport across Victoria, Queensland, NSW, SA, and WA.',
    image: '/assets/aistudio/cont_rentals_6bbce8eb.jpeg',
    imageAlt: '40ft warehouse storage containers available for weekly rental at Australian depot yard',
    depots: ['Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)', 'Perth (WA)'],
    variants: [
      {
        id: 'hire-40ft-std',
        label: '40ft Storage Container Hire (Weekly Rate)',
        condition: 'Container Hire',
        priceAud: 42,
        priceSuffix: '/ week ex GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '12,192 × 2,438 × 2,591 mm',
      internalDimensions: '12,032 × 2,352 × 2,393 mm',
      doorOpening: '2,340 × 2,280 mm',
      tareWeight: '3,750 kg',
      maxPayload: '26,730 kg',
      cubicCapacity: '67.7 m³',
      flooring: '28mm Marine Grade Plywood',
      steelGrade: 'Wind & Watertight Corten Steel',
      lockBox: 'Steel Security Lockbox Fitted',
    },
  },
  {
    id: 'prod-forklift-ramps',
    slug: 'forklift-container-loading-ramps',
    name: 'Forklift Container Loading Ramps (6000kg – 8000kg)',
    sku: 'AIM-FL-RAMP',
    categoryId: 'forklift-attachments',
    categoryLabel: 'Forklift Attachments',
    categorySlugs: ['forklift-attachments-for-sale'],
    subcategoryId: 'forklift-ramps-slippers',
    subcategoryLabel: 'Container Loading Ramps ($990–$2,750)',
    priceAud: 990,
    priceLabelOverride: 'From (AUD inc. GST)',
    tag: 'Container Ramps · $990–$2,750',
    featured: true,
    shortDescription:
      'Heavy-duty forklift container loading ramps from A$990 (6000kg), A$1,350 (6500kg Heavy Duty) & A$2,750 (8000kg Super Duty) inc. GST.',
    fullDescription:
      'Bridge straight from concrete yard aprons into 20ft and 40ft shipping containers safely with anti-slip steel tread plate ramps. Includes integrated forklift transport pockets, side safety kerbs, and locking safety chains for fast container anchoring.',
    image: '/src/assets/images/forklift_container_ramp_1796948743133.jpg',
    imageAlt: 'Heavy-duty safety yellow steel forklift container loading ramp anchored to shipping container',
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'fl-ramp-6000',
        label: 'Container Loading Ramp — 6000kg Rated',
        condition: 'Forklift Attachment',
        priceAud: 990,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'fl-ramp-6500-hd',
        label: 'Forklift Container Loading Unloading Ramp — 6500kg Heavy Duty',
        condition: 'Forklift Attachment',
        priceAud: 1350,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'fl-ramp-8000-sd',
        label: 'Forklift Container Loading Unloading Ramp — 8000kg Super Duty',
        condition: 'Forklift Attachment',
        priceAud: 2750,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '2,200 × 2,000 × 160 mm',
      internalDimensions: '150–170 mm Container Lip',
      doorOpening: 'Full 2,000 mm Drive Deck',
      tareWeight: '260 – 420 kg',
      maxPayload: '6,000 kg – 8,000 kg SWL',
      cubicCapacity: '6t / 6.5t / 8t Rated',
      flooring: 'Raised Anti-Slip Steel Checker Plate',
      steelGrade: 'Heavy Structural Enamel Steel',
      lockBox: 'Twin Container Anchor Chains Included',
    },
    specOverrides: [
      { label: 'Load Capacity Options', value: '6,000 kg · 6,500 kg Heavy Duty · 8,000 kg Super Duty' },
      { label: 'Ramp Width & Length', value: '2,000 mm Wide × 2,200 mm Span' },
      { label: 'Deck Surface', value: 'Heavy-Duty Anti-Slip Raised Tread Plate' },
      { label: 'Handling', value: 'Flip-Down or Integrated Forklift Tine Pockets' },
      { label: 'Safety Restraint', value: 'Dual Container Twist-Lock Anchor Chains + Side Kerbs' },
      { label: 'Pricing Basis', value: 'AUD Including GST (Ex-Depot Dispatch)' },
    ],
  },
  {
    id: 'prod-forklift-tyne-slippers',
    slug: 'forklift-tyne-extensions-slippers',
    name: 'Forklift Tyne Extensions / Slippers (Pair)',
    sku: 'AIM-FL-SLIPPER',
    categoryId: 'forklift-attachments',
    categoryLabel: 'Forklift Attachments',
    categorySlugs: ['forklift-attachments-for-sale'],
    subcategoryId: 'forklift-ramps-slippers',
    subcategoryLabel: 'Tyne Extension Slippers ($385–$829)',
    priceAud: 385,
    priceLabelOverride: 'From (AUD inc. GST)',
    tag: 'Fork Slippers · $385–$829',
    featured: false,
    shortDescription:
      'Industrial pair of forklift tyne extension slippers from A$385 to A$829 (inc. GST) with heavy retaining locking pins for oversized loads.',
    fullDescription:
      'Extend forklift reach safely when handling wide timber packs, palletised freight, and side-opening container cargo. Supplied as a matched pair in welded structural steel or galvanised finish with steel heel locking pins.',
    image: '/src/assets/images/forklift_tyne_slippers_1796948744939.jpg',
    imageAlt: 'Matched pair of steel forklift tyne extension slippers with heel locking pins on concrete yard',
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'fl-slipper-1600',
        label: 'Forklift Tyne Extension Slippers — 1.6m Standard (Pair)',
        condition: 'Forklift Attachment',
        priceAud: 385,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'fl-slipper-1800',
        label: 'Forklift Tyne Extension Slippers — 1.8m Heavy Duty (Pair)',
        condition: 'Forklift Attachment',
        priceAud: 560,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'fl-slipper-2100',
        label: 'Forklift Tyne Extension Slippers — 2.1m+ Heavy Duty (Pair)',
        condition: 'Forklift Attachment',
        priceAud: 829,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '1,600 – 2,400 mm Lengths',
      internalDimensions: 'Fits up to 150 × 60 mm Tynes',
      doorOpening: 'Sold as Matched Pair',
      tareWeight: '54 – 98 kg / pair',
      maxPayload: 'Matches OEM Fork Rating',
      cubicCapacity: '1.6m / 1.8m / 2.1m+ Reach',
      flooring: 'Closed Structural Steel Channel',
      steelGrade: 'Heavy Wall Q345 / Galvanised Finish',
      lockBox: 'Forged Steel Heel Locking Pins + Chains',
    },
    specOverrides: [
      { label: 'Available Lengths', value: '1,600 mm ($385) · 1,800 mm ($560) · 2,100 mm+ ($829)' },
      { label: 'Supplied As', value: 'Matched Left & Right Pair' },
      { label: 'Retention System', value: 'Behind-Heel Captive Locking Pins Included' },
      { label: 'Construction', value: 'Heavy-Duty Welded Structural Steel Plate' },
      { label: 'Pricing Basis', value: 'AUD Including GST' },
    ],
  },
  {
    id: 'prod-forklift-crane',
    slug: 'forklift-crane',
    name: 'Forklift Crane',
    sku: 'AIM-FL-CRANE',
    categoryId: 'forklift-attachments',
    categoryLabel: 'Forklift Attachments',
    categorySlugs: ['forklift-attachments-for-sale'],
    subcategoryId: 'forklift-jibs-spreaders',
    subcategoryLabel: 'Forklift Crane ($1,200 inc. GST)',
    priceAud: 1200,
    priceLabelOverride: 'AUD inc. GST',
    tag: 'Forklift Crane · $1,200 inc. GST',
    featured: true,
    shortDescription:
      'Heavy-duty galvanised telescopic & tilting Forklift Crane attachment for A$1,200 (inc. GST) with multi-position extending boom, safety heel pin, bow shackle & swivel hook.',
    fullDescription:
      'Heavy-duty galvanised Forklift Crane attachment engineered for safe overhead lifting in freight yards, workshops, and construction sites across Australia. Features a slip-on dual fork-pocket carriage with rear safety locking pin, multi-angle height-adjustable gusset frame, telescopic extending boom with multi-hole lock positions, front grab handle, bow shackle, and bright red safety swivel hook.',
    image: '/assets/aistudio/forklift2_1ef4a368.jpeg',
    imageAlt: 'Galvanised Forklift Crane jib mounted horizontally on forklift tynes with red swivel hook and locking pin',
    gallery: [
      {
        src: '/assets/aistudio/forklift2_1ef4a368.jpeg',
        alt: 'Side view of galvanised Forklift Crane mounted on forklift tynes showing dual fork pockets, retaining pin, grab handle, and red swivel hook',
      },
      {
        src: '/assets/aistudio/forklift1_13d9a360.jpeg',
        alt: 'Galvanised Forklift Crane tilted at raised boom angle using side gusset pin adjustment for extra lift clearance',
      },
      {
        src: '/assets/aistudio/forklift3_90e9a9d0.jpeg',
        alt: 'Galvanised Forklift Crane fully extended horizontally showing multi-position telescopic boom holes and red safety swivel hook',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'fl-crane-std',
        label: 'Forklift Crane — Galvanised Telescopic Tilting Jib w/ Swivel Hook',
        condition: 'Forklift Attachment',
        priceAud: 1200,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: 'Retractable & Telescopic Multi-Position Boom',
      internalDimensions: 'Universal Slip-On Dual Fork Pockets',
      doorOpening: 'Bow Shackle & Safety Swivel Hook Included',
      tareWeight: 'Heavy-Duty Galvanised Steel Carriage',
      maxPayload: 'Rated Overhead Lifting Attachment',
      cubicCapacity: 'Horizontal + Elevated Tilting Boom Positions',
      flooring: 'Multi-Hole Angle Gusset + Boom Lock Pins',
      steelGrade: 'Hot-Dip Galvanised Structural Steel',
      lockBox: 'Behind-Heel Fork Retaining Pin + Front Grab Handle',
    },
    specOverrides: [
      { label: 'Price (AUD Inc. GST)', value: '$1,200 inc. GST (Complete w/ Swivel Hook & Pins)' },
      { label: 'Boom Configuration', value: 'Telescopic Multi-Hole Extension + Multi-Angle Tilt Gusset' },
      { label: 'Lifting Hardware', value: 'Forged Bow Shackle & Heavy-Duty Red Safety Swivel Hook' },
      { label: 'Mounting & Safety', value: 'Dual Enclosed Fork Pockets w/ Captive Rear Locking Pin' },
      { label: 'Finish', value: 'Full Corrosion-Resistant Hot-Dip Galvanised Steel' },
    ],
  },
  {
    id: 'prod-forklift-crane-jibs',
    slug: 'forklift-crane-jibs-and-spreader-beams',
    name: 'Forklift Crane Jibs, Towball Hitch, Pallet Forks & Spreader Beam',
    sku: 'AIM-FL-JIB',
    categoryId: 'forklift-attachments',
    categoryLabel: 'Forklift Attachments',
    categorySlugs: ['forklift-attachments-for-sale'],
    subcategoryId: 'forklift-jibs-spreaders',
    subcategoryLabel: 'Crane Jibs, Forks & Spreader Beams ($600–$2,200)',
    priceAud: 600,
    priceLabelOverride: 'From (AUD inc. GST)',
    tag: 'Crane Jibs · $600–$2,200',
    featured: true,
    shortDescription:
      'Forklift towball lifting jib ($600), short crane jib ($799), long boom jib ($1,399), crane pallet forks ($2,200) & 9000kg spreader beam ($2,200) inc. GST.',
    fullDescription:
      'Convert your warehouse or yard forklift into an overhead hoist and trailer mover. Options include towball hitch with lifting jib ($600), short-boom crane jib ($799), telescopic long crane jib ($1,399), 2200kg crane pallet forks ($2,200), and heavy-duty 9000kg spreader beam ($2,200).',
    image: '/src/assets/images/forklift_crane_jib_1796948743862.jpg',
    imageAlt: 'Extendable steel forklift crane jib boom attachment with swivel hook and fork pockets',
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'fl-towball-jib',
        label: 'Forklift Towball Attachment with Lifting Jib',
        condition: 'Forklift Attachment',
        priceAud: 600,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'fl-jib-short',
        label: 'Forklift Crane Jib Attachment (Short Boom)',
        condition: 'Forklift Attachment',
        priceAud: 799,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'fl-jib-long',
        label: 'Forklift Crane Jib Attachment (Long Extendable Boom)',
        condition: 'Forklift Attachment',
        priceAud: 1399,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'fl-crane-forks',
        label: 'Crane Pallet Forks Attachment (2200kg Rated)',
        condition: 'Forklift Attachment',
        priceAud: 2200,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'fl-spreader-9000',
        label: 'Forklift / Crane Spreader Beam (9000kg Heavy Duty)',
        condition: 'Forklift Attachment',
        priceAud: 2200,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '1.6m – 3.6m Reach / Span',
      internalDimensions: 'Universal Dual Fork Pockets',
      doorOpening: 'Swivel Hook & Rated Shackle Included',
      tareWeight: '95 – 280 kg',
      maxPayload: 'Up to 9,000 kg (Spreader Beam)',
      cubicCapacity: '2.2t Forks · 9t Beam',
      flooring: 'Compliance Plate Riveted',
      steelGrade: 'Australian Crane Lifting Spec',
      lockBox: 'Safety Retaining Chains & Pins',
    },
    specOverrides: [
      { label: 'Range & Prices (Inc. GST)', value: 'Towball Jib $600 · Short Jib $799 · Long Jib $1,399 · Forks $2,200 · 9t Beam $2,200' },
      { label: 'Lifting Hardware', value: 'Rated Swivel Hook, Bow Shackle & Multi-Position Holes' },
      { label: 'Attachment Method', value: 'Slip-On Dual Fork Pockets with Safety Heel Pins' },
      { label: 'Compliance', value: 'Individually Serialised Load Compliance Plate Fitted' },
      { label: 'Pricing Basis', value: 'AUD Including GST' },
    ],
  },
  {
    id: 'prod-forklift-man-cage',
    slug: 'forklift-man-cage-safety-platform',
    name: 'Forklift Man Cage / Safety Work Platform',
    sku: 'AIM-FL-CAGE',
    categoryId: 'forklift-attachments',
    categoryLabel: 'Forklift Attachments',
    categorySlugs: ['forklift-attachments-for-sale'],
    subcategoryId: 'forklift-cages-bins',
    subcategoryLabel: 'Safety Work Cages ($990)',
    priceAud: 990,
    priceLabelOverride: 'AUD inc. GST',
    tag: 'Safety Cage · $990 inc. GST',
    featured: true,
    shortDescription:
      'AS-compliant steel forklift man cage / safety cage work platform for A$990 (inc. GST) with inward-opening gate, mesh guard, and fork lock pins.',
    fullDescription:
      'Built for safe elevated maintenance, stocktake, warehouse lighting service, and container roof inspection. Features full-height rear mesh screen against the mast, inward-opening self-latching gate, anti-slip floor plate, kickboards, harness anchor rings, and fork-pocket safety pins.',
    image: '/src/assets/images/forklift_safety_cage_1796948744754.jpg',
    imageAlt: 'Safety yellow steel forklift man cage work platform with rear safety mesh and gate',
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'fl-mancage-std',
        label: 'Forklift Man Cage / Safety Cage Work Platform (AS-Compliant)',
        condition: 'Forklift Attachment',
        priceAud: 990,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '1,150 × 1,200 × 2,000 mm',
      internalDimensions: 'Dual Harness Anchor Rings',
      doorOpening: 'Inward Self-Latching Safety Gate',
      tareWeight: '135 kg',
      maxPayload: '250 kg Safe Working Load (2 Persons)',
      cubicCapacity: '250 kg SWL',
      flooring: 'Anti-Slip Steel Checker Floor + Toe Boards',
      steelGrade: 'High-Vis Yellow Safety Enamel Steel',
      lockBox: 'Dual Fork Pocket Locking Pins',
    },
    specOverrides: [
      { label: 'Safe Working Load', value: '250 kg (Designed for 2 Personnel + Tools)' },
      { label: 'Platform Dimensions', value: '1,150 × 1,200 mm Footprint · 2,000 mm Mesh Back' },
      { label: 'Safety Inclusions', value: 'Harness Anchor Points, Toe Boards & Self-Closing Gate' },
      { label: 'Fork Pocket Locks', value: 'Heavy-Duty Captive Heel Locking Pins' },
      { label: 'Price', value: 'A$990.00 Including GST' },
    ],
  },
  {
    id: 'prod-forklift-tipping-bin',
    slug: 'forklift-tipping-bin-1000kg',
    name: 'Forklift Tipping Bin / Self-Dumping Skip (1000kg)',
    sku: 'AIM-FL-BIN1000',
    categoryId: 'forklift-attachments',
    categoryLabel: 'Forklift Attachments',
    categorySlugs: ['forklift-attachments-for-sale'],
    subcategoryId: 'forklift-cages-bins',
    subcategoryLabel: 'Forklift Tipping Bins ($1,299)',
    priceAud: 1299,
    priceLabelOverride: 'AUD inc. GST',
    tag: 'Tipping Bin · $1,299 inc. GST',
    featured: false,
    shortDescription:
      'Self-dumping 1000kg forklift tipping skip bin for A$1,299 (inc. GST) with lever release, reinforced base frame, and safety chain.',
    fullDescription:
      'Streamline workshop scrap, aggregate, warehouse cardboard, and site waste disposal. Heavy-duty 1000kg capacity steel hopper tips smoothly forward when the release lever is engaged and auto-latches upright upon lowering.',
    image: '/src/assets/images/forklift_tipping_bin_1796948745806.jpg',
    imageAlt: 'Industrial amber-yellow 1000kg steel forklift self-dumping tipping bin on yard concrete',
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'fl-tipping-bin-1000',
        label: 'Forklift Tipping Bin — 1000kg Heavy Duty Self-Dumping',
        condition: 'Forklift Attachment',
        priceAud: 1299,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '1,480 × 1,100 × 980 mm',
      internalDimensions: 'Reinforced Lip Steel Hopper',
      doorOpening: 'Forward Self-Dumping Roll Frame',
      tareWeight: '185 kg',
      maxPayload: '1,000 kg SWL',
      cubicCapacity: '1,000 kg / 0.85 m³',
      flooring: '3mm–4mm Continuous Welded Steel Plate',
      steelGrade: 'Heavy Industrial Enamel Steel',
      lockBox: 'Manual Tipping Lever + Carriage Chain',
    },
    specOverrides: [
      { label: 'Rated Load Capacity', value: '1,000 kg (0.85 m³ Hopper Volume)' },
      { label: 'Dumping Action', value: 'Positive Lock Lever Release + Auto Re-Latch' },
      { label: 'Fork Pockets', value: 'Heavy Channel Sleeves with Carriage Safety Chain' },
      { label: 'Construction', value: 'Seam-Welded Steel Hopper with Reinforced Rollers' },
      { label: 'Price', value: 'A$1,299.00 Including GST' },
    ],
  },
  {
    id: 'prod-forklift-sweeper-linkage',
    slug: 'forklift-magnetic-sweeper-and-linkage',
    name: 'Forklift Magnetic Sweeper & 3-Point Linkage Attachment',
    sku: 'AIM-FL-SWEEP3PT',
    categoryId: 'forklift-attachments',
    categoryLabel: 'Forklift Attachments',
    categorySlugs: ['forklift-attachments-for-sale'],
    subcategoryId: 'forklift-cages-bins',
    subcategoryLabel: 'Magnetic Sweepers ($249) & Linkage ($1,299)',
    priceAud: 249,
    priceLabelOverride: 'From (AUD inc. GST)',
    tag: 'Yard Sweeper · $249 inc. GST',
    featured: false,
    shortDescription:
      'Forklift magnetic yard sweeper bar for A$249 and heavy 3-point linkage forklift hitch attachment for A$1,299 (inc. GST).',
    fullDescription:
      'Keep freight yards, loading bays, and workshops puncture-free with our quick-release magnetic nail and steel swarf sweeper ($249 inc. GST), or convert any tractor 3-point linkage implement to run directly off standard forklift tynes ($1,299 inc. GST).',
    image: '/src/assets/images/forklift_sweeper_towball_1796948745393.jpg',
    imageAlt: 'Forklift magnetic yard sweeper bar alongside 3-point linkage and towball hitch frame',
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'fl-magnetic-sweeper',
        label: 'Forklift Magnetic Sweeper Attachment (Quick-Release)',
        condition: 'Forklift Attachment',
        priceAud: 249,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'fl-3pt-linkage',
        label: '3 Point Linkage Forklift Attachment (Heavy Structural Frame)',
        condition: 'Forklift Attachment',
        priceAud: 1299,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '1,500–1,800 mm Bar / Cat 1–2 Frame',
      internalDimensions: 'Universal Slip-On Fork Pockets',
      doorOpening: 'Quick-Release Dump Handle (Sweeper)',
      tareWeight: '38 – 110 kg',
      maxPayload: 'Heavy Ferrite Magnet / Cat 1–2',
      cubicCapacity: 'Yard Cleanup & Implement Hitch',
      flooring: 'Powder-Coated Steel Housing',
      steelGrade: 'Heavy Structural Steel',
      lockBox: 'Retaining Safety Chains Included',
    },
    specOverrides: [
      { label: 'Magnetic Sweeper ($249 inc. GST)', value: 'High-Pull Ferrite Array with Quick-Dump Release Lever' },
      { label: '3-Point Linkage ($1,299 inc. GST)', value: 'Category 1 & 2 Tractor Implement Pins on Fork Frame' },
      { label: 'Mounting', value: 'Slide-On Fork Pockets with Safety Chains' },
      { label: 'Pricing Basis', value: 'AUD Including GST' },
    ],
  },
  {
    id: 'prod-transportable-office-site',
    slug: 'transportable-office-site',
    name: 'Transportable Office Site',
    sku: 'AIM-TB-OFFICE-SITE',
    categoryId: 'transportable-buildings',
    categoryLabel: 'Transportable Buildings',
    categorySlugs: ['transportable-buildings-for-sale'],
    subcategoryId: 'transportable-offices-pods',
    subcategoryLabel: 'Transportable Office Site ($7,500 inc. GST)',
    priceAud: 7500,
    priceLabelOverride: 'AUD inc. GST',
    tag: 'Site Office · $7,500 inc. GST',
    featured: true,
    shortDescription:
      'Insulated Transportable Office Site for A$7,500 (inc. GST) with full-height black sliding glass entry, end sliding window, twin ceiling LEDs, wall GPOs & AS/NZS RCD switchboard.',
    fullDescription:
      'Turnkey insulated Transportable Office Site built inside a heavy charcoal structural steel frame with white insulated sandwich panels, overhead crane corner castings, and integrated base forklift pockets. Fitted complete with black-framed sliding glass frontage, double end sliding window, flush round ceiling LED lighting, multiple GPO power outlets, and an AS/NZS compliant distribution board with 32A main switch and three 30mA RCBO safety breakers (20A, 16A, 10A).',
    image: '/assets/aistudio/office1_04ca21ed.jpeg',
    imageAlt:
      'Transportable Office Site exterior front view showing charcoal steel frame, white insulated panels, and black sliding glass doors',
    gallery: [
      {
        src: '/assets/aistudio/office1_04ca21ed.jpeg',
        alt: 'Exterior front view of Transportable Office Site with charcoal steel frame, white sandwich panel walls, and black sliding glass door frontage',
      },
      {
        src: '/assets/aistudio/office5_7956fa9d.jpeg',
        alt: 'Exterior end wall view of Transportable Office Site showing double black-framed sliding window and corner crane lifting castings',
      },
      {
        src: '/assets/aistudio/office2_94fb55a4.jpeg',
        alt: 'Interior view showing flush ceiling LED lights, black sliding glass doors, side window, light switch, and GPO power point',
      },
      {
        src: '/assets/aistudio/office3_8ca11c94.jpeg',
        alt: 'Interior view looking out through full-height double sliding glass doors with left and right wall GPO outlets',
      },
      {
        src: '/assets/aistudio/office4_629324a4.jpeg',
        alt: 'Interior end view showing double sliding window, ceiling LED downlight, mounted switchboard, and power outlets',
      },
      {
        src: '/assets/aistudio/office6_09a5c27d.jpeg',
        alt: 'Close-up of pre-wired AS/NZS compliant switchboard with 32A isolator and 20A/16A/10A 30mA RCD circuit breakers',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'tb-office-site-std',
        label: 'Transportable Office Site — Insulated Cabin w/ Sliding Glass & Switchboard',
        condition: 'Transportable Building',
        priceAud: 7500,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: 'Compact Insulated Transportable Site Office Footprint',
      internalDimensions: 'Insulated EPS Sandwich Wall & Ceiling Lining',
      doorOpening: 'Full-Height Black Aluminium Tinted Sliding Glass Entry',
      tareWeight: 'Structural Steel Frame Chassis',
      maxPayload: 'Commercial Site Office Floor Spec',
      cubicCapacity: 'Open-Plan Desk & Meeting Bay',
      flooring: 'Commercial Flooring (Factory Protective Film Applied)',
      steelGrade: 'Charcoal Structural Steel Frame + Insulated Panels',
      lockBox: 'Keyed Sliding Glass Entry + Corner Crane Lifting Lugs',
    },
    specOverrides: [
      {
        label: 'Price (AUD Inc. GST)',
        value: '$7,500 inc. GST (Ex-Depot Dispatch)',
      },
      {
        label: 'Glazing & Access',
        value: 'Full-Height Keyed Sliding Glass Frontage + Black End Sliding Window',
      },
      {
        label: 'Electrical Board (AS/NZS)',
        value: '32A Main Isolator + 3 × 30mA RCBO Breakers (20A, 16A, 10A)',
      },
      {
        label: 'Lighting & Power',
        value: 'Twin Flush Round Ceiling LED Downlights, Wall Switch & Multiple GPOs',
      },
      {
        label: 'Transport & Lifting',
        value: 'ISO Corner Crane Castings + Structural Forklift Base',
      },
    ],
  },
  {
    id: 'prod-transportable-folding-office',
    slug: 'folding-transportable-site-office-room',
    name: 'Folding & Insulated Transportable Office Site',
    sku: 'AIM-TB-OFFICE',
    categoryId: 'transportable-buildings',
    categoryLabel: 'Transportable Buildings',
    categorySlugs: ['transportable-buildings-for-sale'],
    subcategoryId: 'transportable-offices-pods',
    subcategoryLabel: 'Folding Offices ($6,200–$10,500 inc. GST)',
    priceAud: 6200,
    priceLabelOverride: 'From (AUD inc. GST)',
    tag: 'Folding Office · $6,200–$10,500',
    featured: true,
    shortDescription:
      'Folding & Insulated Transportable Office Site priced from A$6,200 to A$10,500 (inc. GST). Insulated sandwich panels, barred sliding windows, LED battens & non-slip floor.',
    fullDescription:
      'Heavy-duty Folding & Insulated Transportable Office Site engineered for rapid deployment across civil construction sites, mining yards, and rural Australian properties. Built with white insulated EPS wall and ceiling panels, hinged folding wall framing, keyed steel PA door, twin security-barred sliding windows, flush linear LED ceiling lights, durable grey speckled flooring, and roof crane lifting lugs. Priced from A$6,200 (flat-pack kit) to A$10,500 (complete assembled & wired), including GST.',
    image: '/assets/aistudio/fold_office1_7a9d674d.jpeg',
    imageAlt:
      'Folding and insulated transportable office site exterior showing white panels, entry door, barred sliding window, and crane slings',
    gallery: [
      {
        src: '/assets/aistudio/fold_office1_7a9d674d.jpeg',
        alt: 'Front-left 3/4 exterior view of Folding & Insulated Transportable Office Site with PA entry door and security-barred sliding window',
      },
      {
        src: '/assets/aistudio/fold_off2_cf02c62d.jpeg',
        alt: 'Rear-left 3/4 exterior view showing insulated corrugated side wall, security-barred rear window, and roof lifting lugs',
      },
      {
        src: '/assets/aistudio/fold_off4_f32d1feb.jpeg',
        alt: 'Interior view facing open PA door and security-barred front window with ceiling LED batten light and protected floor',
      },
      {
        src: '/assets/aistudio/fold_off5_8e9cc27a.jpeg',
        alt: 'Interior view looking down full bay toward rear barred window showing twin linear LED lights and folding wall hinges',
      },
      {
        src: '/assets/aistudio/fold_off3_2baf1a66.jpeg',
        alt: 'Close-up detail of heavy-duty grey speckled commercial non-slip interior flooring',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'tb-folding-58-kit',
        label: 'Folding & Insulated Transportable Office Site — Flat-Pack Kit (5.8m × 2.45m)',
        condition: 'Transportable Building',
        priceAud: 6200,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'tb-folding-58-asm',
        label: 'Folding & Insulated Transportable Office Site — Assembled & Wired Complete',
        condition: 'Transportable Building',
        priceAud: 10500,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '5,800 × 2,450 × 2,590 mm',
      internalDimensions: 'Insulated EPS Sandwich Wall & Ceiling Panels',
      doorOpening: '870 × 2,040 mm Steel Security Entry Door',
      tareWeight: 'Approx. 1,350 kg',
      maxPayload: 'Commercial Site Office Floor Load',
      cubicCapacity: '14.2 m² Open-Plan Floor Area',
      flooring: 'Commercial Heavy-Duty Speckled Grey Non-Slip Flooring',
      steelGrade: 'White Painted Galvanised RHS Folding Frame',
      lockBox: 'Keyed Steel PA Door + Security-Barred Sliding Windows',
    },
    specOverrides: [
      {
        label: 'Price Range (AUD Inc. GST)',
        value: '$6,200 Flat-Pack Kit to $10,500 Complete Assembled & Wired',
      },
      { label: 'Wall & Roof Insulation', value: 'Insulated EPS Sandwich Panels w/ Folding Hinge Frames' },
      { label: 'Glazing & Security', value: 'Twin Sliding Windows with Heavy Steel Security Bars' },
      { label: 'Electrical & Lighting', value: 'Twin Linear Flush LED Ceiling Battens & Power Ready' },
      { label: 'Handling & Lift', value: 'Roof Corner Crane Lifting Eyes & Forklift Base' },
    ],
  },
  {
    id: 'prod-transportable-glass-pod',
    slug: 'glass-front-transportable-sales-office-pod',
    name: 'Glass-Front Transportable Sales Office Pods',
    sku: 'AIM-TB-POD',
    categoryId: 'transportable-buildings',
    categoryLabel: 'Transportable Buildings',
    categorySlugs: ['transportable-buildings-for-sale'],
    subcategoryId: 'transportable-offices-pods',
    subcategoryLabel: 'Glass-Front Sales Pods ($16,500 inc. GST)',
    priceAud: 16500,
    priceLabelOverride: 'AUD inc. GST',
    tag: 'Glass Sales Pod · $16,500 inc. GST',
    featured: true,
    shortDescription:
      'Architectural Glass-Front Transportable Sales Office Pod for A$16,500 (inc. GST) with rounded white shell, floor-to-ceiling black sliding glass frontage, end window, LED downlights & switchboard.',
    fullDescription:
      'High-presentation Glass-Front Transportable Sales Office Pod built for car yards, land estates, commercial reception hubs, and executive studios across Australia. Features a sleek white rounded outer shell, full-height black-framed tinted sliding glass frontage, black-framed double sliding end window, white insulated wall & ceiling panels, flush round LED ceiling downlights, timber-look vinyl plank flooring, wall switchboard, twin GPO outlets, and integrated base crane/forklift lifting skids.',
    image: '/assets/aistudio/glass_office2_580271dc.jpeg',
    imageAlt:
      'Glass-Front Transportable Sales Office Pod exterior 3/4 view showing white rounded frame, black sliding glass frontage, and double end window',
    gallery: [
      {
        src: '/assets/aistudio/glass_office2_580271dc.jpeg',
        alt: 'Front-left 3/4 exterior view of Glass-Front Transportable Sales Office Pod with rounded white outer body, black double end window, and full glass-front facade',
      },
      {
        src: '/assets/aistudio/glass_office1_4b590dbc.jpeg',
        alt: 'Front exterior elevation of Glass-Front Transportable Sales Office Pod showing floor-to-ceiling black-framed sliding glass door and base lifting skids',
      },
      {
        src: '/assets/aistudio/glass_office3_1310bffe.jpeg',
        alt: 'Interior view of Glass-Front Transportable Sales Office Pod looking toward black sliding end window, full-height glass wall, LED downlights, and timber-look vinyl floor',
      },
      {
        src: '/assets/aistudio/glass_office4_140984df.jpeg',
        alt: 'Full-length interior view showing insulated white wall panels, flush LED ceiling downlights, wall distribution switchboard, twin GPO power points, and timber-look flooring',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'tb-pod-std',
        label: 'Glass-Front Transportable Sales Office Pod — Insulated & Pre-Wired Turnkey Unit',
        condition: 'Transportable Building',
        priceAud: 16500,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: 'Rounded Architectural Capsule Profile',
      internalDimensions: 'Insulated White Wall & Ceiling Interior Studio',
      doorOpening: 'Full-Height Black Aluminium Sliding Glass Frontage',
      tareWeight: 'Structural Steel Base w/ Lifting Skids',
      maxPayload: 'Commercial Showroom Floor Spec',
      cubicCapacity: 'Open-Plan Executive Sales & Studio Bay',
      flooring: 'Commercial Timber-Look Vinyl Plank Flooring',
      steelGrade: 'Rounded Architectural Insulated Composite Shell',
      lockBox: 'Keyed Sliding Glass Entry + End Sliding Window',
    },
    specOverrides: [
      { label: 'Price (AUD Inc. GST)', value: '$16,500 inc. GST (Turnkey Complete Fitout)' },
      { label: 'Frontage & Windows', value: 'Floor-to-Ceiling Black Sliding Glass Frontage + Black End Sliding Window' },
      { label: 'Interior Finish & Floor', value: 'Smooth White Insulated Panels w/ Commercial Timber-Look Plank Flooring' },
      { label: 'Electrical & Lighting', value: 'Flush Round Ceiling LED Downlights, Wall Switchboard & GPOs' },
      { label: 'Transport & Placement', value: 'Integrated Heavy-Duty Base Lifting Lugs / Skids' },
    ],
  },
  {
    id: 'prod-transportable-ablution',
    slug: 'double-transportable-toilet-unit',
    name: 'Double Transportable Toilet Unit',
    sku: 'AIM-TB-DBL-WC',
    categoryId: 'transportable-buildings',
    categoryLabel: 'Transportable Buildings',
    categorySlugs: ['transportable-buildings-for-sale'],
    subcategoryId: 'transportable-ablution-donga',
    subcategoryLabel: 'Double Toilet Units ($5,500 inc. GST)',
    priceAud: 5500,
    priceLabelOverride: 'AUD inc. GST',
    tag: 'Double Toilet Unit · $5,500 inc. GST',
    featured: true,
    shortDescription:
      'Pre-plumbed & wired Double Transportable Toilet Unit for A$5,500 (inc. GST) with twin lockable cubicles, hand basins, exhaust fans & forklift pockets.',
    fullDescription:
      'Plug-and-play Double Transportable Toilet Unit featuring two private unisex toilet cubicles housed inside a heavy-duty charcoal and white insulated steel structure. Each bay includes a flush toilet suite, pedestal hand wash basin with chrome mixer tap, wall-mounted toilet roll dispenser, ceiling exhaust fan, wall light switch, lower aluminium door louver vents, waterproof commercial flooring, rear waste plumbing connection, base forklift pockets, and overhead crane lifting lugs.',
    image: '/assets/aistudio/toilet1_990e43b0.jpeg',
    imageAlt:
      'Double Transportable Toilet Unit exterior front-right 3/4 view showing twin unisex toilet doors, louver vents, and base forklift pockets',
    gallery: [
      {
        src: '/assets/aistudio/toilet1_990e43b0.jpeg',
        alt: 'Front-right 3/4 exterior view of Double Transportable Toilet Unit showing twin unisex cubicle doors, louver vents, and base forklift pockets',
      },
      {
        src: '/assets/aistudio/toilet5_75c81d5b.jpeg',
        alt: 'Close-up front exterior view of Double Transportable Toilet Unit with twin doors, lever handles, door vents, and forklift pockets',
      },
      {
        src: '/assets/aistudio/toilet3_efae9fc6.jpeg',
        alt: 'Side-front 3/4 view of Double Transportable Toilet Unit showing insulated white sandwich panels, charcoal steel frame, and roof lifting lugs',
      },
      {
        src: '/assets/aistudio/toilet4_6846d478.jpeg',
        alt: 'Interior cubicle view of Double Transportable Toilet Unit showing ceramic toilet, pedestal hand basin, roll dispenser, exhaust fan, and light switch',
      },
      {
        src: '/assets/aistudio/toilet2_3ccb22e3.jpeg',
        alt: 'Rear and side exterior view of Double Transportable Toilet Unit showing insulated wall cladding and rear plumbing connection port',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'tb-abl-std',
        label: 'Double Transportable Toilet Unit — Twin Unisex Cubicles (Pre-Plumbed & Wired)',
        condition: 'Transportable Building',
        priceAud: 5500,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '2,200 × 1,250 × 2,400 mm (Twin Bay)',
      internalDimensions: 'Dual Private Unisex Cubicles (Insulated EPS Panels)',
      doorOpening: '2 × Lockable Insulated Doors w/ Aluminium Louver Vents',
      tareWeight: 'Approx. 650 kg',
      maxPayload: 'Structural Steel Base w/ Built-In Forklift Pockets',
      cubicCapacity: '2 Complete Toilet Cubicles',
      flooring: 'Sealed Non-Slip Commercial Vinyl Wet Floor',
      steelGrade: 'Charcoal Structural RHS Frame + Insulated Sandwich Panels',
      lockBox: 'Privacy Keyed Lever Locks + Overhead Crane Lugs',
    },
    specOverrides: [
      { label: 'Price (AUD Inc. GST)', value: '$5,500 inc. GST (Complete Twin-Bay Fitout)' },
      { label: 'Cubicle Fitout (×2 Bays)', value: 'Ceramic Flush Toilet, Pedestal Hand Basin, Dispenser & Brush' },
      { label: 'Ventilation & Electrical', value: 'Ceiling Exhaust Fans, Light Switches & Lower Door Louver Vents' },
      { label: 'Transport & Handling', value: 'Built-In Base Forklift Pockets & 4 Roof Crane Lifting Eyes' },
    ],
  },
  {
    id: 'prod-transportable-accommodation',
    slug: 'transportable-accommodation-donga-kitchenette',
    name: 'Transportable Double-Sliding Accommodation Donga & Kitchen (Up to 6m)',
    sku: 'AIM-TB-DONGA',
    categoryId: 'transportable-buildings',
    categoryLabel: 'Transportable Buildings',
    categorySlugs: ['transportable-buildings-for-sale'],
    subcategoryId: 'transportable-ablution-donga',
    subcategoryLabel: 'Accommodation Dongas ($13,750–$18,990)',
    priceAud: 13750,
    priceLabelOverride: 'From (AUD inc. GST)',
    tag: 'Double Sliding Donga · $13,750+',
    featured: true,
    shortDescription:
      'Self-contained transportable double-sliding accommodation dongas & kitchen cabins (up to 6m): Standard w/ toilet/shower A$13,750, 5.8m w/ kitchenette A$16,990 & 6m Deluxe A$18,990 (inc. GST).',
    fullDescription:
      'Turnkey mining camp dongas, rural farm worker quarters, and relocatable studio accommodation cabins up to 6m across Australia. Features charcoal structural steel frame with corner crane castings, white insulated sandwich panels, double black-framed sliding glass entry doors, twin outdoor bulkhead lights, full kitchenette (marble-look benchtop, double stainless sink, gooseneck tap, white shaker upper & lower cabinetry), enclosed ensuite bathroom (ceramic toilet, vanity cupboard with mirror, frosted sliding glass shower), split-system air conditioner, flush LED ceiling lighting, wall switchboard, and GPO outlets.',
    image: '/assets/aistudio/deluxe_ac1_fbaeaa71.jpeg',
    imageAlt:
      'Transportable Double-Sliding Accommodation Donga exterior showing charcoal frame, white insulated panels, twin exterior wall lights, and double sliding glass doors',
    gallery: [
      {
        src: '/assets/aistudio/deluxe_ac1_fbaeaa71.jpeg',
        alt: 'Front exterior view of Transportable Double-Sliding Accommodation Donga showing double black-framed sliding glass doors and twin outdoor lights',
      },
      {
        src: '/assets/aistudio/deluxe_ac6_a6bee18c.jpeg',
        alt: 'Interior view looking toward white shaker kitchenette, open ensuite bathroom doorway, split-system air conditioner, and black sliding window',
      },
      {
        src: '/assets/aistudio/deluxe_acc4_4cfca8cb.jpeg',
        alt: 'Kitchenette with marble-look benchtop, double stainless steel sink, gooseneck mixer, overhead cupboards, and ensuite vanity & toilet',
      },
      {
        src: '/assets/aistudio/deluxe_ac3_e88166d0.jpeg',
        alt: 'Enclosed ensuite bathroom showing frosted glass sliding shower screen, flush toilet, marble-look wall panels, black awning window, and ceiling LED',
      },
      {
        src: '/assets/aistudio/deluxe_ac5_d512c985.jpeg',
        alt: 'Main room interior view from kitchen bench showing twin black-framed sliding windows, split-system AC, ceiling LED light, GPOs, and switchboard',
      },
      {
        src: '/assets/aistudio/deluxe_ac2_eb567837.jpeg',
        alt: 'Rear and side exterior view showing black-framed windows, rear plumbing waste port, and roof corner crane castings',
      },
    ],
    depots: ['Perth (WA)', 'Melbourne (VIC)', 'Brisbane (QLD)', 'Sydney (NSW)', 'Adelaide (SA)'],
    variants: [
      {
        id: 'tb-donga-std',
        label: 'Standard Transportable Accommodation Unit (w/ Toilet & Shower)',
        condition: 'Transportable Building',
        priceAud: 13750,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'tb-donga-58-kitch',
        label: '5.8m × 2.2m Transportable Accommodation (Toilet, Shower & Kitchenette)',
        condition: 'Transportable Building',
        priceAud: 16990,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
      {
        id: 'tb-donga-6m-deluxe',
        label: '6m Deluxe Double-Sliding Accommodation Donga w/ Kitchenette',
        condition: 'Transportable Building',
        priceAud: 18990,
        priceSuffix: 'inc. GST',
        inStock: true,
      },
    ],
    specs: {
      externalDimensions: '5,800 – 6,000 × 2,200–2,450 × 2,600 mm',
      internalDimensions: 'Living Suite + Kitchenette + Enclosed Ensuite Bathroom',
      doorOpening: 'Double Black-Framed Sliding Glass Entry Doors',
      tareWeight: '2,300 – 2,850 kg',
      maxPayload: 'Full Structural Steel Chassis w/ Corner Crane Castings',
      cubicCapacity: '13 m² – 15 m² Living Footprint',
      flooring: 'Waterproof Commercial Flooring (Factory Blue Protective Film)',
      steelGrade: 'Charcoal Structural RHS Frame + Insulated Sandwich Panels',
      lockBox: 'Keyed Double Sliding Glass Door + Sliding Windows',
    },
    specOverrides: [
      {
        label: 'Models & Prices (Inc. GST)',
        value: 'Standard Bathroom $13,750 · 5.8m w/ Kitchenette $16,990 · 6m Deluxe $18,990',
      },
      {
        label: 'Ensuite Bathroom',
        value: 'Frosted Sliding Glass Shower, Flush Toilet, Vanity Cabinet & Mirror',
      },
      {
        label: 'Kitchenette (5.8m & 6m)',
        value: 'Shaker Overhead & Lower Cupboards, Marble-Look Top & Double Sink',
      },
      {
        label: 'Climate & Electrical',
        value: 'Split-System Air Conditioner, LED Ceiling Lights, Switchboard & GPOs',
      },
    ],
  },
];

export const INITIAL_TRACKING_ORDERS: OrderRecord[] = [
  {
    orderNumber: 'AIM-2025-1042',
    createdAt: '2025-02-14T09:30:00Z',
    customerName: 'Bayside Civil & Earthworks',
    customerEmail: 'dispatch@example.au',
    customerPhone: '+61 400 000 000',
    deliverySuburb: 'Geelong',
    deliveryPostcode: '3220',
    paymentMethod: 'Bank Transfer',
    channel: 'Order Form',
    status: 'In Transit',
    items: [
      {
        productId: 'prod-20ft-new',
        slug: '20ft-new-shipping-container',
        name: '20ft New One-Trip Container',
        sku: 'AIM-20GP-NEW',
        image: '/assets/aistudio/20ft1_933b04b0.jpeg',
        variantId: '20ft-new-gp',
        variantLabel: '20ft New One-Trip Standard (2.59m High)',
        depot: 'Melbourne (VIC)',
        unitPriceAud: 5500,
        quantity: 2,
      },
    ],
    subtotalAud: 11000,
    notes: 'Tilt-tray delivery requested for clear concrete pad access.',
  },
  {
    orderNumber: 'AIM-2025-1088',
    createdAt: '2025-02-19T14:10:00Z',
    customerName: 'Northside Logistics Storage',
    customerEmail: 'ops@example.au',
    customerPhone: '+61 400 000 000',
    deliverySuburb: 'Eagle Farm, Brisbane',
    deliveryPostcode: '4009',
    paymentMethod: 'PayID',
    channel: 'WhatsApp Checkout',
    status: 'Depot Inspection',
    items: [
      {
        productId: 'prod-40ft-hc-new',
        slug: '40ft-new-high-cube-container',
        name: '40ft New High Cube Container',
        sku: 'AIM-40HC-NEW',
        image: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_03.42.12_70a9018b.jpeg',
        variantId: '40ft-new-hc-std',
        variantLabel: '40ft New High Cube Container (PA Door, Lighting & Cargo Doors)',
        depot: 'Brisbane (QLD)',
        unitPriceAud: 7500,
        quantity: 1,
      },
    ],
    subtotalAud: 7500,
    notes: 'Side-loader drop next to main warehouse bay.',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'shipping-container-cost-and-msc-container-ship-schedule-australia',
    title: 'Shipping Container Cost, Transport & Port Arrival Schedules in Australia',
    category: 'Pricing & Logistics',
    publishedDate: 'March 2025',
    readTime: '5 min read',
    excerpt:
      'How international MSC container ship schedules influence Australian depot stock in Perth WA, Melbourne VIC, Sydney NSW, Brisbane QLD & Adelaide SA—and what drives shipping container cost.',
    sections: [
      {
        heading: 'How Port Arrivals & MSC Container Ship Schedules Affect Depot Prices',
        body: 'Major international shipping lines—including vessels tracked on the MSC container ship schedule arriving into Fremantle (Perth WA), Port Melbourne, Port Botany (Sydney), Port of Brisbane, and Port Adelaide—discharge one-trip shipping containers every week. Buying directly when port depots are well-stocked keeps new 20ft container prices at A$5,500 and 5ft mini sheds at A$2,200 inc. GST.',
      },
      {
        heading: 'Shipping Container Transport & Regional Linehaul',
        body: 'Shipping container transport costs depend on distance from our nearest park in Melbourne, Bendigo, Brisbane, Gold Coast, Sunshine Coast, Toowoomba, Townsville, Mackay, Cairns, Sydney, Newcastle, Canberra, Perth WA, Adelaide, Darwin, or Tasmania, plus whether a tilt-tray, side-loader, or Hiab crane truck is needed.',
      },
      {
        heading: 'Fleet Orders & Multi-Unit Dispatch',
        body: 'Coordinating multi-unit containers, forklift loading ramps, or transportable buildings for civil or mining projects? Contact our dispatch desk with site postcodes across VIC, QLD, NSW, SA, or WA.',
      },
    ],
  },
  {
    slug: 'new-one-trip-and-mini-containers-guide-australia',
    title: 'New One-Trip & Mini Shipping Containers: Complete Size & Buyers Guide',
    category: 'Buying Guide',
    publishedDate: 'February 2025',
    readTime: '4 min read',
    excerpt:
      'Compare 5ft, 9ft, 10ft, 12ft mini roller-door units, 20ft New One-Trip, and 40ft High Cube shipping container specifications and AUD pricing.',
    sections: [
      {
        heading: 'What "One-Trip" Actually Means',
        body: 'A new one-trip shipping container is manufactured overseas and loaded with a single cargo consignment bound for Australian ports. It arrives virtually dent-free with fresh marine paint, intact 28mm plywood flooring, and a factory-welded steel lockbox—with 20ft at $5,500 and 40ft High Cube at $7,500 inc. GST.',
      },
      {
        heading: 'Compact 5ft, 9ft, 10ft & 12ft Mini Containers',
        body: 'Tight residential driveways and jobsite tool bays suit our compact mini range: 5ft Site Storage / Shed ($2,200 inc. GST), 9ft Mini with PA Door & Security Window ($4,500 inc. GST), 10ft New One-Trip ($4,900 inc. GST), and 12ft Mini with Roller Door ($5,200 inc. GST).',
      },
      {
        heading: 'Buy vs. Weekly Container Rental / Hire',
        body: 'Need short-term seasonal overflow or construction lockup? Rent 10ft from $22/week, 20ft from $27/week, or 40ft from $42/week ex GST with nationwide dispatch.',
      },
    ],
  },
  {
    slug: 'site-preparation-tilt-tray-vs-side-loader-delivery',
    title: 'Site Preparation Guide: Tilt-Tray vs. Side-Loader Container Delivery',
    category: 'Logistics & Delivery',
    publishedDate: 'February 2025',
    readTime: '5 min read',
    excerpt:
      'Measure clearance, ground bearing capacity, and overhead powerlines before scheduling 10ft, 20ft, or 40ft container placement anywhere in Australia.',
    sections: [
      {
        heading: 'Tilt-Tray Truck Requirements (10ft & 20ft)',
        body: 'Tilt-tray trucks reverse straight onto your pad and slide the container off the rear deck. Allow at least 15 metres of straight-line clearance in front of the placement spot, 3.2m width, and 4.5m overhead clearance free of tree branches or powerlines.',
      },
      {
        heading: 'Side-Loader Delivery (20ft & 40ft)',
        body: 'Side-loaders carry hydraulic cranes mounted along the trailer chassis and lift containers off sideways. They require a firm, level surface alongside the drop zone with space for stabiliser legs, making them ideal for 40ft containers and tight parallel bays.',
      },
      {
        heading: 'Simple Foundation Options',
        body: 'Four concrete blocks, railway sleepers, or compacted crushed rock under each corner casting keeps steel off damp soil, levels the doors so they latch smoothly, and prevents moisture wicking.',
      },
    ],
  },
  {
    slug: 'planning-20ft-40ft-container-home-australia',
    title: 'Planning a Container Home, Transportable Site Office, or Worker Donga',
    category: 'Container Homes',
    publishedDate: 'January 2025',
    readTime: '4 min read',
    excerpt:
      'Key structural, thermal insulation, High Cube ceiling height, and electrical considerations before ordering Perth container homes, granny flats, or transportable buildings.',
    sections: [
      {
        heading: 'Start with High Cube Dimensions',
        body: 'Standard containers measure 2,591mm externally, which shrinks once floor battens and roof insulation are installed. Starting with a 2.896m High Cube frame preserves comfortable 2.4m+ finished ceilings for granny flats, tiny homes, and shipping container houses in Perth, Melbourne, and Brisbane.',
      },
      {
        heading: 'Thermal Break & Condensation Control',
        body: 'Steel conducts heat rapidly under Australian summer sun. Proper closed-cell foam or EPS insulated panels paired with double-glazed sliding glass joinery regulate interior temperatures year-round and prevent thermal bridging.',
      },
      {
        heading: 'Ready-Built Transportable Offices, Double Toilets & Dongas',
        body: 'Need plug-and-play site facilities immediately? We stock Double Transportable Toilet Units ($5,500 inc. GST), Folding & Insulated Transportable Office Sites ($6,200–$10,500 inc. GST), glazed Transportable Office Sites ($7,500 inc. GST), and accommodation dongas ($13,750+ inc. GST).',
      },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    topic: 'Purchasing & Grading',
    question: 'What is the shipping container cost for 5ft, 9ft, 10ft, 12ft, 20ft, and 40ft containers in Australia?',
    answer:
      'Mini & New One-Trip container pricing includes 5ft Site Storage / Sheds at A$2,200, 9ft with Door & Window at A$4,500, 10ft New at A$4,900, 12ft Roller Door at A$5,200, 20ft New at A$5,500, and 40ft New High Cube Containers at A$7,500 — all inc. GST.',
  },
  {
    id: 'faq-2',
    topic: 'Purchasing & Grading',
    question: 'What comes included on New One-Trip and Mini Storage shipping containers?',
    answer:
      'All New One-Trip 10ft, 20ft, and 40ft units include SPA-H Corten corrugated steel walls, factory-welded steel lockboxes, easy-open door gear, ventilation louvers, and 28mm marine plywood floors. Our 5ft, 9ft, and 12ft mini units add site-friendly forklift pockets, roller doors, or PA doors & barred windows.',
  },
  {
    id: 'faq-3',
    topic: 'Delivery & Site Access',
    question: 'Do you supply shipping containers near me across Perth WA, Melbourne VIC, Brisbane QLD, Sydney NSW & Adelaide SA?',
    answer:
      'Yes. We arrange shipping container transport from our major port depots directly to Melbourne, Bendigo, Geelong & regional Victoria; Brisbane, Gold Coast, Sunshine Coast, Toowoomba, Townsville, Mackay & Cairns in QLD; Sydney, Newcastle & Canberra NSW/ACT; Perth & WA; Adelaide & South Australia; plus Darwin NT and Tasmania.',
  },
  {
    id: 'faq-4',
    topic: 'Delivery & Site Access',
    question: 'How should I prepare the ground before tilt-tray or side-loader delivery?',
    answer:
      'Ensure firm, level vehicle clearance free of low tree branches or overhead powerlines (minimum ~15m straight clearance for 10ft/20ft tilt-trays). Place concrete pads, timber sleepers, or compacted gravel under all four corner castings so doors swing and latch cleanly.',
  },
  {
    id: 'faq-5',
    topic: 'Purchasing & Grading',
    question: 'Do you offer weekly shipping container rental / hire as well as sales?',
    answer:
      'Yes. Shipping container hire & rental starts from A$22 per week for small 10ft containers, A$27 per week for 20ft containers, and A$42 per week for 40ft containers, all ex GST.',
  },
  {
    id: 'faq-6',
    topic: 'Wholesale & Custom',
    question: 'What do cargo shipping container houses, granny flats & cabins cost in Australia?',
    answer:
      'We offer Australia\'s most affordable turnkey container homes inc. GST: 20ft Container Cabins & Granny Flats start from A$19,900 inc. GST and complete 40ft 1-Bedroom Timber-Lined Container Homes (with full kitchen, laundry alcove, curved-glass shower bathroom, bedroom wardrobe, and dual split-system AC) are A$29,900 inc. GST, delivered from Perth WA, Melbourne, Brisbane, Sydney, or Adelaide.',
  },
  {
    id: 'faq-7',
    topic: 'Wholesale & Custom',
    question: 'Do you stock forklift loading ramps, attachments, and transportable site buildings?',
    answer:
      'Yes. We stock the Forklift Crane ($1,200 inc. GST), forklift container ramps ($990–$2,750 inc. GST), tyne slippers ($385+), crane jibs ($600+), safety man cages ($990), tipping bins ($1,299), Double Transportable Toilet Units ($5,500 inc. GST), Folding Offices ($6,200–$10,500 inc. GST), Office Sites ($7,500 inc. GST), Glass-Front Sales Office Pods ($16,500 inc. GST), and Dongas ($13,750+).',
  },
  {
    id: 'faq-8',
    topic: 'Payments & Crypto',
    question: 'Which payment methods do you accept and do you provide GST Tax Invoices?',
    answer:
      'We accept Australian Bank Transfer (BSB & Account), PayID for instant AUD settlement, Bitcoin (BTC), and Tether (USDT). Official Australian Tax Invoices in AUD with AIM SHIPPING CONTAINERS PRO ABN 52 861 734 813 are issued for every order.',
  },
];

export function getCategoryMetaBySlug(slug?: CategorySlug): CategorySeoMeta | undefined {
  if (!slug) return undefined;
  return CATEGORY_SEO_DIRECTORY.find((c) => c.slug === slug);
}

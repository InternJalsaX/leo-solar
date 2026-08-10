export interface InsightArticle {
  id: string;
  slug: string;
  title: string;
  category: 'Technology' | 'Economics' | 'Policy' | 'Guides' | 'Project Story';
  readTime: string;
  date: string;
  author: string;
  summary: string;
  image: string;
  content: string[];
}

export const insightsData: InsightArticle[] = [
  {
    id: 'topcon-vs-hjt-2026',
    slug: 'topcon-vs-hjt-cell-technology-guide',
    title: 'TOPCon vs. HJT Solar Cells: Engineering Comparison for High-Yield Installations',
    category: 'Technology',
    readTime: '6 min read',
    date: 'February 2026',
    author: 'Chief Technology Officer, LEO Solar',
    summary: 'An analytical deep dive into Tunnel Oxide Passivated Contact (TOPCon) and Heterojunction (HJT) module performance under high temperature and ambient irradiance conditions.',
    image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    content: [
      'As commercial and industrial solar installations scale beyond megawatt capacities, selecting the right silicon cell architecture directly dictates 25-year levelized cost of energy (LCOE).',
      'TOPCon (Tunnel Oxide Passivated Contact) has rapidly emerged as the dominant N-type silicon technology, pushing laboratory cell efficiencies past 25.8%. By utilizing an ultra-thin silicon oxide tunnel layer and polycrystalline silicon film, TOPCon eliminates carrier recombination losses without expensive equipment overhaul.',
      'Heterojunction (HJT) technology combines thin-film amorphous silicon with crystalline silicon. While HJT offers superior temperature coefficient (-0.26%/°C vs TOPCon\'s -0.30%/°C) and higher bifaciality factor (up to 85%), TOPCon currently commands a compelling CAPEX advantage.',
      'For Indian tropical climates where summer roof temperatures routinely exceed 65°C, N-Type TOPCon panels deliver approximately 4.8% higher lifetime energy density compared to traditional legacy P-type mono-PERC panels.'
    ]
  },
  {
    id: 'section-32ac-tax-benefits',
    slug: 'commercial-solar-accelerated-depreciation-tax-guide',
    title: 'Commercial Solar Tax Economics: Section 32AC & 40% Accelerated Depreciation',
    category: 'Economics',
    readTime: '8 min read',
    date: 'January 2026',
    author: 'Financial Structuring Team',
    summary: 'How commercial enterprises and manufacturing companies can monetize 40% tax depreciation in Year 1 to achieve sub-3-year solar payback.',
    image: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=1200&q=80',
    content: [
      'Investing in rooftop or ground-mounted captive solar infrastructure is not merely an energy cost reduction initiative — it is one of the most lucrative corporate tax optimization tools available under current tax frameworks.',
      'Under Income Tax provisions, commercial businesses can claim up to 40% Accelerated Depreciation on solar power assets in the very first financial year of operation if commissioned before October 30th.',
      'When combined with standard corporate tax brackets (25% to 30%), this tax shield reduces net upfront equipment capital expenditure by nearly 12% to 15% immediately upon commissioning.',
      'In our recent project with Apex Business Park, the combination of utility tariff displacement and Year 1 accelerated tax shield compressed the payback period from 4.8 years down to just 3.4 years.'
    ]
  },
  {
    id: 'net-metering-policy-2026',
    slug: 'net-metering-and-grid-interconnection-guide-2026',
    title: 'Net Metering & DISCOM Interconnection: State-by-State Regulatory Framework',
    category: 'Policy',
    readTime: '5 min read',
    date: 'January 2026',
    author: 'Regulatory & Grid Liaison Lead',
    summary: 'Navigating state electricity regulatory commission (SERC) net metering caps, banking rules, and gross metering thresholds.',
    image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1200&q=80',
    content: [
      'Grid connection compliance is the vital bridge between installing solar panels and enjoying lower electricity bills.',
      'Net metering allows commercial and residential solar consumers to export surplus energy generated during peak sunshine back to the DISCOM grid, receiving kWh energy credits that offset night-time grid consumption.',
      'Most state electricity regulatory commissions permit net metering for sanctioned loads up to 500 kWp. For loads exceeding 500 kWp, zero-export controllers or captive open-access power purchase agreements (PPA) provide the ideal framework.',
      'LEO Solar handles end-to-end DISCOM documentation, feasibility testing, transformer capacity verification, CEIG safety inspection, and bi-directional meter programming.'
    ]
  },
  {
    id: 'solar-maintenance-best-practices',
    slug: 'preventative-solar-maintenance-and-drone-thermography',
    title: 'Proactive O&M: Utilizing Thermal Drone Inspections to Prevent 15% Power Loss',
    category: 'Guides',
    readTime: '4 min read',
    date: 'December 2025',
    author: 'O&M Operations Lead',
    summary: 'Why visual inspection is insufficient for high-performance solar arrays, and how thermographic infrared scanning detects cell micro-cracks before total failure.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    content: [
      'A minor solar cell defect — caused by dropping a tool during installation, bird droppings, or manufacturing micro-fractures — can escalate into a localized hot spot reaching temperatures over 120°C.',
      'Left unaddressed, hot spots destroy the bypass diode, burn through backsheets, and force entire string inverters into thermal throttling, sacrificing up to 15% of annual power plant output.',
      'LEO Solar O&M teams employ radiometric thermographic drone sweeps equipped with IEC 62446-1 calibrated FLIR thermal sensors. A 5 MW solar plant can be scanned in less than 45 minutes with millimetric hot-spot geolocation.',
      'Regular thermal auditing combined with scheduled water-purified panel cleaning ensures plant Performance Ratio (PR) remains consistently above 82% across the entire 25-year lifecycle.'
    ]
  }
];

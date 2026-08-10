export interface SolutionItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  image: string;
  capacityRange: string;
  targetAudience: string;
  benefits: string[];
  keySpecs: { label: string; value: string }[];
  processSteps: { title: string; desc: string }[];
  caseStudyTeaser: { title: string; capacity: string; location: string };
}

export const solutionsData: SolutionItem[] = [
  {
    id: 'residential',
    slug: 'residential-solar',
    title: 'Residential Solar',
    subtitle: 'Clean Energy & Zero Electricity Bills for Premium Homes',
    shortDesc: 'Custom rooftop solar power plants for villas, row houses, and residential apartments with smart battery storage & net-metering.',
    fullDesc: 'LEO Solar delivers high-yield residential solar PV systems engineered specifically for homeowners seeking energy independence, maximum roof aesthetic integration, and long-term utility savings. Utilizing Tier-1 TOPCon mono-PERC modules and smart micro-inverters, our systems guarantee up to 90% reduction in grid electricity costs.',
    iconName: 'Home',
    image: 'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=1200&q=80',
    capacityRange: '3 kWp - 25 kWp',
    targetAudience: 'Independent Homes, Luxury Villas, Gated Communities',
    benefits: [
      'Save up to 90% on monthly electricity bills',
      '25-Year linear power output warranty (85% yield guaranteed)',
      'Government subsidy & net-metering grid approval support',
      'Real-time smartphone App energy generation telemetry',
      'Non-penetrative elevated structural aluminum mounting'
    ],
    keySpecs: [
      { label: 'Module Efficiency', value: 'Up to 22.8%' },
      { label: 'Inverter Topology', value: 'String / Microinverter (IP65)' },
      { label: 'Structure Grade', value: 'HDG / Anodized Aluminum (150 km/h wind rated)' },
      { label: 'Payback Period', value: '3.2 - 4.1 Years' }
    ],
    processSteps: [
      { title: 'LiDAR Roof Audit', desc: '3D shadow mapping to optimize panel angle & azimuth.' },
      { title: 'Electrical Design', desc: 'Single-line diagram with surge protection & safety isolators.' },
      { title: 'Installation', desc: 'Precision mounting completed within 48 to 72 hours.' },
      { title: 'Net-Metering Commissioning', desc: 'State DISCOM approval & bidirectional meter setup.' }
    ],
    caseStudyTeaser: {
      title: 'Luxury Villa Green Roof Project',
      capacity: '12.5 kWp',
      location: 'Hyderabad, Telangana'
    }
  },
  {
    id: 'commercial',
    slug: 'commercial-solar',
    title: 'Commercial Solar',
    subtitle: 'Optimize Operational Expenses & Enhance ESG Credentials',
    shortDesc: 'Turnkey commercial solar solutions designed for office complexes, retail centers, schools, and healthcare institutions.',
    fullDesc: 'Commercial buildings consume peak power during daytime hours when solar radiance is highest. LEO Commercial Solar solutions allow businesses to generate clean electricity on-site, hedge against escalating utility tariffs, and claim 40% accelerated depreciation tax benefits under Section 32AC.',
    iconName: 'Building2',
    image: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=1200&q=80',
    capacityRange: '25 kWp - 500 kWp',
    targetAudience: 'Corporate Towers, IT Parks, Educational Institutions, Hospitals',
    benefits: [
      'Drastically reduce Levelized Cost of Energy (LCOE)',
      'Section 32AC 40% Accelerated Tax Depreciation',
      'Zero upfront OPEX / CAPEX financing models available',
      'SCADA centralized multi-site energy dashboard',
      'Zero downtime installation during business operating hours'
    ],
    keySpecs: [
      { label: 'Module Type', value: 'Bifacial N-Type TOPCon 580W+' },
      { label: 'Grid Synchronization', value: 'Zero Export / Reverse Power Protection' },
      { label: 'Structural Safety', value: 'Wind load tested up to 180 km/h' },
      { label: 'ROI Benchmark', value: '26% - 32% IRR' }
    ],
    processSteps: [
      { title: 'Load Profile Analysis', desc: 'Detailed hourly load pattern mapping & peak demand assessment.' },
      { title: 'Civil & Structural Engineering', desc: 'Structural load calculation to ensure zero stress on commercial roofs.' },
      { title: 'Rapid Deployment', desc: 'Modular installation with minimum business disruption.' },
      { title: 'SCADA Integration', desc: 'Cloud telemetric monitoring & automated alert system.' }
    ],
    caseStudyTeaser: {
      title: 'Apex Business Park Rooftop',
      capacity: '320 kWp',
      location: 'Bengaluru, Karnataka'
    }
  },
  {
    id: 'industrial',
    slug: 'industrial-solar',
    title: 'Industrial Solar',
    subtitle: 'Megawatt-Scale Clean Power for Manufacturing & Heavy Industry',
    shortDesc: 'High-voltage solar infrastructure engineered for manufacturing plants, cold storages, textile units, and industrial parks.',
    fullDesc: 'Industrial operations require relentless power reliability and heavy load capacity. LEO Industrial Solar engineers high-voltage (11kV / 33kV) PV infrastructure that integrates seamlessly with existing HT power transformers and diesel generator sets (DG-Sync), lowering peak power tariffs and carbon footprint.',
    iconName: 'Factory',
    image: 'https://images.unsplash.com/photo-1548337138-e87d889cc369?auto=format&fit=crop&w=1200&q=80',
    capacityRange: '500 kWp - 10 MWp+',
    targetAudience: 'Factories, Cold Storages, Textile Mills, Chemical Plants, Warehouses',
    benefits: [
      'Substantially reduce TOD (Time-of-Day) peak energy charges',
      'Seamless DG-Sync technology to prevent fuel waste during outages',
      'High-voltage HT evacuation infrastructure (11kV / 33kV)',
      'Customized Capex / Resco (PPA) financial structuring',
      '24/7 Remote SCADA monitoring with predictive thermal fault detection'
    ],
    keySpecs: [
      { label: 'System Voltage', value: '1000V / 1500V DC System' },
      { label: 'Protection Grade', value: 'Class I + II SPD / AC/DC Isolators' },
      { label: 'DG Hybrid Sync', value: 'Response time < 50ms' },
      { label: 'Plant Life Expectancy', value: '30+ Years' }
    ],
    processSteps: [
      { title: 'HT Load Survey', desc: 'Assessment of transformer capacity, harmonics & power factor.' },
      { title: 'Detailed Project Report (DPR)', desc: 'Financial modeling, yield simulation & grid clearance.' },
      { title: 'Turnkey EPC Construction', desc: 'High-voltage civil, structural & electrical execution.' },
      { title: 'Grid Sync & SCADA', desc: 'DISCOM testing, relay coordination & plant commissioning.' }
    ],
    caseStudyTeaser: {
      title: 'Steel Processing Industrial Complex',
      capacity: '2.4 MWp',
      location: 'Visakhapatnam, Andhra Pradesh'
    }
  },
  {
    id: 'rooftop',
    slug: 'rooftop-solar',
    title: 'Rooftop Solar',
    subtitle: 'Space-Optimized Architectural & Civil Solar Structures',
    shortDesc: 'Turn unused roof space into an income-generating clean energy asset with engineered mounting systems.',
    fullDesc: 'LEO Rooftop Solar systems prioritize structural integrity, roof waterproofing, and optimal tilt angles. Whether your building has a flat RCC roof, metal trapezoidal sheet, or tile structure, our custom aluminum and hot-dip galvanized mounting brackets deliver 100% leak-proof installation.',
    iconName: 'SunMedium',
    image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1200&q=80',
    capacityRange: '5 kWp - 2 MWp',
    targetAudience: 'Commercial Roofs, Warehouses, Residential Complexes, Public Buildings',
    benefits: [
      'Zero-penetration roof clamping for metal sheet roofs',
      'Elevated structures creating usable terrace space below',
      'Anti-corrosive HDG steel & anodized structural aluminum',
      'Thermal insulation effect lowering indoor roof temperatures by 3-5°C',
      'Compliant with National Building Code wind velocity safety standards'
    ],
    keySpecs: [
      { label: 'Fixing Method', value: 'Zero-Penetration Klip-Lok / Ballasted' },
      { label: 'Wind Load Rating', value: 'Up to 180 km/h (IS 875 Part 3)' },
      { label: 'Thermal Benefit', value: 'Reduces HVAC cooling load by 12%' },
      { label: 'Warranty', value: '15-Year Structural Integrity Warranty' }
    ],
    processSteps: [
      { title: 'Structural Assessment', desc: 'Ultrasonic roof thickness & structural load testing.' },
      { title: 'Custom Fabrication', desc: 'Precision CNC-cut mounting brackets tailored to roof profile.' },
      { title: 'Non-Invasive Anchorage', desc: 'Leak-free anchoring with chemical fasteners & EPDM gaskets.' },
      { title: 'Quality Sign-Off', desc: 'Water ingress testing & safety walkway installation.' }
    ],
    caseStudyTeaser: {
      title: 'Logistics Hub Trapezoidal Roof Array',
      capacity: '850 kWp',
      location: 'Chennai, Tamil Nadu'
    }
  },
  {
    id: 'ground-mounted',
    slug: 'ground-mounted-solar',
    title: 'Ground-Mounted Solar',
    subtitle: 'Utility-Scale & Open-Access Captive Energy Infrastructure',
    shortDesc: 'Engineered ground solar farms for captive industrial power, open access power purchase, and land monetization.',
    fullDesc: 'For businesses with unused contiguous land or companies seeking captive open-access solar power, LEO Ground-Mounted Solar provides utility-grade engineering. We handle everything from land contouring, soil pile testing, automated single-axis solar trackers, to high-voltage substation grid evacuation.',
    iconName: 'Zap',
    image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    capacityRange: '1 MWp - 50 MWp+',
    targetAudience: 'Industrial Captive Power Seekers, Landowners, IPPs, Utilities',
    benefits: [
      'Single-axis solar tracking boost yield by up to 22%',
      'Captive Open Access tariff reduction for heavy industries',
      'Utility-grade 33kV / 132kV grid substation construction',
      'Automated robotic panel cleaning systems to minimize soil losses',
      'Comprehensive environmental impact & land clearance support'
    ],
    keySpecs: [
      { label: 'Tracker Type', value: 'Single-Axis Smart Astronomical Tracker' },
      { label: 'Civil Foundation', value: 'Ramming Pile / Cast-in-situ Concrete' },
      { label: 'Evacuation Voltage', value: '11kV / 33kV / 132kV Substation' },
      { label: 'Yield Increase', value: '+18% to +24% vs Fixed Tilt' }
    ],
    processSteps: [
      { title: 'Topographical & Geotech Survey', desc: 'Soil resistivity, piling depth & shadow analysis.' },
      { title: 'Civil Work & Fencing', desc: 'Land levelling, drainage channels & perimeter security.' },
      { title: 'Tracker & PV Mounting', desc: 'Precision pile driving & tracker motor alignment.' },
      { title: 'Substation & Grid Interconnect', desc: 'Transformer setup, relay testing & DISCOM sync.' }
    ],
    caseStudyTeaser: {
      title: 'Captive Solar Farm for Chemical Manufacturer',
      capacity: '5.0 MWp',
      location: 'Anantapur, Andhra Pradesh'
    }
  },
  {
    id: 'om-maintenance',
    slug: 'om-maintenance',
    title: 'O&M / Asset Management',
    subtitle: 'Maximized Uptime & Guaranteed Performance Ratios (PR)',
    shortDesc: 'Comprehensive Operations & Maintenance services including thermal drone audits, IV curve testing, and 24/7 telemetry.',
    fullDesc: 'A solar power plant is a 25-year financial asset. Dust accumulation, hot spots, micro-cracks, and inverter thermal throttling can degrade yield by up to 25% if unmanaged. LEO O&M delivers proactive engineering maintenance, guaranteeing plant Performance Ratio (PR > 81%) and 99.5% operational uptime.',
    iconName: 'ShieldCheck',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    capacityRange: 'Any Capacity (100 kWp to 50 MWp)',
    targetAudience: 'Existing Solar Plant Owners, IPPs, Commercial Building Managers',
    benefits: [
      'Guaranteed Performance Ratio (PR > 81%) SLA',
      'Aerial thermographic drone inspection for cell hot-spot detection',
      'I-V Curve Tracing & string degradation analysis',
      'Automated dry/wet panel cleaning service schedules',
      'Rapid on-site emergency repair team within 4-hour SLA'
    ],
    keySpecs: [
      { label: 'Target Uptime SLA', value: '99.5% Annual Plant Uptime' },
      { label: 'Inspection Protocol', value: 'IEC 62446-1 Thermography & IV Curve' },
      { label: 'Cleaning Method', value: 'RO Water / Automated Robotic Dry Cleaning' },
      { label: 'Response Time', value: '< 4 Hours On-site Dispatch' }
    ],
    processSteps: [
      { title: 'Plant Audit & Health Check', desc: 'Baseline thermal imaging, string voltage & PR measurement.' },
      { title: 'Telemetry Setup', desc: 'IoT gateway installation for live cell-level performance tracking.' },
      { title: 'Scheduled Preventative O&M', desc: 'Bi-weekly washing, torque testing & inverter maintenance.' },
      { title: 'Corrective Action SLA', desc: 'Immediate component replacement & warranty claim handling.' }
    ],
    caseStudyTeaser: {
      title: '10 MW Industrial Solar Fleet Maintenance',
      capacity: '10 MWp Fleet',
      location: 'Multiple Locations, India'
    }
  }
];

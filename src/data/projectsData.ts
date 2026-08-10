export interface ProjectItem {
  id: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Industrial' | 'Rooftop' | 'Ground-Mounted';
  location: string;
  capacity: string;
  systemType: string;
  completionYear: string;
  image: string;
  clientName: string;
  annualSavings: string;
  co2Reduction: string;
  caseStudy: {
    challenge: string;
    solution: string;
    engineering: string[];
    installationTimeline: string;
    results: {
      annualGeneration: string;
      paybackPeriod: string;
      prRatio: string;
      financialROI: string;
    };
    gallery: string[];
  };
}

export const projectsData: ProjectItem[] = [
  {
    id: 'apex-business-park',
    title: 'Apex Commercial Tech Park',
    category: 'Commercial',
    location: 'Bengaluru, Karnataka',
    capacity: '320 kWp',
    systemType: 'Rooftop Grid-Tied TOPCon Array',
    completionYear: '2025',
    image: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=1200&q=80',
    clientName: 'Apex Infrastructure & Tech Ltd',
    annualSavings: '₹42.5 Lakhs / Year',
    co2Reduction: '380 Tons / Year',
    caseStudy: {
      challenge: 'Apex Business Park operated 3 high-density IT towers with peak daytime HVAC cooling demands, causing steep electricity bill tariffs during TOD peak hours. The roof surface featured multiple HVAC chiller units and satellite communication dishes creating complex shading profiles.',
      solution: 'LEO Solar executed a 3D LiDAR shade simulation to identify unshaded rooftop corridors. We designed a customized elevated aluminum frame structure (2.4m clearance) allowing full access for maintenance beneath while installing 560 High-Efficiency Bifacial TOPCon 575W modules.',
      engineering: [
        '3D LiDAR drone mapping to eliminate multi-height HVAC shadow losses',
        'Custom 2.4-meter elevated anodized aluminum superstructure rated for 160 km/h wind velocity',
        'Dual 150 kW String Inverters with multi-MPPT tracking (12 independent MPPT channels)',
        'Zero-Export controller integrated with building energy management system (BEMS)'
      ],
      installationTimeline: '28 Calendar Days (Zero interruption to 4,000 office occupants)',
      results: {
        annualGeneration: '465,000 kWh / Year',
        paybackPeriod: '3.4 Years',
        prRatio: '83.8% Verified PR',
        financialROI: '29.2% IRR'
      },
      gallery: [
        'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=800&q=80'
      ]
    }
  },
  {
    id: 'vizag-steel-plant',
    title: 'Steel Fabrication Industrial Plant',
    category: 'Industrial',
    location: 'Visakhapatnam, Andhra Pradesh',
    capacity: '2.4 MWp',
    systemType: 'High-Voltage HT Industrial Rooftop',
    completionYear: '2024',
    image: 'https://images.unsplash.com/photo-1548337138-e87d889cc369?auto=format&fit=crop&w=1200&q=80',
    clientName: 'Vizag Heavy Engineering Works',
    annualSavings: '₹3.10 Crores / Year',
    co2Reduction: '2,850 Tons / Year',
    caseStudy: {
      challenge: 'High coastal humidity, heavy airborne industrial metal dust, and frequent 11kV grid voltage fluctuations. The existing metal sheet roof could not tolerate drilling or structural penetrations without risking water leaks.',
      solution: 'LEO Solar engineered a zero-penetration Klip-Lok clamping mechanism with EPDM thermal seals. We integrated a high-voltage 11kV step-up transformer substation directly sync-locked with their captive DG backup sets.',
      engineering: [
        'Zero-penetration structural aluminum clamps preventing roof perforation',
        'Special anti-soiling hydrophobic coating applied to 4,170 mono-PERC modules',
        'High-voltage 11kV outdoor transformer substation with Class I surge arrestors',
        'Automated dry robotic cleaning system operating every 48 hours'
      ],
      installationTimeline: '65 Days from Civil Works to DISCOM Evacuation Approval',
      results: {
        annualGeneration: '3,480,000 kWh / Year',
        paybackPeriod: '3.1 Years',
        prRatio: '82.5% Verified PR',
        financialROI: '31.4% IRR'
      },
      gallery: [
        'https://images.unsplash.com/photo-1548337138-e87d889cc369?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80'
      ]
    }
  },
  {
    id: 'anantapur-ground-farm',
    title: 'Captive Open-Access Ground Solar Farm',
    category: 'Ground-Mounted',
    location: 'Anantapur, Andhra Pradesh',
    capacity: '5.0 MWp',
    systemType: 'Single-Axis Solar Tracker Ground Farm',
    completionYear: '2025',
    image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    clientName: 'Prism Pharma & Chemical Resco',
    annualSavings: '₹5.8 Crores / Year',
    co2Reduction: '5,900 Tons / Year',
    caseStudy: {
      challenge: 'Extremely high summer ambient temperatures (up to 44°C) causing thermal voltage drop in standard panels. Land terrain exhibited a 7% uneven incline with hard rock soil strata.',
      solution: 'LEO Solar deployed smart single-axis astronomical solar trackers mounted on hydraulic rammed steel piles. We selected low-temperature coefficient N-Type TOPCon bifacial modules that absorb direct sunlight plus ground-reflected albedo.',
      engineering: [
        'Single-Axis self-powered astronomical solar tracking algorithm boost yield by +21.4%',
        '8,700 N-Type Bifacial 585W modules generating up to 700W equivalent from ground reflection',
        '33kV dedicated overhead transmission line spanning 4.2 km to nearest DISCOM substation',
        'Central SCADA weather station monitoring irradiance, wind speed & module temperature'
      ],
      installationTimeline: '90 Days Total Turnkey Engineering & Commissioning',
      results: {
        annualGeneration: '8,250,000 kWh / Year',
        paybackPeriod: '3.6 Years',
        prRatio: '84.6% Verified PR',
        financialROI: '27.8% IRR'
      },
      gallery: [
        'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=800&q=80'
      ]
    }
  },
  {
    id: 'jubilee-hills-villa',
    title: 'Jubilee Hills Eco-Villa System',
    category: 'Residential',
    location: 'Hyderabad, Telangana',
    capacity: '15.0 kWp',
    systemType: 'Hybrid Rooftop PV + Lithium Energy Storage',
    completionYear: '2025',
    image: 'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=1200&q=80',
    clientName: 'Private Residence (Dr. K. V. Rao)',
    annualSavings: '₹2.85 Lakhs / Year',
    co2Reduction: '18 Tons / Year',
    caseStudy: {
      challenge: 'The homeowner required a 100% architectural aesthetic setup that concealed all wiring, matched the modern villa elevation, provided 24/7 battery backup for central air conditioning, and eliminated power cuts.',
      solution: 'LEO Solar installed ultra-sleek all-black 430W mono-PERC modules paired with Enphase IQ8 microinverters and a 15 kWh High-Voltage Lithium Iron Phosphate (LiFePO4) energy storage battery system.',
      engineering: [
        'Enphase IQ8 Microinverter architecture providing module-level optimization & safety',
        '15 kWh LEO PowerWall LiFePO4 battery providing 14 hours of uninterrupted home backup',
        'Concealed internal conduit wiring & flush-mounted black anodized aluminum rails',
        'Net-Metering grid sync with automatic islanding mode during grid failures'
      ],
      installationTimeline: '3 Days On-site Execution',
      results: {
        annualGeneration: '21,900 kWh / Year',
        paybackPeriod: '3.9 Years',
        prRatio: '86.2% Verified PR',
        financialROI: '24.1% IRR'
      },
      gallery: [
        'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=800&q=80'
      ]
    }
  },
  {
    id: 'chennai-logistics-roof',
    title: 'Multi-Modal Logistics Park',
    category: 'Rooftop',
    location: 'Chennai, Tamil Nadu',
    capacity: '850 kWp',
    systemType: 'Zero-Penetration Industrial Roof Array',
    completionYear: '2024',
    image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1200&q=80',
    clientName: 'TransEast Warehousing & Logistics',
    annualSavings: '₹1.08 Crores / Year',
    co2Reduction: '1,020 Tons / Year',
    caseStudy: {
      challenge: 'A sprawling 75,000 sq ft metal sheet roof warehouse situated in a high-wind cyclone zone (Zone 5, wind speed up to 200 km/h). Structural integrity and zero roof penetration were strict insurance requirements.',
      solution: 'LEO Solar utilized high-strength non-penetrative standing seam clips combined with aerodynamic wind deflectors. Weight was evenly distributed across main structural portal frames.',
      engineering: [
        'Custom cyclone-tested Klip-Lok rail fittings with FEA stress simulation approval',
        'Aerodynamic rear wind deflectors reducing uplift force by 40%',
        '1,480 TOPCon 575W Glass-Glass modules offering C5-M anti-salt marine corrosion resistance',
        'Smart SCADA monitoring with automated string current imbalance alerts'
      ],
      installationTimeline: '38 Days',
      results: {
        annualGeneration: '1,240,000 kWh / Year',
        paybackPeriod: '3.2 Years',
        prRatio: '83.1% Verified PR',
        financialROI: '30.5% IRR'
      },
      gallery: [
        'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=800&q=80'
      ]
    }
  }
];

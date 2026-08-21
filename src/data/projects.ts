export interface ProjectNarrative {
  chapter: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  location: string;
  category: string;
  year: string;
  tagline: string;
  heroImage: string;
  secondaryImage: string;
  gallery: string[];
  philosophy: string;
  description: string;
  details: {
    area: string;
    client: string;
    status: string;
    typology: string;
    materials: string[];
  };
  narratives: ProjectNarrative[];
  floorPlanImage?: string;
}

export const projectsData: Project[] = [
  {
    id: 'the-meridian',
    number: '01',
    title: 'THE MERIDIAN',
    location: 'Mumbai, India',
    category: 'Residential',
    year: '2026',
    tagline: 'Sculptural concrete cantilever over oceanic expanse.',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1400&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1400&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1400&auto=format&fit=crop',
    ],
    philosophy: 'Harmonizing raw tactile monoliths with light-infused interior voids to reframe coastal living.',
    description: 'Situated on a dramatic coastal crest in Mumbai, The Meridian redefines residential architecture through floating post-tensioned cantilevered slabs, operable acoustic low-iron glass, and board-formed raw concrete. Sunlight penetrates deep into private sanctuaries via sculpted vertical light-wells that naturally cool the structure.',
    details: {
      area: '14,500 sq.ft',
      client: 'Private Estate',
      status: 'Completed',
      typology: 'Coastal Private Residence',
      materials: ['Board-formed Concrete', 'Brushed Anodized Aluminum', 'Low-Iron Acoustic Glass', 'Reclaimed Teak Wood'],
    },
    narratives: [
      {
        chapter: '01 / THE IDEA',
        title: 'Dialogue with the Horizon',
        subtitle: 'A structural gesture extending outward toward the Arabian Sea.',
        description: 'The primary concept emerged from the intention to minimize terrain footprint while projecting private living zones dramatically into open sea air. The massing acts as an optical instrument focusing views exclusively on sky and water.',
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1400&auto=format&fit=crop',
      },
      {
        chapter: '02 / MATERIAL',
        title: 'Tactile Monolith',
        subtitle: 'Rough board-formed concrete opposed by refined brushed bronze.',
        description: 'Locally aggregated volcanic sands produce a warm charcoal concrete tone that patinates gracefully with marine air. Custom bronze joinery provides micro-scaled warmth against expansive structural surfaces.',
        image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1400&auto=format&fit=crop',
      },
      {
        chapter: '03 / LIGHT',
        title: 'Filtered Illumination',
        subtitle: 'Deep overhangs calculating equatorial solar angles.',
        description: 'Deep 4.5m cantilevered eaves shade the full-height glazing from harsh midday radiation while welcoming low evening golden light into the double-height central atrium.',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1400&auto=format&fit=crop',
      },
      {
        chapter: '04 / SPACE',
        title: 'Fluid Thresholds',
        subtitle: 'Dissolving barriers between interior sanctuaries and water.',
        description: 'Pocketing glass facades slide seamlessly into structural concrete recesses, transforming the entire ground floor into a sheltered outdoor loggia overlooking the infinity reflecting pool.',
        image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1400&auto=format&fit=crop',
      },
    ],
    floorPlanImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 'house-of-light',
    number: '02',
    title: 'HOUSE OF LIGHT',
    location: 'Kyoto, Japan',
    category: 'Cultural',
    year: '2025',
    tagline: 'Quiet sanctuary of diffuse atmosphere and shadow.',
    heroImage: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2000&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1400&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1400&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1400&auto=format&fit=crop',
    ],
    philosophy: 'A contemporary meditation on Junichiro Tanizaki’s praise of shadows and minimalist timber joins.',
    description: 'Conceived as a cultural meditation gallery in Kyoto’s northern hills, House of Light explores translucent washi screens, char-burnt cedar (Shou Sugi Ban), and calm water courts. Every structural aperture frames bamboo foliage as living seasonal compositions.',
    details: {
      area: '8,200 sq.ft',
      client: 'Kyoto Cultural Foundation',
      status: 'Completed',
      typology: 'Cultural Pavilion & Tea Gallery',
      materials: ['Shou Sugi Ban Cedar', 'Washi Laminated Glass', 'Basalt Stone Slabs', 'Hand-rubbed Bronze'],
    },
    narratives: [
      {
        chapter: '01 / THE IDEA',
        title: 'The Poetics of Shadow',
        subtitle: 'Cultivating darkness to reveal subtle nuances of daylight.',
        description: 'Rather than flooding spaces with uniform luminosity, House of Light calibrates soft gradients. Shadows are celebrated as an architectural material with volume and presence.',
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1400&auto=format&fit=crop',
      },
      {
        chapter: '02 / MATERIAL',
        title: 'Carbonized Cedar & Water',
        subtitle: 'Flame-treated timber standing adjacent to reflective basalt pools.',
        description: 'Traditional Shou Sugi Ban charring provides both biological durability and deep velvety light absorption, contrasting against pristine water surfaces that mirror the sky.',
        image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1400&auto=format&fit=crop',
      },
      {
        chapter: '03 / SPACE',
        title: 'The Enclosed Courtyard',
        subtitle: 'An inner world isolated from urban tempo.',
        description: 'The geometry centers around an open-sky courtyard where raindrops ripple across a monolithic dark stone basin, creating an acoustic sanctuary.',
        image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1400&auto=format&fit=crop',
      },
    ],
  },
  {
    id: 'urban-horizon',
    number: '03',
    title: 'URBAN HORIZON',
    location: 'London, UK',
    category: 'Mixed-Use',
    year: '2026',
    tagline: 'Vertical civic ecosystem uniting public space with skyline.',
    heroImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1600&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1577495508048-b635879837f1?q=80&w=1400&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1400&auto=format&fit=crop',
    ],
    philosophy: 'Transforming dense commercial towers into breathable, multi-tiered urban gardens and public plazas.',
    description: 'Urban Horizon ascends over London with an expressive structural diagrid steel framework interspersed with triple-height sky gardens. Pedestrian thoroughfares weave directly through the podium level, dissolving traditional private commercial boundaries.',
    details: {
      area: '420,000 sq.ft',
      client: 'Horizon Urban Developments',
      status: 'Under Construction',
      typology: 'Civic Tower & Innovation Hub',
      materials: ['Structural Steel Diagrid', 'High-performance Low-E Glass', 'Recycled Welsh Granite', 'Biophilic Terraces'],
    },
    narratives: [
      {
        chapter: '01 / THE IDEA',
        title: 'Vertical Porosity',
        subtitle: 'Breathing towers integrated with metropolitan transit.',
        description: 'Breaking free from hermetically sealed corporate skyscrapers, Urban Horizon introduces natural ventilation stacks and public sky terraces accessible to all city dwellers.',
        image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1400&auto=format&fit=crop',
      },
      {
        chapter: '02 / STRUCTURE',
        title: 'The Expressive Diagrid',
        subtitle: 'Geometric efficiency reducing embodied carbon by 32%.',
        description: 'Triangulated perimeter steel nodes carry lateral loads without requiring internal shear walls, enabling completely flexible column-free interior floor plates.',
        image: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?q=80&w=1400&auto=format&fit=crop',
      },
    ],
  },
  {
    id: 'the-courtyard',
    number: '04',
    title: 'THE COURTYARD',
    location: 'Milan, Italy',
    category: 'Commercial',
    year: '2025',
    tagline: 'Historical arcade reimagined with modern light wells.',
    heroImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2000&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1400&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1400&auto=format&fit=crop',
    ],
    philosophy: 'Fusing 19th-century Milanese masonry with fluid lightweight structural glass roofs.',
    description: 'An adaptive reuse masterwork in Milan. SMR Architecture preserved the historic stone facade while carving out a central double-curved glass atrium hosting modern design studios, exhibitions, and public cafe arcades.',
    details: {
      area: '22,000 sq.ft',
      client: 'Design Milano Group',
      status: 'Completed',
      typology: 'Adaptive Heritage & Design Studios',
      materials: ['Lombard Limestone', 'Structural Glass Diaphragm', 'Custom Brass Joinery', 'Venetian Terrazzo'],
    },
    narratives: [
      {
        chapter: '01 / HERITAGE',
        title: 'Conversation with History',
        subtitle: 'Honoring historical stone craftsmanship through modern lightness.',
        description: 'New interventions touch ancient limestone walls with precision brass joints, clearly articulating the dialogue between original masonry and contemporary spatial geometry.',
        image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1400&auto=format&fit=crop',
      },
    ],
  },
  {
    id: 'terra-residence',
    number: '05',
    title: 'TERRA RESIDENCE',
    location: 'Zurich, Switzerland',
    category: 'Residential',
    year: '2026',
    tagline: 'Subterranean alpine villa emerging from granite hills.',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1600573472591-ee6c563aaec9?q=80&w=1600&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1400&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1400&auto=format&fit=crop',
    ],
    philosophy: 'Architecture as an extension of earth, geothermal warmth, and alpine topography.',
    description: 'Embedded into the Swiss hillside overlooking Lake Zurich, Terra Residence integrates rammed earth structural walls, triple-glazed thermal envelopes, and infinity reflecting pools reflecting snow-capped peaks.',
    details: {
      area: '11,000 sq.ft',
      client: 'Private Collector',
      status: 'Under Construction',
      typology: 'Alpine Passive House',
      materials: ['Insulated Rammed Earth', 'Local Valser Granite', 'Triple Thermal Glazing', 'Larch Timber Siding'],
    },
    narratives: [
      {
        chapter: '01 / TOPOGRAPHY',
        title: 'Carved from the Mountain',
        subtitle: 'Subterranean massing preserving uninterrupted alpine vistas.',
        description: 'Over 60% of the residence is set within the natural slope, utilizing thermal ground mass to maintain steady internal comfort year-round with net-zero energy demand.',
        image: 'https://images.unsplash.com/photo-1600573472591-ee6c563aaec9?q=80&w=1400&auto=format&fit=crop',
      },
    ],
  },
  {
    id: 'vertical-garden',
    number: '06',
    title: 'VERTICAL GARDEN',
    location: 'Singapore',
    category: 'Hospitality',
    year: '2026',
    tagline: 'Tropical microclimate sanctuary in dense urban core.',
    heroImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2000&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1400&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1400&auto=format&fit=crop',
    ],
    philosophy: 'Biophilic luxury hotel with self-sustaining rainwater cascading facades.',
    description: 'Vertical Garden blends equatorial tropical botany with futuristic architectural cantilevers. Every suite opens to private sky gardens with automated irrigation and natural cross-ventilation breezes.',
    details: {
      area: '185,000 sq.ft',
      client: 'SMR Hospitality International',
      status: 'Concept Phase',
      typology: 'Biophilic Eco-Resort & Spa',
      materials: ['Recycled Titanium Cladding', 'Hydroponic Flora Walls', 'Ultra-clear Structural Glass', 'Engineered Bamboo'],
    },
    narratives: [
      {
        chapter: '01 / MICROCLIMATE',
        title: 'Passive Tropical Cooling',
        subtitle: 'Cascading vertical greenery dropping ambient temperatures by 4°C.',
        description: 'Integrated rainwater cisterns supply automated drip lines across sculpted exterior planter fins, transforming the entire tower skin into an evaporative cooling filter.',
        image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1400&auto=format&fit=crop',
      },
    ],
  },
];

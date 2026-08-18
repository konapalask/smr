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
    materials: string[];
  };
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
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1920&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1200&auto=format&fit=crop',
    ],
    philosophy: 'Harmonizing raw tactile monoliths with light-infused interior voids to reframe coastal living.',
    description: 'Situated on a dramatic coastal crest, The Meridian redefines residential architecture through floating cantilevered slabs, operable acoustic glass, and board-formed raw concrete. Light penetrates deep into private sanctuaries via internal light-wells.',
    details: {
      area: '14,500 sq.ft',
      client: 'Private Estate',
      status: 'Completed',
      materials: ['Board-formed Concrete', 'Brushed Anodized Aluminum', 'Low-Iron Glass', 'Teak Wood'],
    },
  },
  {
    id: 'house-of-light',
    number: '02',
    title: 'HOUSE OF LIGHT',
    location: 'Kyoto, Japan',
    category: 'Cultural',
    year: '2025',
    tagline: 'Quiet sanctuary of diffuse atmosphere and shadow.',
    heroImage: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1920&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop',
    ],
    philosophy: 'A meditation on Japanese shadow play and minimalist timber joins.',
    description: 'Designed as a serene pavilion in Kyoto, House of Light explores translucent screen geometries, char-burnt cedar (Shou Sugi Ban), and reflective water courtyards. Every aperture captures nature as living art.',
    details: {
      area: '8,200 sq.ft',
      client: 'Kyoto Cultural Foundation',
      status: 'Completed',
      materials: ['Shou Sugi Ban Timber', 'Washi Glass Screens', 'Basalt Stone', 'Bronze Detailing'],
    },
  },
  {
    id: 'urban-horizon',
    number: '03',
    title: 'URBAN HORIZON',
    location: 'London, UK',
    category: 'Mixed-Use',
    year: '2026',
    tagline: 'Vertical civic ecosystem uniting public space with skyline.',
    heroImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1920&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1577495508048-b635879837f1?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop',
    ],
    philosophy: 'Transforming commercial towers into breathable, multi-tiered urban gardens.',
    description: 'Urban Horizon towers over Central London with a diagrid steel frame interspersed with triple-height sky atrium gardens. Public pedestrian plazas weave through the lower podium.',
    details: {
      area: '420,000 sq.ft',
      client: 'Horizon Developments',
      status: 'Under Construction',
      materials: ['Structural Steel Diagrid', 'Double-Glazed Curtain Wall', 'Recycled Granite', 'Biophilic Terraces'],
    },
  },
  {
    id: 'the-courtyard',
    number: '04',
    title: 'THE COURTYARD',
    location: 'Milan, Italy',
    category: 'Commercial',
    year: '2025',
    tagline: 'Historical arcade reimagined with modern light wells.',
    heroImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1920&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
    ],
    philosophy: 'Fusing 19th-century Milanese masonry with fluid glass atrium roofs.',
    description: 'An adaptive reuse masterwork in Milan. SMR Architecture preserved the historic stone exterior while carving out a central double-curved glass court that hosts design galleries and private studios.',
    details: {
      area: '22,000 sq.ft',
      client: 'Design Milano Group',
      status: 'Completed',
      materials: ['Lombard Limestone', 'Structural Glass Roof', 'Custom Brass Joinery', 'Terrazzo Flooring'],
    },
  },
  {
    id: 'terra-residence',
    number: '05',
    title: 'TERRA RESIDENCE',
    location: 'Zurich, Switzerland',
    category: 'Residential',
    year: '2026',
    tagline: 'Subterranean alpine villa emerging from granite hills.',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1920&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1600573472591-ee6c563aaec9?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop',
    ],
    philosophy: 'Architecture as an extension of earth, geothermal warmth, and alpine landscape.',
    description: 'Embedded into the Swiss hillside overlooking Lake Zurich, Terra Residence integrates rammed earth walls, triple-glazed thermal envelopes, and infinity reflecting pools overlooking snow-capped peaks.',
    details: {
      area: '11,000 sq.ft',
      client: 'Private Client',
      status: 'Under Construction',
      materials: ['Rammed Earth', 'Local Valser Granite', 'Triple Thermal Glazing', 'Larch Wood cladding'],
    },
  },
  {
    id: 'vertical-garden',
    number: '06',
    title: 'VERTICAL GARDEN',
    location: 'Singapore',
    category: 'Hospitality',
    year: '2026',
    tagline: 'Tropical microclimate sanctuary in dense urban core.',
    heroImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1920&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop',
    ],
    philosophy: 'Biophilic luxury hotel with self-sustaining rainwater cascading facades.',
    description: 'Vertical Garden blends tropical botany with futuristic architectural forms. Every suite opens to private sky gardens with automated irrigation and natural cross-ventilation breezes.',
    details: {
      area: '185,000 sq.ft',
      client: 'SMR Hospitality',
      status: 'Concept Phase',
      materials: ['Recycled Titanium Cladding', 'Hydroponic Flora Walls', 'Ultra-clear Structural Glass'],
    },
  },
];

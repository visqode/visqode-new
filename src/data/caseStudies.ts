export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: string;
  year: string;
  thumbnail: string;
  heroImage: string;
  overview: string;
  challenge: string;
  solution: string;
  results: string[];
  services: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export const caseStudies: CaseStudy[] = [
  {
    id: '1',
    slug: 'nexus-rebrand',
    title: 'Nexus Rebrand',
    client: 'Nexus Technologies',
    category: 'Brand Building',
    year: '2024',
    thumbnail: '',
    heroImage: '',
    overview: 'A complete brand transformation for a leading tech company, repositioning them as innovators in sustainable technology solutions.',
    challenge: 'Nexus Technologies needed to evolve from a traditional software company to a sustainability-focused tech leader. Their existing brand no longer reflected their mission or resonated with their environmentally-conscious target audience.',
    solution: 'We developed a comprehensive brand strategy that emphasized their commitment to green technology. This included a new visual identity, brand messaging framework, and digital presence overhaul.',
    results: [
      '340% increase in brand awareness',
      '45% growth in qualified leads',
      '89% positive brand sentiment',
      'Featured in 12 industry publications',
    ],
    services: ['Brand Strategy', 'Visual Identity', 'Brand Guidelines', 'Digital Design'],
    testimonial: {
      quote: 'Visqode transformed our brand into something we\'re truly proud of. The results speak for themselves.',
      author: 'Sarah Chen',
      role: 'CEO, Nexus Technologies',
    },
  },
  {
    id: '2',
    slug: 'aurora-campaign',
    title: 'Aurora Campaign',
    client: 'Aurora Wellness',
    category: 'Video Editing',
    year: '2024',
    thumbnail: '',
    heroImage: '',
    overview: 'A multi-platform video campaign that captured the essence of mindful living and drove unprecedented engagement.',
    challenge: 'Aurora Wellness wanted to launch their new meditation app with a campaign that would stand out in the crowded wellness space and connect emotionally with their audience.',
    solution: 'We created a series of cinematic videos that combined stunning visuals with authentic storytelling. Each piece was optimized for different platforms while maintaining a cohesive narrative.',
    results: [
      '2.5M video views across platforms',
      '180% increase in app downloads',
      '67% higher engagement than industry average',
      'Campaign went viral on social media',
    ],
    services: ['Video Production', 'Motion Graphics', 'Sound Design', 'Social Media Content'],
    testimonial: {
      quote: 'The videos Visqode created exceeded all our expectations. They truly understood our vision.',
      author: 'Michael Park',
      role: 'Marketing Director, Aurora Wellness',
    },
  },
  {
    id: '3',
    slug: 'vertex-identity',
    title: 'Vertex Identity',
    client: 'Vertex Architecture',
    category: 'Creative Design',
    year: '2023',
    thumbnail: '',
    heroImage: '',
    overview: 'A bold visual identity for a modern architecture firm that reflects their innovative approach to sustainable design.',
    challenge: 'Vertex Architecture needed a visual identity that would differentiate them in a competitive market while communicating their expertise in sustainable architecture.',
    solution: 'We designed a geometric identity system inspired by architectural forms, with a flexible visual language that works across all touchpoints from business cards to building signage.',
    results: [
      '50+ new client inquiries',
      '3 industry design awards',
      'Featured in Architectural Digest',
      '200% increase in social following',
    ],
    services: ['Logo Design', 'Brand Identity', 'Print Design', 'Environmental Graphics'],
  },
  {
    id: '4',
    slug: 'pulse-launch',
    title: 'Pulse Launch',
    client: 'Pulse Fitness',
    category: 'Video Editing',
    year: '2023',
    thumbnail: '',
    heroImage: '',
    overview: 'An energetic product launch video series that captured the innovation behind a revolutionary fitness wearable.',
    challenge: 'Pulse Fitness was launching a new smart fitness tracker and needed video content that would showcase its features while inspiring their target audience of active professionals.',
    solution: 'We produced a hero launch video and supporting content series that combined dynamic visuals, athlete testimonials, and sleek product shots to tell a compelling story.',
    results: [
      '1M+ views in first week',
      'Sold out initial inventory',
      'Featured on TechCrunch',
      '4.8 star average product rating',
    ],
    services: ['Commercial Production', 'Product Videos', 'Social Content', 'Motion Graphics'],
  },
  {
    id: '5',
    slug: 'echo-rebrand',
    title: 'Echo Rebrand',
    client: 'Echo Audio',
    category: 'Brand Building',
    year: '2023',
    thumbnail: '',
    heroImage: '',
    overview: 'A sonic and visual rebrand for a premium audio equipment company entering the consumer market.',
    challenge: 'Echo Audio was transitioning from B2B to B2C and needed a brand that would appeal to discerning audio enthusiasts while maintaining their professional credibility.',
    solution: 'We created a sophisticated brand identity that visualizes sound waves and audio frequencies, combined with a premium color palette that communicates quality and innovation.',
    results: [
      '$2M in first-month sales',
      '95% brand recognition in target demo',
      'Partnership with 3 major retailers',
      'Nominated for Brand of the Year',
    ],
    services: ['Brand Strategy', 'Visual Identity', 'Packaging Design', 'Digital Experience'],
    testimonial: {
      quote: 'Visqode helped us make the leap to consumer with a brand that truly resonates.',
      author: 'James Liu',
      role: 'Founder, Echo Audio',
    },
  },
  {
    id: '6',
    slug: 'flora-visuals',
    title: 'Flora Visuals',
    client: 'Flora Botanicals',
    category: 'Creative Design',
    year: '2024',
    thumbnail: '',
    heroImage: '',
    overview: 'A complete visual overhaul for an organic skincare brand, bringing nature-inspired elegance to every touchpoint.',
    challenge: 'Flora Botanicals needed to elevate their visual presence to match the premium quality of their products and appeal to a more sophisticated audience.',
    solution: 'We developed a refined visual system featuring botanical illustrations, an earthy color palette, and elegant typography that communicates luxury and natural purity.',
    results: [
      '120% increase in online sales',
      'Picked up by Sephora',
      'Instagram followers grew 400%',
      'Average order value up 35%',
    ],
    services: ['Brand Identity', 'Packaging Design', 'Illustration', 'Social Templates'],
  },
];

export const getCaseStudyBySlug = (slug: string): CaseStudy | undefined => {
  return caseStudies.find((study) => study.slug === slug);
};

export const getCaseStudiesByCategory = (category: string): CaseStudy[] => {
  return caseStudies.filter((study) => study.category === category);
};

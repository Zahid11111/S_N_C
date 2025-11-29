export type TrustBadge = { label: string; note?: string; logo?: string };
export type ProductCategory = {
  title: string;
  description: string;
  items: string[];
  image?: string; // put paths like '/images/products/candles/01.jpg'
};

export const SiteContent = {
  brand: {
    name: 'Scents & Care',
    tagline: 'Elevating Experiences Through Scent',
    sub:
      'We craft premium fragranced solutions that strengthen brand identity, enhance customer experience, and create memorable atmospheres.',
  },

  trustBadges: [
    { label: 'Local manufacturer (Mauritius)' },
    { label: 'Ecocert range available', note: 'Eco-certified soap range' },
    { label: 'Part of Aldrex Group' },
    { label: 'Fragrance development partners' },
  ] satisfies TrustBadge[],

  benefits: [
    { k: 'Customer Experience', v: 'More welcoming, memorable spaces.' },
    { k: 'Brand Identity', v: 'A signature scent builds recall.' },
    { k: 'Employee Well-Being', v: 'A calmer, more productive atmosphere.' },
    { k: 'Potential Sales Uplift', v: 'Pleasant scenting can influence buying behavior.' },
  ],

  diffuserOptions: {
    small: {
      title: 'Option 1 — Small Area Diffusers',
      coverage: '100m³ to 300m³',
      bestFor: 'Reception, toilets, individual offices',
      refill: '~25 days per refill (depends on settings/model)',
    },
    large: {
      title: 'Option 2 — Large Area Diffusers',
      coverage: '1000m³ to 5000m³',
      bestFor: 'Lobbies, showrooms, open-plan offices',
      features: [
        'Even scent distribution',
        'Customizable intensity schedules',
        'Multiple models depending on application',
      ],
      refill: '~15 days per refill (depends on settings/model)',
    },
  },

  howItWorks: [
    { title: 'Site assessment', desc: 'We evaluate space type, volume, airflow and goals.' },
    { title: 'Scent selection', desc: 'Choose a vibe or develop a signature scent.' },
    { title: 'Installation', desc: 'We install and optimize diffuser placement.' },
    { title: 'Intensity schedule', desc: 'Program scent intensity by time of day.' },
    { title: 'Refill & maintenance', desc: 'Refills and support for consistent performance.' },
  ],

  productCategories: [
    {
      title: 'Hotel & hospitality amenities',
      description: 'Amenity essentials for guest comfort and brand consistency.',
      items: ['Shampoo', 'Body lotion', 'Shower gel', 'Soaps (Ecocert range)'],
      image: undefined,
    },
    {
      title: 'Home fragrance & ambiance',
      description: 'Create relaxing moods and signature atmospheres.',
      items: ['Scented candles', 'Room mist', 'Reed diffusers (Kapila)'],
      image: undefined,
    },
    {
      title: 'Electric scent diffusers',
      description: 'Controlled scenting for homes, offices, and business spaces.',
      items: ['Electric diffuser range', 'Multiple models based on coverage'],
      image: undefined,
    },
    {
      title: 'Soaps (Ecocert range)',
      description: 'Eco-friendly certified options for hospitality and retail.',
      items: ['Eco-certified formulations', 'Gentle & sustainable positioning'],
      image: undefined,
    },
  ] satisfies ProductCategory[],
};

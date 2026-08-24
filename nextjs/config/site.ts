export const siteConfig = {
  name: 'Apex Rig Works',
  tagline: 'Build Your Perfect Racing Rig',
  description: 'Premium sim racing accessories, rig components, and upgrades. Wheel stand accessories, pedal mods, cable management, cockpit organizers, and rig protection.',
  url: 'https://apexrigworks.com',
  email: 'support@apexrigworks.com',
  phone: '1-800-RIG-WORKS',
  address: {
    line1: '500 Madison Ave, Suite 20',
    city: 'New York',
    state: 'NY',
    zip: '10022',
    country: 'United States',
  },
  returnsWindowDays: 7,
  shipping: {
    freeThreshold: 75,
    standardRate: 6.99,
    expressRate: 14.99,
  },
  legal: {
    entityName: 'Apex Rig Works LLC',
    jurisdiction: 'New York, NY',
  },
};

export const categories = [
  { slug: 'wheel-stand-accs', name: 'Wheel Stand Accessories', description: 'Mounting plates, adapters, brackets, and extensions for your wheel base.' },
  { slug: 'pedal-accessories', name: 'Pedal Accessories', description: 'Anti-slip pads, spring kits, dampers, and performance upgrades.' },
  { slug: 'cockpit-organizers', name: 'Cockpit Organizers', description: 'Cup holders, headphone hangers, storage trays, and device mounts.' },
  { slug: 'rig-protection', name: 'Rig Protection', description: 'Dust covers, floor mats, side panels, and frame protectors.' },
  { slug: 'shifter-mounts', name: 'Shifter & Handbrake Mounts', description: 'Universal and brand-specific mounts for shifters and handbrakes.' },
  { slug: 'cable-management', name: 'Cable Management', description: 'Sleeves, clips, channels, and routing solutions for a clean rig.' },
];

export const navLinks = [
  { label: 'Shop All', href: '/shop' },
  { label: 'Wheel Stands', href: '/shop?cat=wheel-stand-accs' },
  { label: 'Pedals', href: '/shop?cat=pedal-accessories' },
  { label: 'Cockpit', href: '/shop?cat=cockpit-organizers' },
  { label: 'Protection', href: '/shop?cat=rig-protection' },
  { label: 'Shifter Mounts', href: '/shop?cat=shifter-mounts' },
  { label: 'Cables', href: '/shop?cat=cable-management' },
  { label: 'About', href: '/about' },
];

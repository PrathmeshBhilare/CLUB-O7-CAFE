/**
 * CLUB O7 CAFE — Editable Business Configuration
 * --------------------------------------------------------------------------
 * Owner Presentation Note:
 * Fields marked with `needsConfirmation: true` (PIN code, phone numbers,
 * and daily hours) are intentionally configurable and should be confirmed
 * directly with the café owner before final production launch.
 */

export const DEFAULT_CAFE_CONFIG = {
  brandName: 'CLUB O7 CAFE',
  shortName: 'CLUB O7',
  tagline: 'YOUR FAVOURITE HANGOUT IN SATARA',
  category: 'Café, Coffee, Mocktails & Street Food',

  address: {
    line1: 'Vitthal Lila Complex, Rajpath Road',
    landmark: 'Opposite IDBI Bank, Powai Naka',
    city: 'Satara',
    state: 'Maharashtra',
    country: 'India',
    // Both 415001 and 415002 appear in local listings; kept editable for owner confirmation.
    pinCode: '415001 / 415002 (Confirm with owner)',
    pinNeedsConfirmation: true,
  },

  contact: {
    // Provided business number
    primaryPhone: '8956256267',
    primaryPhoneLabel: 'Primary (Provided Business Info)',
    // Alternative number appearing in Google business listing — kept separate, never silently merged
    alternativePhone: '07066195050',
    alternativePhoneLabel: 'Alternative (Google Listing)',
    // Switch activePrimaryKey between 'primary' and 'alternative' once owner confirms
    activePhoneKey: 'primary',
    phoneNeedsConfirmation: true,
    whatsappNumber: '918956256267',
    whatsappPrefill:
      'Hello Club O7 Cafe! I found your website and would like to know more.',
  },

  hours: {
    display: 'Daily, 8:00 AM – 11:30 PM',
    isProvisional: true,
    note: 'Provisional hours — confirm with owner',
  },

  social: {
    instagramHandle: '@club_07cafe',
    instagramUrl: 'https://www.instagram.com/club_07cafe/',
    googleMapsUrl: 'https://www.google.com/maps/place/Club+O7+cafe/',
    googleMapsEmbedQuery:
      'Club+O7+cafe,+Vitthal+Lila+Complex,+Rajpath+Road,+Powai+Naka,+Satara,+Maharashtra',
  },

  rating: {
    score: '4.5',
    outOf: '5',
    platform: 'Justdial',
    note: '4.5/5 rating sourced from Justdial (not a verified Google rating)',
    listingUrl: 'https://www.justdial.com/Satara/Club-O7-Cafe-Powai-Naka/9999PX216-X216-240301170210-T1P9_BZDET',
  },

  photos: [
    {
      id: 'grass-wall',
      src: '/images/cafe/club07-grass-wall.png',
      title: 'I ♥ CLUB 07 CAFE Grass Wall',
      subtitle: 'Signature artificial green grass entrance wall with bold white & burnt-orange lettering.',
      featureTag: 'Brand Wall',
      highlights: ['Artificial green grass wall', 'CLUB 07 signature signage', 'Warm burnt-orange trim'],
    },
    {
      id: 'botanical-seating',
      src: '/images/cafe/botanical-seating.png',
      title: 'Floral Canopy & Tan Booth Seating',
      subtitle: 'Pink & cream hanging florals over white tables, metallic frames, and botanical wallpaper.',
      featureTag: 'Dining Area',
      highlights: ['Hanging floral ceiling', 'Tan & brown seating', 'Patterned botanical wallpaper'],
    },
    {
      id: 'counter-shelves',
      src: '/images/cafe/counter-shelves.png',
      title: 'Burnt-Orange Mocktail Counter & Geometric Shelves',
      subtitle: 'Signature burnt-orange counter beneath a dark green ceiling with teal, mustard & orange display shelves.',
      featureTag: 'Mocktail Bar',
      highlights: ['Dark green ceiling', 'Teal, mustard & orange shelves', 'Burnt-orange counter & chrome stools'],
    },
    {
      id: 'cozy-floral-corner',
      src: '/images/cafe/cozy-floral-corner.png',
      title: 'Evening Floral Nook & Pendant Lighting',
      subtitle: 'Warm ambient table corner beneath hanging blossoms and black teardrop pendant lights.',
      featureTag: 'Cozy Corner',
      highlights: ['Teardrop pendant lamps', 'Botanical wall décor', 'Intimate table for friends'],
    },
  ],
}

export function getActivePhone(config) {
  return config.contact.activePhoneKey === 'alternative'
    ? config.contact.alternativePhone
    : config.contact.primaryPhone
}

export function getWhatsAppUrl(config) {
  const digits = (config.contact.whatsappNumber || '').replace(/\D/g, '')
  const text = encodeURIComponent(config.contact.whatsappPrefill)
  return `https://wa.me/${digits}?text=${text}`
}

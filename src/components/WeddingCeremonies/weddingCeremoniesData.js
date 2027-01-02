export const CEREMONY_JOURNEY_THEMES = {
  haldi: {
    chapter: '01',
    shortName: 'Haldi',
    photo: `${import.meta.env.BASE_URL}images/haldi.webp`,
    photoSrcSet: `${import.meta.env.BASE_URL}images/haldi-sm.webp 374w, ${import.meta.env.BASE_URL}images/haldi.webp 683w`,
    caption: 'Warm morning sunlight, auspicious turmeric blessings & marigold showers',
    imageCrop: 'object-[50%_32%]',
    atmosphereBg:
      'radial-gradient(circle at 22% 18%, rgba(255, 240, 184, 0.58) 0%, transparent 48%), radial-gradient(circle at 82% 82%, rgba(217, 185, 182, 0.24) 0%, transparent 48%), linear-gradient(155deg, #FAF7F0 0%, #FDF6E2 52%, #F2E8D8 100%)',
    accentColor: '#C68B2C',
    accentSoft: '#FFF6D8',
    borderTint: 'rgba(198, 164, 107, 0.72)',
    moodLabel: 'Sunshine & Marigold',
  },
  mehendi: {
    chapter: '02',
    shortName: 'Mehendi',
    photo: `${import.meta.env.BASE_URL}images/mehendi-hands.webp`,
    photoSrcSet: `${import.meta.env.BASE_URL}images/mehendi-hands-sm.webp 640w, ${import.meta.env.BASE_URL}images/mehendi-hands.webp 1200w`,
    caption: 'Delicate henna artistry, rosewater breeze & garden melodies at dusk',
    imageCrop: 'object-center',
    atmosphereBg:
      'radial-gradient(circle at 20% 22%, rgba(220, 229, 215, 0.65) 0%, transparent 50%), radial-gradient(circle at 84% 78%, rgba(217, 185, 182, 0.32) 0%, transparent 48%), linear-gradient(155deg, #FAF7F0 0%, #EEF4EC 52%, #F2E8D8 100%)',
    accentColor: '#5D7A56',
    accentSoft: '#ECF3E9',
    borderTint: 'rgba(125, 150, 112, 0.65)',
    moodLabel: 'Sage Garden & Henna',
  },
  sangeet: {
    chapter: '03',
    shortName: 'Raas Garba',
    photo: `${import.meta.env.BASE_URL}images/raas-garba.webp`,
    photoSrcSet: `${import.meta.env.BASE_URL}images/raas-garba-sm.webp 640w, ${import.meta.env.BASE_URL}images/raas-garba.webp 1024w`,
    caption: 'Starlit courtyard chandeliers, family performances & joyful rhythm',
    imageCrop: 'object-center',
    atmosphereBg:
      'radial-gradient(circle at 78% 18%, rgba(217, 185, 182, 0.42) 0%, transparent 48%), radial-gradient(circle at 22% 84%, rgba(198, 164, 107, 0.28) 0%, transparent 48%), linear-gradient(155deg, #FAF7F0 0%, #F7EBEC 52%, #F2E8D8 100%)',
    accentColor: '#713B48',
    accentSoft: '#F9ECEF',
    borderTint: 'rgba(113, 59, 72, 0.55)',
    moodLabel: 'Burgundy & Champagne Glow',
  },
  wedding: {
    chapter: '04',
    shortName: 'Wedding',
    photo: `${import.meta.env.BASE_URL}images/wedding-couple.webp`,
    photoSrcSet: `${import.meta.env.BASE_URL}images/wedding-couple-sm.webp 373w, ${import.meta.env.BASE_URL}images/wedding-couple.webp 800w`,
    caption: 'Sacred Saat Pheras beneath the floral mandap with family blessings',
    imageCrop: 'object-[50%_82%]',
    atmosphereBg:
      'radial-gradient(circle at 50% 20%, rgba(242, 232, 216, 0.85) 0%, transparent 55%), radial-gradient(circle at 82% 84%, rgba(198, 164, 107, 0.26) 0%, transparent 48%), linear-gradient(155deg, #FAF7F0 0%, #F6EFE2 52%, #EDE0CA 100%)',
    accentColor: '#98713B',
    accentSoft: '#F7EFE2',
    borderTint: 'rgba(152, 113, 59, 0.72)',
    moodLabel: 'Ivory & Royal Mandap',
  },
}

export function getJourneyTheme(ceremonyId, index) {
  return (
    CEREMONY_JOURNEY_THEMES[ceremonyId] || {
      chapter: String(index + 1).padStart(2, '0'),
      shortName: 'Celebration',
      photo: `${import.meta.env.BASE_URL}images/pastel-venue.webp`,
      caption: 'A cherished royal gathering celebrating together with family and friends',
      imageCrop: 'object-center',
      atmosphereBg: 'linear-gradient(155deg, #FAF7F0 0%, #F2E8D8 100%)',
      accentColor: '#98713B',
      accentSoft: '#F2E8D8',
      borderTint: 'rgba(152, 113, 59, 0.65)',
      moodLabel: 'Royal Celebration',
    }
  )
}

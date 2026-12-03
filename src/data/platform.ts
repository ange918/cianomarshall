import { CONTACT, EVENT, PARTNERS } from './content.js'
import type {
  Category,
  Conference,
  Edition,
  GalleryItem,
  Partner,
  PublicBootstrapData,
  SiteSettings,
  TicketPass,
} from '../types/platform.js'

const EDITION_ID = 1

const edition: Edition = {
  id: EDITION_ID,
  slug: 'edition-2026',
  name: `${EVENT.title} — ${EVENT.edition}`,
  year: 2026,
  theme: EVENT.theme,
  eventDate: EVENT.date,
  location: EVENT.venue,
  description:
    'La plus grande cérémonie de récompenses dédiée aux acteurs de la mode et de la beauté africaine. Créée par Gauthier ORE sous la bannière de Royal Fashion Event, elle honore celles et ceux qui font rayonner la mode africaine à travers le continent et au-delà.',
  isActive: true,
  isArchived: false,
  applicationsOpen: true,
  applicationsDeadline: '',
  votingOpen: false,
  votingDeadline: '',
  votePriceFcfa: 0,
  publicVoteCounts: false,
  heroImageUrl: '/red-carpet.jpg',
  statsEditions: 7,
  statsTalents: 0,
  statsCategories: 8,
  statsCountries: 0,
  statsPartners: PARTNERS.length,
}

const categorySeed: Omit<Category, 'id' | 'editionId'>[] = [
  {
    slug: 'mannequins',
    name: 'Mannequins',
    description:
      'Distinction honorant la présence scénique, la polyvalence éditoriale et le rayonnement professionnel sur les podiums nationaux et internationaux.',
    trophyName: 'Trophée Excellence Podium',
    imageUrl: '/red-carpet.jpg',
    displayOrder: 1,
    applicationsOpen: true,
    isArchived: false,
  },
  {
    slug: 'stylistes',
    name: 'Stylistes',
    description:
      'Récompense majeure saluant la maîtrise de la coupe, l’identité créative, la qualité textile et la cohérence des collections présentées.',
    trophyName: 'Trophée Maître Couturier',
    imageUrl: '/red-carpet.jpg',
    displayOrder: 2,
    applicationsOpen: true,
    isArchived: false,
  },
  {
    slug: 'jeunes-stylistes',
    name: 'Jeunes stylistes',
    description:
      'Catégorie tremplin dédiée aux créateurs émergents qui renouvellent les codes esthétiques et l’artisanat contemporain africain.',
    trophyName: 'Trophée Révélation Créative',
    imageUrl: '/red-carpet.jpg',
    displayOrder: 3,
    applicationsOpen: true,
    isArchived: false,
  },
  {
    slug: 'photographes',
    name: 'Photographes',
    description:
      'Hommage aux regards visuels et directeurs d’image qui capturent la mode africaine avec une signature éditoriale singulière.',
    trophyName: 'Trophée Regard Éditorial',
    imageUrl: '/red-carpet.jpg',
    displayOrder: 4,
    applicationsOpen: true,
    isArchived: false,
  },
  {
    slug: 'influenceurs-de-mode',
    name: 'Influenceurs de mode',
    description:
      'Reconnaissance des créateurs de contenus numériques qui contribuent activement à la prescription et à la visibilité des marques africaines.',
    trophyName: 'Trophée Rayonnement Digital',
    imageUrl: '/red-carpet.jpg',
    displayOrder: 5,
    applicationsOpen: true,
    isArchived: false,
  },
  {
    slug: 'medias-mode',
    name: 'Médias mode',
    description:
      'Distinction attribuée aux publications, magazines, plateformes et rédactions qui documentent et promeuvent l’actualité de l’industrie.',
    trophyName: 'Trophée Presse & Critique Mode',
    imageUrl: '/red-carpet.jpg',
    displayOrder: 6,
    applicationsOpen: true,
    isArchived: false,
  },
  {
    slug: 'make-up',
    name: 'Make-up',
    description:
      'Mise en lumière des artistes maquilleurs dont la technicité sublime les défilés, campagnes et couvertures éditoriales.',
    trophyName: 'Trophée Beauté & Scène',
    imageUrl: '/red-carpet.jpg',
    displayOrder: 7,
    applicationsOpen: true,
    isArchived: false,
  },
  {
    slug: 'agences-de-mannequinat',
    name: 'Agences de mannequinat',
    description:
      'Prix récompensant la structuration, le repérage, la formation et l’accompagnement de carrière des talents du continent.',
    trophyName: 'Trophée Structure & Talents',
    imageUrl: '/red-carpet.jpg',
    displayOrder: 8,
    applicationsOpen: true,
    isArchived: false,
  },
]

export const categories: Category[] = categorySeed.map((cat, index) => ({
  ...cat,
  id: index + 1,
  editionId: EDITION_ID,
}))

export const conferences: Conference[] = [
  {
    id: 1,
    editionId: EDITION_ID,
    title: 'Conférence inaugurale — L’industrie textile africaine sur la scène mondiale',
    description:
      'Table ronde consacrée à la structuration des chaînes de valeur, à la préservation des savoir-faire artisanaux et à l’exportation des maisons africaines.',
    scheduleTime: 'Jour 1 · 10h00 – 12h00',
    locationRoom: 'Auditorium principal',
    speakers: ['Comité artistique et invités officiels'],
    capacity: 0,
    isPublished: true,
    displayOrder: 1,
  },
  {
    id: 2,
    editionId: EDITION_ID,
    title: 'Panel Créateurs & Distribution — Financement, image et marchés internationaux',
    description:
      'Échanges pratiques entre stylistes, acheteurs, agences de presse et partenaires institutionnels sur le développement commercial des collections.',
    scheduleTime: 'Jour 1 · 14h30 – 16h30',
    locationRoom: 'Salon des conférences',
    speakers: ['Direction Royal Fashion Event et partenaires'],
    capacity: 0,
    isPublished: true,
    displayOrder: 2,
  },
]

export const passes: TicketPass[] = [
  {
    id: 1,
    editionId: EDITION_ID,
    name: 'Pass Conférences & Panels',
    priceFcfa: 0,
    currencyLabel: 'Tarif officiel à définir par l’organisation',
    description: 'Accès aux rencontres professionnelles, conférences thématiques et espaces de networking de l’édition.',
    benefits: [
      'Accès complet aux conférences et panels',
      'Badge participant officiel',
      'Accès à l’espace rencontres professionnelles',
    ],
    conditions: 'Confirmation de réservation par le secrétariat (WhatsApp, téléphone ou e-mail).',
    availableQuantity: 0,
    soldOrReservedCount: 0,
    isActive: true,
    displayOrder: 1,
  },
  {
    id: 2,
    editionId: EDITION_ID,
    name: 'Pass Défilés & Cérémonie',
    priceFcfa: 0,
    currencyLabel: 'Tarif officiel à définir par l’organisation',
    description: 'Accès aux défilés officiels des créateurs sélectionnés et à la cérémonie de remise des trophées.',
    benefits: [
      'Accès tapis rouge officiel',
      'Place assise pour les défilés de la sélection officielle',
      'Accès à la cérémonie des Africa Fashion Awards',
    ],
    conditions: 'Tenue de soirée exigée. Le tarif est communiqué par l’organisation.',
    availableQuantity: 0,
    soldOrReservedCount: 0,
    isActive: true,
    displayOrder: 2,
  },
  {
    id: 3,
    editionId: EDITION_ID,
    name: 'Pass Prestige & Dîner de Gala',
    priceFcfa: 0,
    currencyLabel: 'Tarif officiel à définir par l’organisation',
    description: 'Expérience intégrale incluant accès premier rang, accueil VIP, cérémonie officielle et dîner de gala.',
    benefits: [
      'Placement privilégié premier rang',
      'Accès salon VIP et rencontres avec les lauréats',
      'Invitation nominative au dîner de gala officiel',
    ],
    conditions: 'Places limitées. Confirmation directe avec l’équipe Royal Fashion Event.',
    availableQuantity: 0,
    soldOrReservedCount: 0,
    isActive: true,
    displayOrder: 3,
  },
]

export const gallery: GalleryItem[] = [
  {
    id: 1,
    editionId: EDITION_ID,
    title: 'Tapis rouge',
    caption: 'Le tapis rouge des Africa Fashion Awards, photographie de l’événement.',
    categoryType: 'red_carpet',
    mediaType: 'image',
    mediaUrl: '/red-carpet.jpg',
    thumbnailUrl: '/red-carpet.jpg',
    isArchived: false,
    displayOrder: 1,
  },
]

export const partners: Partner[] = PARTNERS.map((name, index) => ({
  id: index + 1,
  editionId: EDITION_ID,
  name,
  partnerType: 'official',
  description: '',
  logoUrl: '',
  websiteUrl: '',
  displayOrder: index + 1,
}))

export const settings: SiteSettings = {
  brandName: EVENT.title,
  agencyName: EVENT.organizer,
  tagline: 'La plus grande cérémonie de récompenses de la mode et de la beauté africaine.',
  aboutHistory:
    'Les Africa Fashion Awards (AFA) sont la plus grande cérémonie de récompenses dédiée aux acteurs de la mode et de la beauté africaine. Créés par Gauthier ORE sous la bannière de Royal Fashion Event, les AFA honorent chaque année celles et ceux qui font rayonner la mode africaine à travers le continent et au-delà. En 2026, les AFA célèbrent leur 7ème édition le 15 novembre, à Calavi, avec pour thème : L’Ère des Audacieux.',
  aboutMission:
    'AUDACE est l’expression de la liberté créative, du courage esthétique et de la capacité à surprendre. Cette année, le tapis rouge sera une scène où l’originalité, l’excès maîtrisé et l’affirmation de soi prendront vie.',
  aboutVision:
    'Transformer le tapis rouge en laboratoire de créativité où chaque silhouette devient une œuvre d’art vivante, et faire de chaque création une déclaration forte.',
  aboutObjectives: [
    'Valoriser la créativité des stylistes.',
    'Générer du contenu viral efficace.',
    'Créer un moment mémorable.',
    'Attirer l’attention des médias.',
    'Récompenser les acteurs majeurs et émergents de l’écosystème mode.',
    'Offrir un tremplin international aux jeunes créateurs via des défilés officiels.',
    'Réunir professionnels, médias et décideurs lors de conférences et panels.',
  ],
  agencyDescription:
    'Royal Fashion Event, fondée autour du travail de Gauthier ORE, est l’agence organisatrice et productrice des Africa Fashion Awards. Elle orchestre la direction artistique, la production des défilés et la cérémonie de gala.',
  agencyExpertise: [
    'Production de défilés et direction artistique',
    'Gestion de cérémonies de récompenses',
    'Relations presse, partenariats et mécénat',
    'Ingénierie de conférences et rencontres professionnelles',
  ],
  contactAddress: `${EVENT.venue}, Bénin`,
  contactPhone: CONTACT.phone,
  contactWhatsapp: CONTACT.phone,
  contactEmail: CONTACT.email,
  socialInstagram: '',
  socialFacebook: '',
  socialTiktok: '',
  socialLinkedin: '',
  programHighlights: [
    {
      code: '01',
      title: 'Conférences & Panels',
      subtitle: 'Rencontres professionnelles, tables rondes et masterclasses sectorielles.',
    },
    {
      code: '02',
      title: 'Défilés officiels',
      subtitle: 'Présentation des collections sélectionnées devant le jury et la presse.',
    },
    {
      code: '03',
      title: 'Tapis rouge & cérémonie',
      subtitle: 'Remise officielle des trophées Africa Fashion Awards dans chaque catégorie.',
    },
    {
      code: '04',
      title: 'Dîner de gala',
      subtitle: 'Soirée de clôture réunissant lauréats, maisons partenaires et invités officiels.',
    },
  ],
  legalNotice:
    'Éditeur du site : Royal Fashion Event — organisation des Africa Fashion Awards, créée par Gauthier ORE. Les informations, tarifs et dates officielles publiés ici sont ceux de l’édition 2026.',
  privacyPolicy:
    'Les données collectées via les formulaires de candidature, d’inscription aux conférences, de billetterie, de contact, d’accréditation médias et de dons sont utilisées pour le traitement de l’édition 2026 par Royal Fashion Event. Aucune donnée personnelle n’est cédée à des tiers non autorisés.',
  termsConditions:
    'La participation aux candidatures, aux défilés, à la billetterie et aux demandes d’accréditation est soumise au règlement de l’édition 2026 publié par le comité d’organisation des Africa Fashion Awards.',
}

export function buildBootstrap(editionId?: number | null): PublicBootstrapData {
  const selected = edition.id === editionId || editionId == null ? edition : edition
  return {
    editions: [edition],
    activeEdition: edition,
    selectedEdition: selected,
    categories,
    nominees: [],
    winners: [],
    previousEdition: null,
    previousEditionWinners: [],
    conferences,
    passes,
    gallery,
    partners,
    settings,
  }
}

import { NavItem, ServiceBranch } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Accueil', href: '/' },
  { label: 'Produits Italiens', href: '/produits-italiens' },
  { label: 'Modenais Travel', href: '/voyage' },
  { label: 'Malachie Immobilier', href: '/immobilier' },
  { label: 'Malachie Auto', href: '/automobile' },
  { label: 'La Ferme de Malachie', href: '/agriculture' },
  { label: 'Contact', href: '/contact' },
];

export const SERVICE_BRANCHES: ServiceBranch[] = [
  {
    id: 'italy',
    name: 'Produits Italiens',
    title: 'L\'Excellence du Sourcing Italien',
    description: 'Importation et distribution directe de produits premium pour le marché camerounais.',
    image: 'https://images.unsplash.com/photo-1541167760496-162955ed2a41?auto=format&fit=crop&q=80&w=1200',
    href: '/produits-italiens',
    details: ['Produits alimentaires fins', 'Design et mobilier', 'Vins et spiritueux', 'Partenariats directs'],
  },
  {
    id: 'travel',
    name: 'Modenais Travel',
    title: 'Le Pont entre Modène et Yaoundé',
    description: 'Solutions de voyage, assistance visa et logistique internationale simplifiée.',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109c0f2?auto=format&fit=crop&q=80&w=1200',
    href: '/voyage',
    details: ['Assistance Visa', 'Billetterie', 'Logistique Fret', 'Accompagnement personnalisé'],
  },
  {
    id: 'immobilier',
    name: 'Malachie Immobilier',
    title: 'Bâtir votre Avenir au Cameroun',
    description: 'Promotion, vente et gestion immobilière de prestige à Yaoundé et environs.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200',
    href: '/immobilier',
    details: ['Vente de villas', 'Gestion locative', 'Conseil en investissement', 'Promotion immobilière'],
  },
  {
    id: 'auto',
    name: 'Malachie Auto',
    title: 'Services Automobiles Premium',
    description: 'Importation de véhicules européens, pièces détachées et maintenance de pointe.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200',
    href: '/automobile',
    details: ['Vente de véhicules', 'Importation de pièces', 'Maintenance Garage', 'Location de voitures'],
  },
  {
    id: 'ferme',
    name: 'La Ferme de Malachie',
    title: 'L\'Agriculture de Demain',
    description: 'Production agro-pastorale durable alliant tradition et techniques modernes.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1200',
    href: '/agriculture',
    details: ['Élevage bovin et porcin', 'Cultures maraîchères', 'Transformation locale', 'Formation agricole'],
  },
];

export const CONTACT_INFO = {
  cameroon: {
    address: 'Quartier Omnisport (Mobile Omnisport), Yaoundé',
    phones: ['+237 677 46 77 66', '+237 656 07 56 37'],
  },
  italy: {
    address: 'Via Emilia, Modène, Italie',
    phones: ['+39 329 659 8964'],
  },
  email: 'lemodenaisgroupe@gmail.com',
  whatsapp: '237677467766',
};

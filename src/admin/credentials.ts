import { UserRole } from './types';

export interface BackofficeAccount {
  id: string;
  name: string;
  role: UserRole;
  title: string;
  email: string;
  password: string; // Unique generated password per account
  phone: string;
  scope: string[];
}

export const BACKOFFICE_ACCOUNTS: BackofficeAccount[] = [
  {
    id: 'usr-owner-01',
    name: 'Chef Afah',
    role: 'owner',
    title: 'Cheffe d’Entreprise & Directrice Générale (Owner)',
    email: 'direction@royalflavors.cm',
    password: 'RFA#Owner!9xK4m2',
    phone: '+237 695 51 15 34',
    scope: [
      'Accès total souverain',
      'Clôture comptable & P&L',
      'Validation des budgets & marges',
      'Gestion RH & Masse salariale',
      'Configuration & Audit trail',
    ],
  },
  {
    id: 'usr-manager-01',
    name: 'Boris Tientcheu',
    role: 'manager',
    title: 'Directeur Général Adjoint / Opérations (GM)',
    email: 'exploitation@royalflavors.cm',
    password: 'GM@Boris$7vQ9e8',
    phone: '+237 675 11 22 33',
    scope: [
      'Supervision projets & événements',
      'Validation bons de commande',
      'Suivi rentabilité événements',
      'Relations clients VIP',
    ],
  },
  {
    id: 'usr-accountant-01',
    name: 'M. Jean-Paul Ngassa',
    role: 'accountant',
    title: 'Comptable Principal & Trésorier (Finance)',
    email: 'compta@royalflavors.cm',
    password: 'Cpt#Ngassa&4wP1z3',
    phone: '+237 699 33 22 11',
    scope: [
      'Comptabilité OHADA / SYSCOHADA',
      'Journal général & Écritures équilibrées',
      'Livre de trésorerie (BICEC, Afriland, MoMo)',
      'Facturation & Règlements clients',
    ],
  },
  {
    id: 'usr-procurement-01',
    name: 'Cédric Manga',
    role: 'procurement',
    title: 'Responsable Achats, Grossistes & Stocks (Procurement)',
    email: 'achats@royalflavors.cm',
    password: 'Ach#Manga*8hT5c2',
    phone: '+237 673 22 33 44',
    scope: [
      'Matrice comparative prix Sandaga/Ndokoti',
      'Bons de commande fournisseurs',
      'Réception physique & Contrôle qualité',
      'Gestion des niveaux de stock & Alertes',
    ],
  },
  {
    id: 'usr-eventmgr-01',
    name: 'Mme Jessica Bella',
    role: 'event_manager',
    title: 'Cheffe de Projets Événements & Devis (Sales/Events)',
    email: 'evenements@royalflavors.cm',
    password: 'Evt!Bella%3jM7b9',
    phone: '+237 671 22 90 33',
    scope: [
      'Devis chiffrés & Fiches clients CRM',
      'Planning réceptions & Salles',
      'Coordination Jour J & Protocole',
      'Partage WhatsApp & Email clients',
    ],
  },
  {
    id: 'usr-kitchenmgr-01',
    name: 'Chef Boris T.',
    role: 'kitchen_manager',
    title: 'Chef de Cuisine & Fiches Recettes (Kitchen Master)',
    email: 'cuisine@royalflavors.cm',
    password: 'Ktc&Chef#6kR2s7',
    phone: '+237 675 11 22 33',
    scope: [
      'Fiches techniques & Food Costing',
      'Calcul des besoins matières par banquet',
      'Supervision laboratoire & Hygiène',
      'Simulateur marges recettes',
    ],
  },
  {
    id: 'usr-contentmgr-01',
    name: 'Responsable Contenu & Web',
    role: 'content_manager',
    title: 'Gestionnaire de Contenu Web & Médiathèque (CMS)',
    email: 'webmaster@royalflavors.cm',
    password: 'Web*Cms!5tY8n4',
    phone: '+237 690 99 88 77',
    scope: [
      'Édition du site public (Hero, À propos, Menus)',
      'Médiathèque (Téléversement photos & vidéos)',
      'Référencement & Balises SEO Google',
      'Publication immédiate sans redéploiement',
    ],
  },
];

/**
 * Validate login credentials against registered backoffice accounts.
 */
export function authenticateBackofficeUser(email: string, passwordAttempt: string): BackofficeAccount | null {
  const cleanEmail = email.trim().toLowerCase();
  const cleanPass = passwordAttempt.trim();

  const found = BACKOFFICE_ACCOUNTS.find(
    (acc) => acc.email.toLowerCase() === cleanEmail && acc.password === cleanPass
  );

  return found || null;
}
